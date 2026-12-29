import{j as e}from"./index-B-IOMC_S.js";import{C as t}from"./CodeBlock-BrRouT4T.js";import{P as a}from"./PropsTable-C3kAvQ6I.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const r=[{description:"Starts the upload at the final key; store both ids.",name:"createMultipartUpload",required:!0,type:"(CreateMultipartUploadInput<C>) => Promise<CreateMultipartUploadOutput>"},{description:"Presigned UploadPart URL for one part.",name:"signUploadPart",required:!0,type:"(SignUploadPartInput<C>) => Promise<SignUploadPartOutput>"},{description:"Checks the ceiling, sorts, assembles; safe to repeat.",name:"completeMultipartUpload",required:!0,type:"(CompleteMultipartUploadInput<C>) => Promise<CompleteMultipartUploadOutput>"},{description:"Drops the upload and its parts; idempotent.",name:"abortMultipartUpload",required:!0,type:"(AbortMultipartUploadInput<C>) => Promise<void>"}],s=[{description:"A part number outside 1–10,000.",name:"part_number_out_of_range",required:!1,type:"StorageMultipartInputInvalidError"},{description:"A part URL TTL outside 1–3,600 s.",name:"expires_in_out_of_range",required:!1,type:"StorageMultipartInputInvalidError"},{description:"complete got an empty part list.",name:"parts_empty",required:!1,type:"StorageMultipartInputInvalidError"},{description:"A part number listed twice.",name:"parts_duplicated",required:!1,type:"StorageMultipartInputInvalidError"},{description:"buildFinalKey does not build this key for the targets.",name:"key_outside_context",required:!1,type:"StorageMultipartInputInvalidError"}],o=[{description:"A part but the last is under 5 MiB (EntityTooSmall).",name:"part_too_small",required:!1,type:"StorageMultipartRejectedError"},{description:"A part not uploaded, or its etag differs (InvalidPart).",name:"part_not_found",required:!1,type:"StorageMultipartRejectedError"},{description:"Parts reached S3 out of order (InvalidPartOrder).",name:"part_order_invalid",required:!1,type:"StorageMultipartRejectedError"},{description:"The upload is gone and no matching object is there.",name:"upload_not_found",required:!1,type:"StorageMultipartRejectedError"},{description:"S3 started an upload but returned no id.",name:"upload_id_missing",required:!1,type:"StorageMultipartRejectedError"},{description:"S3 reported no size for a part or the object.",name:"size_unknown",required:!1,type:"StorageMultipartRejectedError"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Multipart uploads"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A server-produced file of GBs, in parts. The lib only signs and moves metadata; the bytes go to presigned URLs."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Methods"}),e.jsx(a,{props:r}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"No route: key and uploadId live on the job row, never in a request. The adapter's listParts has no passthrough."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The flow"}),e.jsx(t,{code:`import type { MultipartUploadPart } from '@turystack/nestjs-storage'

const context = 'DATA_TRANSFER_RESULT_ORDERS'
const targets = { targetId: job.organization_id, secondaryTargetId: job.data_transfer_job_id }

// 1. create: content type checked, key built by buildFinalKey, name kept
const { key, uploadId } = await this.storageService.createMultipartUpload({
  context,
  contentType: 'text/csv',
  fileName: \`orders-\${job.data_transfer_job_id}.csv\`,
  ...targets,
})
await this.job.updateById(job.data_transfer_job_id, { result_storage_key: key, result_upload_id: uploadId })

try {
  const parts: MultipartUploadPart[] = []
  for (const [index, chunk] of chunks.entries()) {
    // 2. sign one part (1..10,000; TTL 900 s by default, 3,600 s at most)
    const { url } = await this.storageService.signUploadPart({ context, key, uploadId, partNumber: index + 1, ...targets })
    // 3. PUT the bytes with nestjs-http; the ETag header is the part's etag
    const response = await this.httpClient.put(url, { body: chunk })
    const etag = response.headers.get('etag')
    if (!etag) throw new Error(\`part \${index + 1} answered without an ETag\`)
    parts.push({ partNumber: index + 1, etag })
  }
  // 4. complete: ceiling checked on the parts, parts sorted, size read back
  const { sizeBytes } = await this.storageService.completeMultipartUpload({ context, key, uploadId, parts, ...targets })
} catch (error) {
  // 4'. abort: drops every part sent; safe to call again
  await this.storageService.abortMultipartUpload({ context, key, uploadId, ...targets })
  throw error
}`,filename:"export-orders.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Each call after create takes the same targets and refuses a key the context does not build from them."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Shapes"}),e.jsx(t,{code:`type CreateMultipartUploadOutput = { key: string; uploadId: string; fileName: string }
type SignUploadPartOutput = { url: string; expiresIn: number }
type MultipartUploadPart = { partNumber: number; etag: string } // etag as sent, quotes included
type CompleteMultipartUploadOutput = {
  key: string
  sizeBytes: number // read back after assembly
  etag?: string     // the multipart etag: "<hash>-<parts>"
}`,filename:"storage.types.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The ceiling, checked twice"}),e.jsx("p",{className:"text-muted-foreground",children:"Before: ListParts sums the given parts' sizes. Above maxSizeBytes the upload is aborted and the object never exists."}),e.jsx("p",{className:"text-muted-foreground",children:"After, as a net: the assembled size is read back. Above the ceiling the object is deleted. Both throw StorageObjectTooLargeError."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Exactly at the ceiling passes."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"S3's rules"}),e.jsx(t,{code:`part size     every part but the last ≥ 5 MiB, any part ≤ 5 GiB
              checked by S3 at completion, not at the PUT
part numbers  1 to 10,000
part URL TTL  900 s by default, 3,600 s at most: sign just before the PUT
order         any; complete sorts them ascending
ETag          a browser PUT reads it only if the bucket's CORS exposes it`,filename:"rules",language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Complete and abort are safe to repeat"}),e.jsx("p",{className:"text-muted-foreground",children:"A retried complete whose first answer was lost finds the object with a multipart etag of as many parts, and returns it."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Abort on an upload already aborted, completed or never started resolves without error."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Two errors, two reactions"}),e.jsx("p",{className:"text-muted-foreground",children:"Input invalid is a bug in the caller: do not retry. Rejected means S3 refused the upload: abort and write the file again."}),e.jsx(t,{code:`storage.multipart_input_invalid   500  StorageMultipartInputInvalidError
                                       problem: StorageMultipartInputProblem
storage.multipart_rejected        500  StorageMultipartRejectedError
                                       problem: StorageMultipartRejection, context?`,filename:"codes",language:"bash"}),e.jsx(a,{props:s}),e.jsx(a,{props:o}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Any other error, such as throttling or network, passes through untouched."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Orphan parts cost money"}),e.jsx("p",{className:"text-muted-foreground",children:"Whoever creates the upload must complete or abort it. As a backstop, give the bucket a lifecycle rule; the lib does not set it."}),e.jsx(t,{code:`{
  "Rules": [
    {
      "ID": "abort-incomplete-multipart-uploads",
      "Status": "Enabled",
      "Filter": {},
      "AbortIncompleteMultipartUpload": { "DaysAfterInitiation": 1 }
    }
  ]
}`,filename:"lifecycle.json",language:"json"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The part URL signs only host"}),e.jsx("p",{className:"text-muted-foreground",children:"The S3 client uses checksums WHEN_REQUIRED. The SDK default would sign an empty-body checksum and S3 would refuse every part."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"PutObject keeps its integrity check, and a download URL also accepts a Range header."})]})]})}export{c as component};
