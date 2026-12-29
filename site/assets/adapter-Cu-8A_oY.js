import{j as e}from"./index-B-IOMC_S.js";import{C as t}from"./CodeBlock-BrRouT4T.js";import{P as r}from"./PropsTable-C3kAvQ6I.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const a=[{description:"The StorageAdapter in use; bind a provider here.",name:"STORAGE_ADAPTER",required:!1,type:"symbol"},{description:"The S3Client the aws-s3 adapter is built on.",name:"STORAGE_ADAPTER_AWS_S3",required:!1,type:"symbol"},{description:"The resolved StorageModuleOptions.",name:"STORAGE_OPTIONS",required:!1,type:"symbol"},{description:"The context catalogue passed to register.",name:"STORAGE_CONTEXTS",required:!1,type:"symbol"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Adapter"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Storage sits behind StorageAdapter. aws-s3 is built in; another provider implements it and binds to STORAGE_ADAPTER."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"StorageAdapter"}),e.jsx(t,{code:`import type { StorageAdapter } from '@turystack/nestjs-storage'

interface StorageAdapter {
  createPresignedPost(input: CreatePresignedPostInput): Promise<CreatePresignedPostOutput>
  getPresignedDownloadUrl(input: GetPresignedDownloadUrlInput): Promise<string>
  getObject(bucket: string, key: string): Promise<GetObjectOutput>
  headObject(bucket: string, key: string): Promise<HeadObjectOutput>
  // ranged GET: fewer bytes at the end of the object, none past it
  readObjectRange(input: AdapterReadObjectRangeInput): Promise<Uint8Array>
  copyObject(bucket: string, sourceKey: string, destinationKey: string): Promise<void>
  putObject(input: PutObjectInput): Promise<void>
  deleteObject(bucket: string, key: string): Promise<void>

  // multipart: metadata only, no bytes pass through
  createMultipartUpload(
    input: AdapterCreateMultipartUploadInput,
  ): Promise<AdapterCreateMultipartUploadOutput>
  signUploadPart(input: AdapterSignUploadPartInput): Promise<AdapterSignUploadPartOutput>
  // every page: { parts: AdapterUploadedPart[] }
  listParts(input: AdapterListPartsInput): Promise<AdapterListPartsOutput>
  completeMultipartUpload(
    input: AdapterCompleteMultipartUploadInput,
  ): Promise<AdapterCompleteMultipartUploadOutput>
  // an upload already gone is not an error
  abortMultipartUpload(input: AdapterAbortMultipartUploadInput): Promise<void>
}`,filename:"storage.adapter.interface.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A multipart refusal is a StorageMultipartRejectedError; any other error passes through."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"aws-s3"}),e.jsx("p",{className:"text-muted-foreground",children:"Presigned POST, GET and UploadPart, plus the multipart calls and ListParts. The client uses checksums WHEN_REQUIRED."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Tokens"}),e.jsx(r,{props:a}),e.jsx(t,{code:`import { STORAGE_ADAPTER } from '@turystack/nestjs-storage'

const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
  .overrideProvider(STORAGE_ADAPTER)
  .useValue(fakeAdapter) // an StorageAdapter
  .compile()`,filename:"storage.test.ts",language:"ts"})]})]})}export{d as component};
