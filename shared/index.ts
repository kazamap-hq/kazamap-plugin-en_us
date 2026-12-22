// Language pack for U.S. English (part of the us_all bundle): value normalizers (MM/DD/YYYY), encoding candidates and date format candidates.
// UI and guide text in English belong to the core, so none is defined here.
import type { RegionPack } from "kazamap-plugin-api"
import { EN_US_NORMALIZERS } from "./normalize"

const pack: RegionPack = {
    normalizers: EN_US_NORMALIZERS,
    // For Shapefiles without a .cpg (e.g. U.S. WBD; the DBF LDID is 0x57 = Windows-1252).
    encodings: ["windows-1252"],
    // Date format candidates, month first (the core only knows year-first formats).
    dateFormats: ["M/d/yyyy", "M/d/yy", "M/d/yyyy h:mm a", "M/d/yyyy H:mm"],
}

export default pack
