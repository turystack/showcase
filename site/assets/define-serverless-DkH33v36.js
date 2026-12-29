import{j as e}from"./index-CTlDq7Xf.js";import{C as s}from"./CodeBlock-Bf8lfgvL.js";import{P as t}from"./PropsTable-BguU5GCV.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const o=[{description:"What every function needs, without the controllers.",name:"module",required:!0,type:"ServerModule"},{description:"CORS, locales and the rest of how a request is answered.",name:"server",type:"ServerApplicationOptionsInput"},{default:"'api'",description:"Before every route. Not accepted in server.",name:"globalPrefix",type:"string"},{default:"<audience>-<domain>",description:"Names the function a controller goes to.",name:"group",type:"(place: ControllerPlace) => string"}];function n(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"defineServerless"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Declares how the API is cut: the default export of src/serverless.ts."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Options"}),e.jsx(t,{props:o})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The shared module"}),e.jsx("p",{className:"text-muted-foreground",children:"The app’s module without its controllers. The app imports it too, so the list exists once."}),e.jsx(s,{code:`@Module({
  imports: [
    ConfigModule.register({ schema }),
    DatabaseModule.register(database),
    AccessModule.register(access),
    EventModule,
  ],
})
export class SharedModule {}

@Module({
  controllers: [EventConsoleController],
  imports: [SharedModule],
})
export class AppModule {}`,filename:"src/shared.module.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Keep the domains its libraries call: OAuthModule and AccessModule build classes of the app when they start."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Group another way"}),e.jsx(s,{code:`export default defineServerless({
  group: ({ folders: [audience] }) => audience ?? 'shared',
  module: SharedModule,
})`,filename:"src/serverless.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"One function per audience: fewer cold starts, more code in each."})]})]})}export{n as component};
