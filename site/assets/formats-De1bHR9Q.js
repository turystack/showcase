import{j as e}from"./index-DLPMOQAV.js";import{C as s}from"./CodeBlock-CsJ9h26p.js";import{P as a}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const t=[{description:"One character: ',' ';' tab or '|'. Detected.",name:"delimiter",required:!1,type:"string"},{description:"Detected from the BOM and the first 64 KB.",name:"encoding",required:!1,type:"'utf-8' | 'utf-16le' | 'windows-1252'"}],r=[{default:"true",description:"A UTF-8 BOM first, so Excel reads the accents.",name:"bom",required:!1,type:"boolean"},{default:"','",description:"The field separator.",name:"delimiter",required:!1,type:"string"},{default:"true",description:"Prefixes ' to text starting with = + - @ tab CR.",name:"escapeFormulas",required:!1,type:"boolean"}],o=[{description:"Valid → succeeded with the parsed data; else failed.",name:"rowFromSchema",required:!1,type:"(schema, map?) => RowTransform<I, z.output<S>>"},{description:"A succeeded row, built by hand.",name:"rowSucceeded",required:!1,type:"(data: T, context: TransformContext) => RowResult<T>"},{description:"A failed row: at least one error, data null.",name:"rowFailed",required:!1,type:"(errors: [DataTransferRowError, ...], context) => RowResult<T>"},{description:"A value as a record stores it.",name:"toCell",required:!1,type:"(value: unknown) => DataTransferCell"}];function m(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Formats and mapping"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"CSV, JSONL and JSON, one subpath each, each pulling only its own parser. XLSX is not a format."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Subpaths"}),e.jsx(s,{code:`import { csvFormat } from '@turystack/nestjs-file-transfer/csv' // csv-parse · csv-stringify
import { jsonFormat } from '@turystack/nestjs-file-transfer/json' // stream-json
import { jsonlFormat } from '@turystack/nestjs-file-transfer/jsonl' // no dependency

export const formats = [csvFormat(), jsonlFormat(), jsonFormat()]`,filename:"formats.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A job in a format the module was not given fails with FileFormatNotSupportedError."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Reading and writing"}),e.jsx(s,{code:`format  reads                                           writes
csv     BOM, encoding, delimiter detected; quoted breaks;   quotes as needed, CRLF, BOM,
        wrong field count = failed row                      columns as header, formulas defused
jsonl   one object per line, UTF-8, blank lines skipped;    one object per line
        a bad line = failed row
json    a top-level array, one element at a time;           an array, one element per line
        a non-object element = failed row`,filename:"formats",language:"bash"}),e.jsx("p",{className:"text-muted-foreground",children:"Detection is the worker's. Pass csv options only for a format you fixed yourself, never the browser's guess."}),e.jsx(a,{props:t}),e.jsx(a,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Mapping: column → file header"}),e.jsx("p",{className:"text-muted-foreground",children:"columns reads each row by the job's mapping, keyed by column with the file's header as value. Without it, rows come by header."}),e.jsx(s,{code:`// the file says "nome;e-mail"; the transform receives { name, email }
transfer.columns({ name: 'nome', email: 'e-mail' })`,filename:"mapping",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"rowFromSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["safeParse decides. Each broken rule becomes ","{ column, code }",", once per column and code — never Zod's message."]}),e.jsx(s,{code:`import { rowFromSchema, type SourceValues } from '@turystack/nestjs-file-transfer'
import { z } from 'zod'

const productRowSchema = z.object({
  sku: z.string().regex(/^[A-Z0-9-]+$/), // invalid_format
  email: z.email(), // invalid_email
  price: z.number().refine((price) => price > 0, { params: { code: 'price_missing' } }),
})

function mapProduct(values: SourceValues): z.input<typeof productRowSchema> {
  return {
    sku: String(values.sku ?? ''),
    email: String(values.email ?? ''),
    price: Number(values.price),
  }
}

export const toProduct = rowFromSchema(productRowSchema, mapProduct)`,filename:"product.transform.ts",language:"ts"}),e.jsx(s,{code:`issue                                  code
any rule broken by a blank value       required
invalid_format (z.email(), z.uuid())   invalid_<format>; a regex: invalid_format
refine with params: { code }           that code
refine without it                      invalid
any other                              Zod's code: invalid_type, too_small, …`,filename:"codes",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Parser codes: column_count_mismatch, invalid_encoding, invalid_json, invalid_row, row_too_large. The resource's come from the sink."}),e.jsx(a,{props:o})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Formula injection"}),e.jsx("p",{className:"text-muted-foreground",children:`A number is written as is (-2); the text "-2" becomes '-2. A split never escapes: it copies bytes.`})]})]})}export{m as component};
