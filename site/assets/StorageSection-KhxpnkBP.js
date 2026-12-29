import{j as e,F as h}from"./index-B-IOMC_S.js";import{C as n}from"./CodeBlock-BrRouT4T.js";function m({items:s}){return e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:h.Children.map(s,t=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:t})]}))})}function u({children:s,definition:{constant:t,resolver:r,resource:o},item:d,library:i,permissions:l,redisPrefix:c,table:a}){return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The table"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsxs("code",{children:["<stage>-<project>-",a]}),", the library's own. No other library reads or writes it, and no table is shared."]}),e.jsx(n,{code:`Partition key   pk (S), no sort key
Billing         on-demand
TTL attribute   expires_at (N, epoch seconds)
${d}`,filename:`dev-acme-${a}`,language:"text"}),s]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Creating it"}),e.jsxs("p",{className:"text-muted-foreground",children:["The infrastructure reads the definition from"," ",e.jsxs("code",{children:["@turystack/",i,"/table"]}),", an entry that loads neither Nest nor the AWS SDK."]}),e.jsx(n,{code:`import { ${t}, ${r} } from '@turystack/${i}/table'

new aws.dynamodb.Table('${o}', {
  attributes: [{ name: ${t}.partitionKey, type: 'S' }],
  billingMode: ${t}.billingMode,
  hashKey: ${t}.partitionKey,
  name: ${r}(\`\${stage}-\${project}-\`), // dev-acme-${a}
  ttl: { attributeName: ${t}.ttlAttribute, enabled: true },
})`,filename:"infra",language:"ts"}),e.jsx(m,{items:["At boot the module reads one key of the table. When it is missing, the application does not start, and the error has the two aws dynamodb commands that create it",e.jsxs(e.Fragment,{children:["The role needs ",l,". Nothing here queries or scans"]}),e.jsxs(e.Fragment,{children:["On Redis, which has no tables, every key is under"," ",e.jsx("code",{children:c})]})]})]})]})}export{m as S,u as a};
