import{c as e}from"./rolldown-runtime-DW5HCzyx.js";import{t}from"./AnimatePresence-ncGLzKOb.js";import{t as n}from"./proxy-Bu8D8oJ2.js";import{t as r}from"./react-CqfD594O.js";import{n as i,t as a}from"./tw-CrBinnyI.js";import{t as o}from"./jsx-runtime-BPobQzQg.js";import{A as s,z as c}from"./Text-8kJ_g-2I.js";var l=e(r(),1),u=o(),d={0:`pt-0`,1:`pt-0.5`,2:`pt-1`,3:`pt-2`,4:`pt-4`,5:`pt-8`,6:`pt-16`,7:`pt-32`,8:`pt-64`},f={0:`pr-0`,1:`pr-0.5`,2:`pr-1`,3:`pr-2`,4:`pr-4`,5:`pr-8`,6:`pr-16`,7:`pr-32`,8:`pr-64`},p=({x:e,y:t,...n})=>(0,u.jsx)(`div`,{className:a(n.className,e==null?``:f[e],t==null?``:d[t]),style:{paddingRight:e!=null&&f[e]==null?e:void 0,paddingTop:t!=null&&d[t]==null?t:void 0,...n.style}}),m=[`Destroying containers`],h=({className:e,thickness:t=6,size:n=20})=>(0,u.jsx)(`div`,{className:`loader ${e}`,children:(0,u.jsx)(`style`,{jsx:!0,children:`
        .loader {
          border: ${t}px solid rgba(0, 0, 0, 0);
          border-top: ${t}px solid currentColor;
          border-radius: 50%;
          width: ${n}px;
          height: ${n}px;
          animation: spin 1.5s ease infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `})}),g=e=>(0,u.jsx)(_,{...e,children:(0,u.jsx)(h,{})}),_=i.div`
  flex items-center justify-center w-full h-full flex-grow text-center
`,v=2e3,y=e=>async function*(){for(yield e[0];;)yield e[Math.floor(Math.random()*e.length)],await new Promise(e=>setTimeout(e,v))},b=({messages:e})=>{let[r,i]=(0,l.useState)(``),a=(0,l.useMemo)(()=>y(e),[e]);return(0,l.useEffect)(()=>{(async()=>{for await(let e of a())i(e)})()},[]),(0,u.jsx)(t,{children:(0,u.jsx)(x,{children:(0,u.jsx)(n.div,{initial:{y:10,position:`absolute`},animate:{y:0},exit:{y:-100,position:`absolute`},children:(0,u.jsxs)(c,{children:[r,`...`]})},r)})})},x=i.div`
 relative flex justify-center w-full h-5
`,S=({text:e,messages:t})=>(0,u.jsxs)(C,{children:[(0,u.jsx)(s,{children:e}),(0,u.jsx)(p,{y:5}),(0,u.jsx)(g,{}),(0,u.jsx)(p,{y:5}),t.length!==0&&(0,u.jsx)(b,{messages:t})]}),C=i.div`
  flex flex-col items-center justify-center min-w-full md:min-w-80
`;export{p as a,m as i,h as n,S as r,g as t};