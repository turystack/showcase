import{j as e,ai as o}from"./index-BONnMOjz.js";import{C as l}from"./CodeBlock-Bfbn3ig9.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const n=`  # The local AppSync Events: the realtime API the API and workers publish
  # to (IAM) and the apps subscribe to (the realtime authorizer, a Lambda in
  # Floci).
  appsync-events:
    build: ../turystack/aws-appsync-events-emulator   # or image: aws-appsync-events-emulator:0.1.0
    restart: unless-stopped
    ports:
      - '127.0.0.1:\${APPSYNC_EVENTS_PORT:-38924}:4580'
    environment:
      API_ID: local
      REGION: us-east-1
      NAMESPACES: user,chat
      # IAM publishes; the authorizer connects and subscribes (the defaults, as @turystack/infra creates the API).
      LAMBDA_ENDPOINT: http://floci:4566
      LAMBDA_AUTHORIZER_FUNCTION: arn:aws:lambda:us-east-1:000000000000:function:e2e-acme-realtime-authorizer-fn
      SIGV4_VERIFY: shape
    depends_on:
      floci:
        condition: service_healthy
    # The image has its own HEALTHCHECK (GET /health); repeated here for compose's \`depends_on\`.
    healthcheck:
      test: ['CMD', 'node', '-e', "fetch('http://127.0.0.1:4580/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
      interval: 5s
      timeout: 3s
      retries: 12`,a=[{port:"4580",published:"38924",serves:"Plain HTTP and ws://"},{port:"4581",published:"38925",serves:"Optional: HTTPS and wss://"},{port:"4582",published:"38926",serves:"Optional: the CONNECT forward proxy"}],t="px-4 py-3 text-left font-medium text-muted-foreground";function p(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Getting Started"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Docker Compose"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"The snippet goes under services: beside floci, here in the shape of acme/docker-compose.yml."}),e.jsxs("p",{className:"mt-2 max-w-3xl text-muted-foreground",children:["It uses one port, 4580, which serves plain HTTP (the publish) and ws:// (the WebSocket). That is all the default setup needs; the HTTPS listener and the proxy are an"," ",e.jsx(o,{className:"text-lib hover:underline",to:"/libs/aws-appsync-events-emulator/connecting-apps",children:"optional extra"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The service"}),e.jsx(l,{code:n,filename:"docker-compose.yml",language:"yaml"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Ports"}),e.jsx("div",{className:"overflow-x-auto rounded-lg border border-border",children:e.jsxs("table",{className:"w-full min-w-[32rem] text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-border border-b bg-muted/50",children:[e.jsx("th",{className:t,children:"Container"}),e.jsx("th",{className:t,children:"Host (default)"}),e.jsx("th",{className:t,children:"Serves"})]})}),e.jsx("tbody",{children:a.map((s,r)=>e.jsxs("tr",{className:r<a.length-1?"border-border border-b":"",children:[e.jsx("td",{className:"px-4 py-3",children:e.jsx("code",{className:"text-lib text-xs",children:s.port})}),e.jsx("td",{className:"px-4 py-3",children:e.jsxs("code",{className:"text-xs",children:["127.0.0.1:",s.published]})}),e.jsx("td",{className:"px-4 py-3 text-muted-foreground",children:s.serves})]},s.port))})]})}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"38924 continues the project's 38920+ block (38923 is the Floci console). The snippet publishes only 4580; the optional HTTPS listener and proxy take 38925 and 38926. Bind them to 127.0.0.1 only."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Persistence"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"None. Subscriptions live as long as their sockets, as on AWS."})]})]})}export{p as component};
