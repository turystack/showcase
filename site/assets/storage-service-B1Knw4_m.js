import{j as e}from"./index-DDdT-VUl.js";import{C as t}from"./CodeBlock-Dj0zvIU3.js";import{P as o}from"./PropsTable-BdQzxnXR.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const r=[{description:"Signs a POST policy for a temp key. What sign-upload calls.",name:"signUpload",required:!0,type:"({ context, fileName, contentType, ownerId }) => Promise<SignUploadOutputOf<C>>"},{description:"Owner, existence, imageBounds check; copies temp → final.",name:"commitUpload",required:!0,type:"({ context, sourceKey, ownerId, targetId?, secondaryTargetId? }) => Promise<CommitUploadOutputOf<C>>"},{description:"Temp key → commit; current or null pass; else 403.",name:"resolvePublicUpload",required:!0,type:"({ context, value, current?, ownerId, targetId?, secondaryTargetId? }) => Promise<string | null | undefined>"},{description:"Commits a private upload, returns { key, fileName }.",name:"resolvePrivateUpload",required:!0,type:"({ context, value, ownerId, targetId?, secondaryTargetId? }) => Promise<{ key, fileName }>"},{description:"URL of a stored public key, built on read.",name:"publicUrlOf",required:!0,type:"(key | null | undefined) => string | null | undefined"},{description:"Temp key → commit; a key in held stays; any other: refused.",name:"resolvePrivateFileKey",required:!0,type:"({ context, value, held?, ownerId, targetId?, secondaryTargetId?, refuse? }) => Promise<string>"},{description:"For a column that keeps the URL: commits, answers the URL.",name:"resolvePublicFileUrl",required:!0,type:"({ context, value, current?, ownerId, targetId?, secondaryTargetId?, refuse? }) => Promise<string | null | undefined>"},{description:"Writes a server file at its final key, within the ceiling.",name:"writeObject",required:!0,type:"({ context, body, contentType, fileName, targetId?, secondaryTargetId? }) => Promise<{ key, fileName }>"},{description:"Starts a multipart write; see Multipart uploads.",name:"createMultipartUpload",required:!0,type:"({ context, contentType, fileName, targetId?, secondaryTargetId? }) => Promise<{ key, uploadId, fileName }>"},{description:"Presigned UploadPart URL for one part.",name:"signUploadPart",required:!0,type:"({ context, key, uploadId, partNumber, expiresIn?, targetId?, secondaryTargetId? }) => Promise<{ url, expiresIn }>"},{description:"Checks the ceiling, assembles the parts; safe to repeat.",name:"completeMultipartUpload",required:!0,type:"({ context, key, uploadId, parts, targetId?, secondaryTargetId? }) => Promise<{ key, sizeBytes, etag? }>"},{description:"Drops the upload and its parts; idempotent.",name:"abortMultipartUpload",required:!0,type:"({ context, key, uploadId, targetId?, secondaryTargetId? }) => Promise<void>"},{description:"Presigned GET. What sign-download calls.",name:"signDownload",required:!0,type:"({ key, fileName? }) => Promise<{ downloadUrl, fileName, expiresIn }>"},{description:"Deletes an object from the app bucket.",name:"deleteByKey",required:!0,type:"(key) => Promise<void>"}],a=[{description:"Content type not in the context allow-list.",name:"StorageContentTypeNotAllowedError",required:!1,type:"HTTP 400 · storage.content_type_not_allowed"},{description:"Context unknown, or not offered for the route.",name:"StorageContextNotOfferedError",required:!1,type:"HTTP 400 · storage.context_not_offered"},{description:"Temp key signed for someone else, or another slug.",name:"StorageUploadNotOwnedError",required:!1,type:"HTTP 403 · storage.upload_not_owned"},{description:"A key that is neither a new upload nor the row's.",name:"StorageKeyNotHeldError",required:!1,type:"HTTP 403 · storage.key_not_held"},{description:"imageBounds context: no readable image header.",name:"StorageInvalidImageError",required:!1,type:"HTTP 400 · storage.invalid_image"},{description:"Image width or height outside the context's imageBounds.",name:"StorageImageDimensionsNotAllowedError",required:!1,type:"HTTP 400 · storage.image_dimensions_not_allowed"},{description:"writeObject or a multipart upload above the ceiling.",name:"StorageObjectTooLargeError",required:!1,type:"HTTP 500 · storage.object_too_large"},{description:"A bug in a multipart call; problem says which.",name:"StorageMultipartInputInvalidError",required:!1,type:"HTTP 500 · storage.multipart_input_invalid"},{description:"S3 refused the upload: abort and start again.",name:"StorageMultipartRejectedError",required:!1,type:"HTTP 500 · storage.multipart_rejected"},{description:"Temp or download object missing.",name:"StorageObjectNotFoundError",required:!1,type:"HTTP 404 · storage.object_not_found"},{description:"Key of another context or organization, or object gone.",name:"StorageDownloadNotFoundError",required:!1,type:"HTTP 404 · storage.download_not_found"},{description:"Context name has no definition in register().",name:"StorageContextNotConfiguredError",required:!1,type:"HTTP 500 · storage.context_not_configured"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"StorageService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The routes sign; a domain injects the service to commit, to write the files it produces and to delete — inside writes it already has."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Public — the avatar, on the user's update"}),e.jsx("p",{className:"text-muted-foreground",children:"The row keeps the key, never the URL. A temp key commits; the row's own key or null passes; any other key answers 403."}),e.jsx(t,{code:`@Injectable()
export class UpdateUserUseCase {
  constructor(
    private readonly storageService: StorageService,
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
  ) {}

  async execute(input: UpdateUserInput, profile: AccessProfile) {
    const user = await this.userRepository.findByIdOrThrow(profile.user_id, notFound)
    const avatar_storage_key = await this.storageService.resolvePublicUpload({
      context: 'USER_AVATAR',
      value: input.avatar, // temp key from /api/v1/member/storage:sign-upload
      current: user.avatar_storage_key, // any other key → 403
      ownerId: profile.user_id,
      targetId: profile.user_id, // forwarded to buildFinalKey
    })

    const updated = await this.userRepository.updateById(profile.user_id, { name: input.name, avatar_storage_key })

    // the row holds the new key: drop the temp copy and the replaced object
    const temporaryAvatar = StorageService.isTempKey(input.avatar ?? '')
    if (input.avatar && temporaryAvatar) {
      await this.storageService.deleteByKey(input.avatar)
    }
    if (user.avatar_storage_key && user.avatar_storage_key !== avatar_storage_key) {
      await this.storageService.deleteByKey(user.avatar_storage_key)
    }

    return updated
  }
}

// on read — the row keeps the key, the URL is built here:
const avatar_url = this.storageService.publicUrlOf(user.avatar_storage_key)`,filename:"update-user.use-case.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Private — the key on the row"}),e.jsx("p",{className:"text-muted-foreground",children:"The row keeps the key; reading it back goes through sign-download. Delete the temp object after."}),e.jsx(t,{code:`// CONTRACT_DOCUMENT: a private context the product adds to the catalogue
const contract = await this.contractRepository.findByIdOrThrow(input.contract_id, notFound)
contract.checkIfBelongsToOrganization(profile.organization_id)

const document = await this.storageService.resolvePrivateUpload({
  context: 'CONTRACT_DOCUMENT',
  value: input.document,
  ownerId: profile.user_id,
  targetId: profile.organization_id,
  secondaryTargetId: contract.contract_id,
})

await this.contractRepository.updateById(contract.contract_id, { document_storage_key: document.key })
await this.storageService.deleteByKey(input.document) // commit copies, never deletes`,filename:"attach-contract-document.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Server-produced files — writeObject"}),e.jsx("p",{className:"text-muted-foreground",children:"A rendered PDF or an export goes straight to its final key: no temp key, no presigned upload."}),e.jsx(t,{code:`const { key } = await this.storageService.writeObject({
  context: 'INVOICE_DOCUMENT',
  body: pdfBytes,
  contentType: 'application/pdf', // must be one the context allows
  fileName: \`invoice-\${invoice.number}.pdf\`,
  targetId: invoice.organization_id,
  secondaryTargetId: invoice.invoice_id,
})

await this.invoiceRepository.updateById(invoice.invoice_id, { document_storage_key: key })`,filename:"issue-invoice.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Methods"}),e.jsx(o,{props:r}),e.jsxs("p",{className:"text-muted-foreground",children:["With an explicit bucket: ",e.jsx("code",{children:"createPresignedPost"}),","," ",e.jsx("code",{children:"getPresignedDownloadUrl"}),", ",e.jsx("code",{children:"getObject"}),","," ",e.jsx("code",{children:"headObject"}),", ",e.jsx("code",{children:"copyObject"}),","," ",e.jsx("code",{children:"putObject"}),", ",e.jsx("code",{children:"deleteObject"}),"."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The adapter's multipart operations, listParts included, have no passthrough: the context methods own the checks."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Static helpers: isTempKey, sanitizeFileName and buildContentDisposition."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Types"}),e.jsx(t,{code:`signUpload        SignUploadInput<C> → SignUploadOutputOf<C>
                  (SignUploadPublicOutput | SignUploadPrivateOutput, upload: PresignedUpload)
commitUpload      CommitUploadInput<C> → CommitUploadOutputOf<C>
resolve*Upload    ResolveUploadInput<C>
resolve*File*     ResolvePublicFileUrlInput<C>, ResolvePrivateFileKeyInput<C>
writeObject       WriteObjectInput<C> → WriteObjectOutput
signDownload      SignDownloadInput → SignDownloadOutput
buildFinalKey     BuildFinalKeyInput → string
contexts          StorageVisibility ('public' | 'private'), StorageContextAccess`,filename:"storage.types.d.ts",language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Exceptions"}),e.jsx(o,{props:a}),e.jsxs("p",{className:"text-muted-foreground",children:["The body is ","{ status_code, code, message }",". Context, sizes and problem stay on plain fields, for the log only."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The storage key stays in full on the error, logged as key."}),e.jsx(t,{code:`// StorageObjectNotFoundError, StorageDownloadNotFoundError
error.key // 'temp/user-42/avatar/x.png'`,filename:"on the log line",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Frontend Integration"}),e.jsx(t,{code:`// each app calls its own audience's routes — by hand here; the SDK has useSignUploadUrl / useSignDownloadUrl
// upload: sign, POST the bytes, then the domain's own write
const { key, upload } = await api.post('/api/v1/member/storage:sign-upload', {
  context: 'USER_AVATAR',
  file_name: file.name,
  content_type: file.type, // the SDK types it as this context's enum
  size_bytes: file.size, // bounded by the context's ceiling
})

const form = new FormData()
for (const [name, value] of Object.entries(upload.fields)) {
  form.append(name, value)
}
form.append('file', file) // must be the last field

await fetch(upload.url, { method: 'POST', body: form })
await api.patch('/api/v1/member/profile', { avatar: key })

// download: send the key the row answered, open the URL — never store it
const { download_url } = await api.post('/api/v1/member/storage:sign-download', {
  context: 'INVOICE_DOCUMENT',
  key: invoice.document_storage_key,
})
window.location.assign(download_url)`,filename:"files.ts",language:"ts"})]})]})}export{c as component};
