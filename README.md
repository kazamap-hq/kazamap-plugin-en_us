# kazamap-plugin-en_us

The English (United States) language pack for [kazamap](https://github.com/kazamap-hq/kazamap), part of the bundle `kazamap-plugin-us` (`plugins/us_all/en_us`).

| What | File |
|---|---|
| Value reading: `MM/DD/YYYY` dates to `YYYY-MM-DD` (`en_us.date_mdy`; the former id `us.date_mdy` still works in saved plans) | `shared/normalize.ts` |
| Encoding candidate: Windows-1252 (Shapefiles without `.cpg`) | `shared/index.ts` |
| Date format candidates: `M/d/yyyy`, `M/d/yy`, `M/d/yyyy h:mm a`, `M/d/yyyy H:mm` | `shared/index.ts` |

The screen, the guides and the messages are English in the kazamap core, so this pack has no translations.

Check from kazamap's `api` folder:

```bash
npx tsx ../plugin-api/check.ts ../plugins/us_all/en_us --official && npx tsx ../plugin-api/harness/run.ts ../plugins/us_all/en_us
```

License: Apache-2.0.
