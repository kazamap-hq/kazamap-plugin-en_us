// Value normalizers for U.S. English (NormalizerDef).
// They run as DuckDB SQL macros (the same SQL on the server and in the web UI preview). The JS versions are used for the web UI's
// guessing, sample display and the contract tests.
// - en_us.date_mdy: MM/DD/YYYY (month and day may be one digit) -> YYYY-MM-DD. The old ID us.date_mdy is kept as an alias.
//   The us pack's GNIS scenarios cannot use another pack's normalizers, so they read dates with the core date format M/d/yyyy.
import type { NormalizerDef } from "kazamap-plugin-api"

/** DuckDB string literal (as in standard SQL, a backslash is not special). */
const lit = (s: string) => `'${s.replaceAll("'", "''")}'`

// ------------------------------------------------------------------ MM/DD/YYYY

/** Month / day / year (4 digits). Written so that RE2 and JS give the same result. */
const MDY_RE_SRC = "(0?[1-9]|1[0-2])/(0?[1-9]|[12][0-9]|3[01])/([0-9]{4})"
const MDY_RE = new RegExp(`^${MDY_RE_SRC}$`)

const pad2 = (s: string) => s.padStart(2, "0")

/** MM/DD/YYYY -> YYYY-MM-DD. Returns the trimmed input if it does not match, null if empty; whether it converts is decided by the type cast. */
export const NormalizeDateMdy = (s: string): string | null => {
    const t = s.trim()
    if (t === "") { return null }
    const m = MDY_RE.exec(t)
    return m ? `${m[3]}-${pad2(m[1])}-${pad2(m[2])}` : t
}

/** Normalizer for MM/DD/YYYY dates (date, timestamp and timestamptz columns). */
export const DATE_MDY: NormalizerDef = {
    id: "en_us.date_mdy",
    // Former ID in the us pack (saved plans are read through this alias).
    aliases: ["us.date_mdy"],
    label: { ja_JP: "月/日/年を日付に", en_US: "MM/DD/YYYY to date" },
    hint: {
        ja_JP: "12/01/2003・3/5/2020 → 2003-12-01・2020-03-05（型は日付に）。日/月/年の並びのファイルには使わないでください",
        en_US: "12/01/2003, 3/5/2020 → 2003-12-01, 2020-03-05 (date type). Do not use for DD/MM/YYYY files",
    },
    types: ["date", "timestamp", "timestamptz"],
    guessType: "date",
    looksLike: v => MDY_RE.test(v.trim()),
    apply: NormalizeDateMdy,
    macros: [
        `CREATE OR REPLACE TEMP MACRO kz_en_us_date_mdy_of(t) AS CASE
            WHEN t = '' THEN NULL
            WHEN regexp_full_match(t, ${lit(MDY_RE_SRC)}) THEN printf('%s-%02d-%02d',
                regexp_extract(t, ${lit(MDY_RE_SRC)}, 3), CAST(regexp_extract(t, ${lit(MDY_RE_SRC)}, 1) AS INTEGER), CAST(regexp_extract(t, ${lit(MDY_RE_SRC)}, 2) AS INTEGER))
            ELSE t END`,
        "CREATE OR REPLACE TEMP MACRO kz_en_us_date_mdy(s) AS kz_en_us_date_mdy_of(trim(s))",
    ],
    sql: "kz_en_us_date_mdy({value})",
    ai: "\"en_us.date_mdy\" for US-style dates MM/DD/YYYY such as 12/01/2003 (date/timestamp types only; not for DD/MM/YYYY)",
}

/** All normalizers of the en_us pack. */
export const EN_US_NORMALIZERS: NormalizerDef[] = [DATE_MDY]
