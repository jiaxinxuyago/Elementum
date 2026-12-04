// Prototype for QA.md should-fix 1: read the cells of the workbook back and compare them with what the writer would lay down.
// Usage: node xlsx_cells_proto.mjs <repo root> [workbook path]. Reads only.
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const root = path.resolve(process.argv[2])
const tools = path.join(root, 'Elementum_App/tools/datamap/')
const { loadMap } = await import(pathToFileURL(tools + 'load.mjs').href)
const { sheets, XLSX_PATH } = await import(pathToFileURL(tools + 'xlsx.mjs').href)
const ExcelJS = (await import(pathToFileURL(path.join(root, 'Elementum_App/node_modules/exceljs/excel.js')).href)).default
const map = loadMap()
const data = sheets(map)
const wb = new ExcelJS.Workbook()
await wb.xlsx.readFile(process.argv[3] || path.join(root, XLSX_PATH))
const diffs = []
let cells = 0
for (const sh of data) {
  const ws = wb.getWorksheet(sh.name)
  if (!ws) { diffs.push(`${sh.name}: sheet missing`); continue }
  if (ws.rowCount !== sh.rows.length + 1) diffs.push(`${sh.name}: ${ws.rowCount - 1} rows on disk, ${sh.rows.length} from the source`)
  sh.rows.forEach((r, i) => r.forEach((want, j) => {
    cells++
    const got = ws.getRow(i + 2).getCell(j + 1).value
    if ((got ?? '') !== (want ?? '')) diffs.push(`${sh.name}!R${i + 2}C${j + 1}: on disk ${JSON.stringify(got)}, from the source ${JSON.stringify(want)}`)
  }))
}
console.log(`${cells} cells compared, ${diffs.length} differ`)
for (const d of diffs.slice(0, 10)) console.log('  ' + d.slice(0, 200))
process.exit(diffs.length ? 1 : 0)
