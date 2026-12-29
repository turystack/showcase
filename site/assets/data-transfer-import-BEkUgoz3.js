import{F as u,j as e,a_ as f,cj as I,ai as P}from"./index-DDdT-VUl.js";import{F as k,S as T,u as R,r as N}from"./react-ui-file-transfer-BqdD3lP3.js";import{C as v}from"./CodeBlock-Dj0zvIU3.js";import{C as g}from"./ComponentPreview-CKWfpa0s.js";import{P as x}from"./PropsTable-BdQzxnXR.js";import{S as C}from"./SlotsTable-CZc0-4rL.js";import{u as D}from"./use-data-outcome-DfjQiSmc.js";import"./data-transfer.records--mn7MfcJ.js";import"./file-picker-DV-txWnc.js";import"./file-size-text.utils-C-wm_xSG.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const q=[{description:"Columns a row can hold; required ones block mapping.",name:"columns",required:!0,type:"DataTransferColumn<T>[]"},{description:"Puts the file in storage; answers its key.",name:"onUpload",required:!0,type:"(file: File) => Promise<{ storage_key: string }>"},{description:"Opens the job from key, mapping and format.",name:"onImport",required:!0,type:"(request: DataTransferImportRequest<T>) => Promise<DataTransferJobAccepted>"},{description:"Router link to the import’s own page.",name:"resultLink",required:!0,type:"(job: DataTransferJobAccepted) => React.ReactNode"},{description:"Result step content, usually Records over the job.",name:"result",type:"(job: DataTransferJobAccepted) => React.ReactNode"},{default:'["csv", "json", "jsonl"]',description:"Formats the picker takes, by extension.",name:"formats",type:"DataTransferFormat[]"},{description:"Bytes; a bigger file is refused before upload.",name:"maxFileSize",type:"number"},{description:"Warns on the preview rows; the worker decides.",name:"schema",type:"StandardSchema<T>"},{default:'"template.csv"',description:"What the CSV template downloads as.",name:"templateFileName",type:"string"},{description:"What is being imported; titles the surface.",name:"entity",type:"{ plural: string; singular?: string }"},{default:'"sheet"',description:"Where the four steps are shown.",name:"surface",type:'"modal" | "sheet"'},{default:'"md"',description:"Surface width, in the Modal and Sheet scale.",name:"size",type:'"sm" | "md" | "lg" | "xl"'},{description:"Overrides what the entity would have said.",name:"title",type:"string"},{description:"Overrides what the entity would have said.",name:"description",type:"string"},{description:"What opens it. Its own onClick still fires.",name:"trigger",type:"React.ReactElement"},{description:"Controlled visibility.",name:"open",type:"boolean"},{description:"Uncontrolled initial visibility.",name:"defaultOpen",type:"boolean"},{description:"Fires when it opens or closes.",name:"onOpenChange",type:"(open: boolean) => void"}],L=[{description:"Columns to show and their labels.",name:"columns",required:!0,type:"DataTransferColumn<T>[]"},{description:"The page shown, as a DataOutcome from the query.",name:"outcome",required:!0,type:"DataOutcome<DataTransferRecord<T>[]>"},{description:"Required pagination; the list never loads whole.",name:"pagination",required:!0,type:"PaginationProps"},{description:"Heads the list with job status and counts.",name:"job",type:"DataTransferJobProgress"},{description:"Words for the product’s own error codes.",name:"rowErrorLabel",type:"(error: DataTransferRowError) => string | undefined"}],O=[{description:"The file’s row; 1 is the first under the header.",name:"row_number",required:!0,type:"number"},{description:"What the row held, keyed by column.",name:"row_values",required:!0,type:"Partial<Record<keyof T, DataTransferCell>>"},{description:"Row status; the job has its own.",name:"status",required:!0,type:'"pending" | "succeeded" | "failed"'},{description:"Codes, never messages; [] unless failed.",name:"errors",required:!0,type:"{ column: string | null; code: string }[]"}],E=`import { Link } from '@tanstack/react-router'
import { useDataOutcome } from '@turystack/react-hooks'

import { useState } from 'react'
import { useTranslations } from 'use-intl'
import { Button, DataTransferImport } from '@turystack/react-ui'

import {
  createBookingSchema,
  uploadToStorage,                   // presigned POST → { storage_key }
  useImportJob,
  useImportRecords,
  useStartImport,
} from '@/~sdk/bookings'

const startImport = useStartImport()   // inside the screen's component

<DataTransferImport
  columns={columns}
  entity={{ plural: 'bookings' }}
  maxFileSize={50_000_000}           // the resource's max_file_size
  onUpload={uploadToStorage}
  onImport={(request) =>             // { storage_key, mapping, format }
    startImport.mutateAsync({ resource: 'booking', ...request })
  }
  result={(job) => <ImportRecords id={job.data_transfer_job_id} />}
  resultLink={(job) => (
    <Link params={{ jobId: job.data_transfer_job_id }} to="/imports/$jobId">
      Open the import
    </Link>
  )}
  schema={createBookingSchema}      // warns on the preview rows only
  trigger={<Button>Import</Button>}
/>

// The same component on the Result step and on /imports/$jobId
function ImportRecords({ id }: { id: string }) {
  const t = useTranslations('bookings')
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(20)
  // Polls while the worker runs: status and counts, then the records page.
  const job = useImportJob(id, {
    refetchInterval: (query) =>
      query.state.data?.status === 'queued' ||
      query.state.data?.status === 'running'
        ? 2000
        : false,
  })
  const query = useImportRecords({ id, page, perPage })
  const outcome = useDataOutcome({
    // A poll is not a refresh the reader asked for: only a page change is.
    query: { ...query, isFetching: query.isPlaceholderData },
    select: (answer) => answer.records,
  })

  return (
    <DataTransferImport.Records
      columns={columns}
      job={job.data}
      outcome={outcome}
      pagination={{
        mode: 'offset',
        onPageChange: setPage,
        onRowsPerPageChange: (next) => {
          setPerPage(next)
          setPage(1)
        },
        page,
        rowsPerPage: perPage,
        total: query.data?.total ?? 0,
      }}
      // The resource's own codes; the lib's read through the labels.
      rowErrorLabel={(error) =>
        error.code === 'booking_code_taken' ? t('booking_code_taken') : undefined
      }
    />
  )
}`,y=[{example:"TRY-1041",key:"code",label:"Code",required:!0},{example:"Ada Lovelace",key:"guest",label:"Guest",required:!0},{example:"128000",hint:"In cents, the way CurrencyInput reads it",key:"price",label:"Price"}],A=["Code;Guest;Price","TRY-1041;Ada Lovelace;128000","TRY-1042;Grace Hopper;94000","TRY-1001;Alan Turing;210000","TRY-1043;Katherine Johnson;76000",'TRY-1044;Margaret Hamilton;"R$ 1.320,00"',"TRY-1045;;132000","TRY-1046;Radia Perlman;88000","TRY-1042;Barbara Liskov;99000","TRY-1047;Frances Allen;154000","TRY-1048;Edsger Dijkstra;67000","TRY-1049;Donald Knuth;112000","TRY-1050;Leslie Lamport;143000"].join(`
`),F=`data:text/csv;charset=utf-8,${encodeURIComponent(A)}`,M=1500,Y=900,B=1200,U=800,J=2,W=500,z=new Set(["TRY-1001"]),$={booking_code_repeated:"This code appears earlier in the file",booking_code_taken:"A booking with this code already exists"};function H(t){return $[t.code]}const _=new Map,b=new Set;let j=null;function G(t){return new Promise(n=>setTimeout(n,t))}function K(t,n){const a=[],s=(t.code??"").trim(),r=(t.price??"").trim(),o=(t.guest??"").trim(),i=z.has(s),c=n.has(s),m=Number.isNaN(Number(r));return s===""?a.push({code:"required",column:"code"}):i?a.push({code:"booking_code_taken",column:"code"}):c?a.push({code:"booking_code_repeated",column:"code"}):n.add(s),o===""&&a.push({code:"required",column:"guest"}),r!==""&&m&&a.push({code:"invalid_type",column:"price"}),a}async function V({format:t,mapping:n,storage_key:a}){await G(Y);const s=await N(a,t).catch(()=>null),r=`imp_${Math.random().toString(36).slice(2,8)}`,o=new Set;_.set(r,{failed:s===null,records:(s??[]).map((i,c)=>{const m=Object.fromEntries(y.flatMap(l=>{const p=n[l.key];return p?[[l.key,i[p]??""]]:[]})),h=K(m,o);return{errors:h,row_number:c+1,row_values:m,status:h.length>0?"failed":"succeeded"}}),startedAt:Date.now()+B}),j={data_transfer_job_id:r,status:"queued"};for(const i of b)i();return j}function Q(t){return b.add(t),()=>{b.delete(t)}}function X(t,n,a){const s=_.get(t),r=s?.records??[],o=s?Date.now()-s.startedAt:-1,i=o<0?0:Math.min(r.length,Math.floor(o/U)*J),c=r.map((l,p)=>p<i?l:{errors:[],row_number:l.row_number,row_values:l.row_values,status:"pending"}),m=c.filter(l=>l.status==="failed").length;return{job:{counts:{failed:m,pending:r.length-i,succeeded:i-m,total:r.length},failure_code:s?.failed&&o>=0?"processing_error":null,status:o<0?"queued":s?.failed?"failed":i<r.length?"running":"succeeded"},records:c.slice((n-1)*a,n*a),total:r.length}}function Z(t,n,a){const[,s]=u.useState(0),r=X(t,n,a),o=r.job.status==="queued"||r.job.status==="running";return u.useEffect(()=>{if(!o)return;const i=window.setInterval(()=>s(c=>c+1),W);return()=>window.clearInterval(i)},[o]),{data:r,isFetching:!1,isPending:!1,refetch:()=>s(i=>i+1)}}function S({job:t}){const[n,a]=u.useState(1),[s,r]=u.useState(5),o=Z(t.data_transfer_job_id,n,s),i=D({query:o,select:c=>c.records});return e.jsx(T.Records,{columns:y,job:o.data.job,outcome:i,pagination:{mode:"offset",onPageChange:a,onRowsPerPageChange:c=>{r(c),a(1)},page:n,rowsPerPage:s,rowsPerPageOptions:[5,10,20],total:o.data.total},rowErrorLabel:H})}function w({noun:t,surface:n,trigger:a}){const[s,r]=u.useState(!1);return e.jsx(T,{columns:y,entity:{plural:t},maxFileSize:5e6,onImport:V,onOpenChange:r,onUpload:o=>R(o,M),open:s,result:o=>e.jsx(S,{job:o}),resultLink:o=>e.jsxs(P,{hash:"import-result",onClick:()=>{r(!1),document.getElementById("import-result")?.scrollIntoView()},to:"/libs/react-ui/components/data-transfer-import",children:["Import ",o.data_transfer_job_id]}),surface:n,templateFileName:`${t}-template.csv`,trigger:a})}function d({children:t}){return e.jsx("code",{className:"rounded-lg bg-muted px-1.5 py-0.5 text-xs",children:t})}function ue(){const t=u.useSyncExternalStore(Q,()=>j);return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("header",{children:[e.jsx("p",{className:"font-medium text-lib text-xs uppercase tracking-wider",children:"DataTransfer"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"DataTransferImport"}),e.jsx("p",{className:"mt-3 max-w-prose text-lg text-muted-foreground",children:"Rows in from a file: upload, preview in the browser, map, and follow the worker."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Props"}),e.jsx(x,{props:q})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"DataTransferImport.Records"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["Every row the worker recorded, with the job above it. Takes a"," ",e.jsx(d,{children:"DataOutcome"}),"; always paginated."]}),e.jsx(x,{props:L}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:[e.jsx(d,{children:"DataTransferRecord<T>"})," — one row as the worker recorded it."]}),e.jsx(x,{props:O})]}),e.jsx(C,{slug:"data-transfer-import"}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The four steps"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["Try"," ",e.jsx("a",{className:"text-lib underline underline-offset-4",download:"bookings-sample.csv",href:F,children:"the sample file"})," ","(with errors) or any CSV, JSON or JSONL with"," ",e.jsx(d,{children:"Code, Guest, Price"}),"."]}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Import opens a fake job; rows settle two at a time, failed ones with their codes in words."}),e.jsx(g,{title:"File, Columns, Preview, Result",children:e.jsx(w,{noun:"bookings",trigger:e.jsx(f,{leftSection:e.jsx(k,{className:"size-4"}),children:"Import bookings"})})})]}),e.jsxs("section",{className:"scroll-mt-8 space-y-4",id:"import-result",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The import’s own page"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["Where ",e.jsx(d,{children:"resultLink"})," leads: the same"," ",e.jsx(d,{children:"DataTransferImport.Records"})," over the same job. Close early and watch rows settle here."]}),e.jsx(g,{className:"items-stretch",title:t?`imports/${t.data_transfer_job_id}`:"no import yet",children:t?e.jsx("div",{className:"w-full",children:e.jsx(S,{job:t},t.data_transfer_job_id)}):e.jsx(I,{description:"Start one above and its rows appear here, still settling if the API has not reached them all.",icon:e.jsx(k,{}),title:"No import yet"})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Modal or sheet"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["The same four steps, in whichever surface the screen wants."," ",e.jsx(d,{children:"size"})," sets the width in the Modal’s and the Sheet’s own scale, and starts at ",e.jsx(d,{children:"md"}),"."]}),e.jsx(g,{title:"Same four steps, two surfaces",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3",children:[e.jsx(w,{noun:"guests",surface:"modal",trigger:e.jsx(f,{variant:"outline",children:"In a modal"})}),e.jsx(w,{noun:"invoices",surface:"sheet",trigger:e.jsx(f,{variant:"outline",children:"In a sheet"})})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What crosses the boundary"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["The file goes to storage; the browser reads its first 64 KB. The API gets ",e.jsx(d,{children:"{ storage_key, mapping, format }"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(v,{code:E,filename:"example.tsx",language:"tsx"})]})]})}export{ue as component};
