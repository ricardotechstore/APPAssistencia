var Ct=Object.defineProperty;var Ue=e=>{throw TypeError(e)};var St=(e,t,a)=>t in e?Ct(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var m=(e,t,a)=>St(e,typeof t!="symbol"?t+"":t,a),Be=(e,t,a)=>t.has(e)||Ue("Cannot "+a);var i=(e,t,a)=>(Be(e,t,"read from private field"),a?a.call(e):t.get(e)),h=(e,t,a)=>t.has(e)?Ue("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),p=(e,t,a,r)=>(Be(e,t,"write to private field"),r?r.call(e,a):t.set(e,a),a),x=(e,t,a)=>(Be(e,t,"access private method"),a);var We=(e,t,a,r)=>({set _(s){p(e,t,s,a)},get _(){return i(e,t,r)}});var Ke=(e,t,a)=>(r,s)=>{let n=-1;return o(0);async function o(l){if(l<=n)throw new Error("next() called multiple times");n=l;let c,d=!1,u;if(e[l]?(u=e[l][0][0],r.req.routeIndex=l):u=l===e.length&&s||void 0,u)try{c=await u(r,()=>o(l+1))}catch(f){if(f instanceof Error&&t)r.error=f,c=await t(f,r),d=!0;else throw f}else r.finalized===!1&&a&&(c=await a(r));return c&&(r.finalized===!1||d)&&(r.res=c),r}},Pt=Symbol(),_t=async(e,t=Object.create(null))=>{const{all:a=!1,dot:r=!1}=t,n=(e instanceof dt?e.raw.headers:e.headers).get("Content-Type");return n!=null&&n.startsWith("multipart/form-data")||n!=null&&n.startsWith("application/x-www-form-urlencoded")?Rt(e,{all:a,dot:r}):{}};async function Rt(e,t){const a=await e.formData();return a?Ot(a,t):{}}function Ot(e,t){const a=Object.create(null);return e.forEach((r,s)=>{t.all||s.endsWith("[]")?Tt(a,s,r):a[s]=r}),t.dot&&Object.entries(a).forEach(([r,s])=>{r.includes(".")&&(It(a,r,s),delete a[r])}),a}var Tt=(e,t,a)=>{e[t]!==void 0?Array.isArray(e[t])?e[t].push(a):e[t]=[e[t],a]:t.endsWith("[]")?e[t]=[a]:e[t]=a},It=(e,t,a)=>{if(/(?:^|\.)__proto__\./.test(t))return;let r=e;const s=t.split(".");s.forEach((n,o)=>{o===s.length-1?r[n]=a:((!r[n]||typeof r[n]!="object"||Array.isArray(r[n])||r[n]instanceof File)&&(r[n]=Object.create(null)),r=r[n])})},st=e=>{const t=e.split("/");return t[0]===""&&t.shift(),t},At=e=>{const{groups:t,path:a}=Nt(e),r=st(a);return kt(r,t)},Nt=e=>{const t=[];return e=e.replace(/\{[^}]+\}/g,(a,r)=>{const s=`@${r}`;return t.push([s,a]),s}),{groups:t,path:e}},kt=(e,t)=>{for(let a=t.length-1;a>=0;a--){const[r]=t[a];for(let s=e.length-1;s>=0;s--)if(e[s].includes(r)){e[s]=e[s].replace(r,t[a][1]);break}}return e},Re={},Dt=(e,t)=>{if(e==="*")return"*";const a=e.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(a){const r=`${e}#${t}`;return Re[r]||(a[2]?Re[r]=t&&t[0]!==":"&&t[0]!=="*"?[r,a[1],new RegExp(`^${a[2]}(?=/${t})`)]:[e,a[1],new RegExp(`^${a[2]}$`)]:Re[r]=[e,a[1],!0]),Re[r]}return null},ze=(e,t)=>{try{return t(e)}catch{return e.replace(/(?:%[0-9A-Fa-f]{2})+/g,a=>{try{return t(a)}catch{return a}})}},nt=e=>ze(e,decodeURI),it=e=>{const t=e.url,a=t.indexOf("/",t.indexOf(":")+4);let r=a;for(;r<t.length;r++){const s=t.charCodeAt(r);if(s===37){const n=t.indexOf("?",r),o=t.indexOf("#",r),l=n===-1?o===-1?void 0:o:o===-1?n:Math.min(n,o),c=t.slice(a,l);return nt(c.includes("%25")?c.replace(/%25/g,"%2525"):c)}else if(s===63||s===35)break}return t.slice(a,r)},$t=e=>{const t=it(e);return t.length>1&&t.at(-1)==="/"?t.slice(0,-1):t},ne=(e,t,...a)=>(a.length&&(t=ne(t,...a)),`${(e==null?void 0:e[0])==="/"?"":"/"}${e}${t==="/"?"":`${(e==null?void 0:e.at(-1))==="/"?"":"/"}${(t==null?void 0:t[0])==="/"?t.slice(1):t}`}`),ot=e=>{if(e.charCodeAt(e.length-1)!==63||!e.includes(":"))return null;const t=e.split("/"),a=[];let r="";return t.forEach(s=>{if(s!==""&&!/\:/.test(s))r+="/"+s;else if(/\:/.test(s))if(/\?/.test(s)){a.length===0&&r===""?a.push("/"):a.push(r);const n=s.replace("?","");r+="/"+n,a.push(r)}else r+="/"+s}),a.filter((s,n,o)=>o.indexOf(s)===n)},Le=e=>/[%+]/.test(e)?(e.indexOf("+")!==-1&&(e=e.replace(/\+/g," ")),e.indexOf("%")!==-1?ze(e,ct):e):e,lt=(e,t,a)=>{let r;if(!a&&t&&!/[%+]/.test(t)){let o=e.indexOf("?",8);if(o===-1)return;for(e.startsWith(t,o+1)||(o=e.indexOf(`&${t}`,o+1));o!==-1;){const l=e.charCodeAt(o+t.length+1);if(l===61){const c=o+t.length+2,d=e.indexOf("&",c);return Le(e.slice(c,d===-1?void 0:d))}else if(l==38||isNaN(l))return"";o=e.indexOf(`&${t}`,o+1)}if(r=/[%+]/.test(e),!r)return}const s={};r??(r=/[%+]/.test(e));let n=e.indexOf("?",8);for(;n!==-1;){const o=e.indexOf("&",n+1);let l=e.indexOf("=",n);l>o&&o!==-1&&(l=-1);let c=e.slice(n+1,l===-1?o===-1?void 0:o:l);if(r&&(c=Le(c)),n=o,c==="")continue;let d;l===-1?d="":(d=e.slice(l+1,o===-1?void 0:o),r&&(d=Le(d))),a?(s[c]&&Array.isArray(s[c])||(s[c]=[]),s[c].push(d)):s[c]??(s[c]=d)}return t?s[t]:s},Bt=lt,Lt=(e,t)=>lt(e,t,!0),ct=decodeURIComponent,Ve=e=>ze(e,ct),le,O,M,ut,ft,Me,H,Qe,dt=(Qe=class{constructor(e,t="/",a=[[]]){h(this,M);m(this,"raw");h(this,le);h(this,O);m(this,"routeIndex",0);m(this,"path");m(this,"bodyCache",{});h(this,H,e=>{const{bodyCache:t,raw:a}=this,r=t[e];if(r)return r;const s=Object.keys(t)[0];return s?t[s].then(n=>(s==="json"&&(n=JSON.stringify(n)),new Response(n)[e]())):t[e]=a[e]()});this.raw=e,this.path=t,p(this,O,a),p(this,le,{})}param(e){return e?x(this,M,ut).call(this,e):x(this,M,ft).call(this)}query(e){return Bt(this.url,e)}queries(e){return Lt(this.url,e)}header(e){if(e)return this.raw.headers.get(e)??void 0;const t={};return this.raw.headers.forEach((a,r)=>{t[r]=a}),t}async parseBody(e){var t;return(t=this.bodyCache).parsedBody??(t.parsedBody=await _t(this,e))}json(){return i(this,H).call(this,"text").then(e=>JSON.parse(e))}text(){return i(this,H).call(this,"text")}arrayBuffer(){return i(this,H).call(this,"arrayBuffer")}blob(){return i(this,H).call(this,"blob")}formData(){return i(this,H).call(this,"formData")}addValidatedData(e,t){i(this,le)[e]=t}valid(e){return i(this,le)[e]}get url(){return this.raw.url}get method(){return this.raw.method}get[Pt](){return i(this,O)}get matchedRoutes(){return i(this,O)[0].map(([[,e]])=>e)}get routePath(){return i(this,O)[0].map(([[,e]])=>e)[this.routeIndex].path}},le=new WeakMap,O=new WeakMap,M=new WeakSet,ut=function(e){const t=i(this,O)[0][this.routeIndex][1][e],a=x(this,M,Me).call(this,t);return a&&/\%/.test(a)?Ve(a):a},ft=function(){const e={},t=Object.keys(i(this,O)[0][this.routeIndex][1]);for(const a of t){const r=x(this,M,Me).call(this,i(this,O)[0][this.routeIndex][1][a]);r!==void 0&&(e[a]=/\%/.test(r)?Ve(r):r)}return e},Me=function(e){return i(this,O)[1]?i(this,O)[1][e]:e},H=new WeakMap,Qe),Ft={Stringify:1},pt=async(e,t,a,r,s)=>{typeof e=="object"&&!(e instanceof String)&&(e instanceof Promise||(e=e.toString()),e instanceof Promise&&(e=await e));const n=e.callbacks;return n!=null&&n.length?(s?s[0]+=e:s=[e],Promise.all(n.map(l=>l({phase:t,buffer:s,context:r}))).then(l=>Promise.all(l.filter(Boolean).map(c=>pt(c,t,!1,r,s))).then(()=>s[0]))):Promise.resolve(e)},Mt="text/plain; charset=UTF-8",Fe=(e,t)=>({"Content-Type":e,...t}),be=(e,t)=>new Response(e,t),Ee,je,$,ce,B,P,Ce,de,ue,Y,Se,Pe,q,ie,Ze,zt=(Ze=class{constructor(e,t){h(this,q);h(this,Ee);h(this,je);m(this,"env",{});h(this,$);m(this,"finalized",!1);m(this,"error");h(this,ce);h(this,B);h(this,P);h(this,Ce);h(this,de);h(this,ue);h(this,Y);h(this,Se);h(this,Pe);m(this,"render",(...e)=>(i(this,de)??p(this,de,t=>this.html(t)),i(this,de).call(this,...e)));m(this,"setLayout",e=>p(this,Ce,e));m(this,"getLayout",()=>i(this,Ce));m(this,"setRenderer",e=>{p(this,de,e)});m(this,"header",(e,t,a)=>{this.finalized&&p(this,P,be(i(this,P).body,i(this,P)));const r=i(this,P)?i(this,P).headers:i(this,Y)??p(this,Y,new Headers);t===void 0?r.delete(e):a!=null&&a.append?r.append(e,t):r.set(e,t)});m(this,"status",e=>{p(this,ce,e)});m(this,"set",(e,t)=>{i(this,$)??p(this,$,new Map),i(this,$).set(e,t)});m(this,"get",e=>i(this,$)?i(this,$).get(e):void 0);m(this,"newResponse",(...e)=>x(this,q,ie).call(this,...e));m(this,"body",(e,t,a)=>x(this,q,ie).call(this,e,t,a));m(this,"text",(e,t,a)=>!i(this,Y)&&!i(this,ce)&&!t&&!a&&!this.finalized?new Response(e):x(this,q,ie).call(this,e,t,Fe(Mt,a)));m(this,"json",(e,t,a)=>x(this,q,ie).call(this,JSON.stringify(e),t,Fe("application/json",a)));m(this,"html",(e,t,a)=>{const r=s=>x(this,q,ie).call(this,s,t,Fe("text/html; charset=UTF-8",a));return typeof e=="object"?pt(e,Ft.Stringify,!1,{}).then(r):r(e)});m(this,"redirect",(e,t)=>{const a=String(e);return this.header("Location",/[^\x00-\xFF]/.test(a)?encodeURI(a):a),this.newResponse(null,t??302)});m(this,"notFound",()=>(i(this,ue)??p(this,ue,()=>be()),i(this,ue).call(this,this)));p(this,Ee,e),t&&(p(this,B,t.executionCtx),this.env=t.env,p(this,ue,t.notFoundHandler),p(this,Pe,t.path),p(this,Se,t.matchResult))}get req(){return i(this,je)??p(this,je,new dt(i(this,Ee),i(this,Pe),i(this,Se))),i(this,je)}get event(){if(i(this,B)&&"respondWith"in i(this,B))return i(this,B);throw Error("This context has no FetchEvent")}get executionCtx(){if(i(this,B))return i(this,B);throw Error("This context has no ExecutionContext")}get res(){return i(this,P)||p(this,P,be(null,{headers:i(this,Y)??p(this,Y,new Headers)}))}set res(e){if(i(this,P)&&e){e=be(e.body,e);for(const[t,a]of i(this,P).headers.entries())if(t!=="content-type")if(t==="set-cookie"){const r=i(this,P).headers.getSetCookie();e.headers.delete("set-cookie");for(const s of r)e.headers.append("set-cookie",s)}else e.headers.set(t,a)}p(this,P,e),this.finalized=!0}get var(){return i(this,$)?Object.fromEntries(i(this,$)):{}}},Ee=new WeakMap,je=new WeakMap,$=new WeakMap,ce=new WeakMap,B=new WeakMap,P=new WeakMap,Ce=new WeakMap,de=new WeakMap,ue=new WeakMap,Y=new WeakMap,Se=new WeakMap,Pe=new WeakMap,q=new WeakSet,ie=function(e,t,a){const r=i(this,P)?new Headers(i(this,P).headers):i(this,Y)??new Headers;if(typeof t=="object"&&"headers"in t){const n=t.headers instanceof Headers?t.headers:new Headers(t.headers);for(const[o,l]of n)o.toLowerCase()==="set-cookie"?r.append(o,l):r.set(o,l)}if(a)for(const[n,o]of Object.entries(a))if(typeof o=="string")r.set(n,o);else{r.delete(n);for(const l of o)r.append(n,l)}const s=typeof t=="number"?t:(t==null?void 0:t.status)??i(this,ce);return be(e,{status:s,headers:r})},Ze),w="ALL",Ht="all",qt=["get","post","put","delete","options","patch"],mt="Can not add a route since the matcher is already built.",ht=class extends Error{},Jt="__COMPOSED_HANDLER",Ut=e=>e.text("404 Not Found",404),Ge=(e,t)=>{if("getResponse"in e){const a=e.getResponse();return t.newResponse(a.body,a)}return console.error(e),t.text("Internal Server Error",500)},I,E,gt,A,V,Oe,Te,fe,Wt=(fe=class{constructor(t={}){h(this,E);m(this,"get");m(this,"post");m(this,"put");m(this,"delete");m(this,"options");m(this,"patch");m(this,"all");m(this,"on");m(this,"use");m(this,"router");m(this,"getPath");m(this,"_basePath","/");h(this,I,"/");m(this,"routes",[]);h(this,A,Ut);m(this,"errorHandler",Ge);m(this,"onError",t=>(this.errorHandler=t,this));m(this,"notFound",t=>(p(this,A,t),this));m(this,"fetch",(t,...a)=>x(this,E,Te).call(this,t,a[1],a[0],t.method));m(this,"request",(t,a,r,s)=>t instanceof Request?this.fetch(a?new Request(t,a):t,r,s):(t=t.toString(),this.fetch(new Request(/^https?:\/\//.test(t)?t:`http://localhost${ne("/",t)}`,a),r,s)));m(this,"fire",()=>{addEventListener("fetch",t=>{t.respondWith(x(this,E,Te).call(this,t.request,t,void 0,t.request.method))})});[...qt,Ht].forEach(n=>{this[n]=(o,...l)=>(typeof o=="string"?p(this,I,o):x(this,E,V).call(this,n,i(this,I),o),l.forEach(c=>{x(this,E,V).call(this,n,i(this,I),c)}),this)}),this.on=(n,o,...l)=>{for(const c of[o].flat()){p(this,I,c);for(const d of[n].flat())l.map(u=>{x(this,E,V).call(this,d.toUpperCase(),i(this,I),u)})}return this},this.use=(n,...o)=>(typeof n=="string"?p(this,I,n):(p(this,I,"*"),o.unshift(n)),o.forEach(l=>{x(this,E,V).call(this,w,i(this,I),l)}),this);const{strict:r,...s}=t;Object.assign(this,s),this.getPath=r??!0?t.getPath??it:$t}route(t,a){const r=this.basePath(t);return a.routes.map(s=>{var o;let n;a.errorHandler===Ge?n=s.handler:(n=async(l,c)=>(await Ke([],a.errorHandler)(l,()=>s.handler(l,c))).res,n[Jt]=s.handler),x(o=r,E,V).call(o,s.method,s.path,n)}),this}basePath(t){const a=x(this,E,gt).call(this);return a._basePath=ne(this._basePath,t),a}mount(t,a,r){let s,n;r&&(typeof r=="function"?n=r:(n=r.optionHandler,r.replaceRequest===!1?s=c=>c:s=r.replaceRequest));const o=n?c=>{const d=n(c);return Array.isArray(d)?d:[d]}:c=>{let d;try{d=c.executionCtx}catch{}return[c.env,d]};s||(s=(()=>{const c=ne(this._basePath,t),d=c==="/"?0:c.length;return u=>{const f=new URL(u.url);return f.pathname=f.pathname.slice(d)||"/",new Request(f,u)}})());const l=async(c,d)=>{const u=await a(s(c.req.raw),...o(c));if(u)return u;await d()};return x(this,E,V).call(this,w,ne(t,"*"),l),this}},I=new WeakMap,E=new WeakSet,gt=function(){const t=new fe({router:this.router,getPath:this.getPath});return t.errorHandler=this.errorHandler,p(t,A,i(this,A)),t.routes=this.routes,t},A=new WeakMap,V=function(t,a,r){t=t.toUpperCase(),a=ne(this._basePath,a);const s={basePath:this._basePath,path:a,method:t,handler:r};this.router.add(t,a,[r,s]),this.routes.push(s)},Oe=function(t,a){if(t instanceof Error)return this.errorHandler(t,a);throw t},Te=function(t,a,r,s){if(s==="HEAD")return(async()=>new Response(null,await x(this,E,Te).call(this,t,a,r,"GET")))();const n=this.getPath(t,{env:r}),o=this.router.match(s,n),l=new zt(t,{path:n,matchResult:o,env:r,executionCtx:a,notFoundHandler:i(this,A)});if(o[0].length===1){let d;try{d=o[0][0][0][0](l,async()=>{l.res=await i(this,A).call(this,l)})}catch(u){return x(this,E,Oe).call(this,u,l)}return d instanceof Promise?d.then(u=>u||(l.finalized?l.res:i(this,A).call(this,l))).catch(u=>x(this,E,Oe).call(this,u,l)):d??i(this,A).call(this,l)}const c=Ke(o[0],this.errorHandler,i(this,A));return(async()=>{try{const d=await c(l);if(!d.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return d.res}catch(d){return x(this,E,Oe).call(this,d,l)}})()},fe),xt=[];function Kt(e,t){const a=this.buildAllMatchers(),r=((s,n)=>{const o=a[s]||a[w],l=o[2][n];if(l)return l;const c=n.match(o[0]);if(!c)return[[],xt];const d=c.indexOf("",1);return[o[1][d],c]});return this.match=r,r(e,t)}var Ae="[^/]+",ye=".*",we="(?:|/.*)",oe=Symbol(),Vt=new Set(".\\+*[^]$()");function Gt(e,t){return e.length===1?t.length===1?e<t?-1:1:-1:t.length===1||e===ye||e===we?1:t===ye||t===we?-1:e===Ae?1:t===Ae?-1:e.length===t.length?e<t?-1:1:t.length-e.length}var X,Q,N,te,Yt=(te=class{constructor(){h(this,X);h(this,Q);h(this,N,Object.create(null))}insert(t,a,r,s,n){if(t.length===0){if(i(this,X)!==void 0)throw oe;if(n)return;p(this,X,a);return}const[o,...l]=t,c=o==="*"?l.length===0?["","",ye]:["","",Ae]:o==="/*"?["","",we]:o.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let d;if(c){const u=c[1];let f=c[2]||Ae;if(u&&c[2]&&(f===".*"||(f=f.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(f))))throw oe;if(d=i(this,N)[f],!d){if(Object.keys(i(this,N)).some(g=>g!==ye&&g!==we))throw oe;if(n)return;d=i(this,N)[f]=new te,u!==""&&p(d,Q,s.varIndex++)}!n&&u!==""&&r.push([u,i(d,Q)])}else if(d=i(this,N)[o],!d){if(Object.keys(i(this,N)).some(u=>u.length>1&&u!==ye&&u!==we))throw oe;if(n)return;d=i(this,N)[o]=new te}d.insert(l,a,r,s,n)}buildRegExpStr(){const a=Object.keys(i(this,N)).sort(Gt).map(r=>{const s=i(this,N)[r];return(typeof i(s,Q)=="number"?`(${r})@${i(s,Q)}`:Vt.has(r)?`\\${r}`:r)+s.buildRegExpStr()});return typeof i(this,X)=="number"&&a.unshift(`#${i(this,X)}`),a.length===0?"":a.length===1?a[0]:"(?:"+a.join("|")+")"}},X=new WeakMap,Q=new WeakMap,N=new WeakMap,te),Ne,_e,et,Xt=(et=class{constructor(){h(this,Ne,{varIndex:0});h(this,_e,new Yt)}insert(e,t,a){const r=[],s=[];for(let o=0;;){let l=!1;if(e=e.replace(/\{[^}]+\}/g,c=>{const d=`@\\${o}`;return s[o]=[d,c],o++,l=!0,d}),!l)break}const n=e.match(/(?::[^\/]+)|(?:\/\*$)|./g)||[];for(let o=s.length-1;o>=0;o--){const[l]=s[o];for(let c=n.length-1;c>=0;c--)if(n[c].indexOf(l)!==-1){n[c]=n[c].replace(l,s[o][1]);break}}return i(this,_e).insert(n,t,r,i(this,Ne),a),r}buildRegExp(){let e=i(this,_e).buildRegExpStr();if(e==="")return[/^$/,[],[]];let t=0;const a=[],r=[];return e=e.replace(/#(\d+)|@(\d+)|\.\*\$/g,(s,n,o)=>n!==void 0?(a[++t]=Number(n),"$()"):(o!==void 0&&(r[Number(o)]=++t),"")),[new RegExp(`^${e}`),a,r]}},Ne=new WeakMap,_e=new WeakMap,et),Qt=[/^$/,[],Object.create(null)],Ie=Object.create(null);function bt(e){return Ie[e]??(Ie[e]=new RegExp(e==="*"?"":`^${e.replace(/\/\*$|([.\\+*[^\]$()])/g,(t,a)=>a?`\\${a}`:"(?:|/.*)")}$`))}function Zt(){Ie=Object.create(null)}function ea(e){var d;const t=new Xt,a=[];if(e.length===0)return Qt;const r=e.map(u=>[!/\*|\/:/.test(u[0]),...u]).sort(([u,f],[g,v])=>u?1:g?-1:f.length-v.length),s=Object.create(null);for(let u=0,f=-1,g=r.length;u<g;u++){const[v,b,T]=r[u];v?s[b]=[T.map(([R])=>[R,Object.create(null)]),xt]:f++;let j;try{j=t.insert(b,f,v)}catch(R){throw R===oe?new ht(b):R}v||(a[f]=T.map(([R,y])=>{const k=Object.create(null);for(y-=1;y>=0;y--){const[he,De]=j[y];k[he]=De}return[R,k]}))}const[n,o,l]=t.buildRegExp();for(let u=0,f=a.length;u<f;u++)for(let g=0,v=a[u].length;g<v;g++){const b=(d=a[u][g])==null?void 0:d[1];if(!b)continue;const T=Object.keys(b);for(let j=0,R=T.length;j<R;j++)b[T[j]]=l[b[T[j]]]}const c=[];for(const u in o)c[u]=a[o[u]];return[n,c,s]}function se(e,t){if(e){for(const a of Object.keys(e).sort((r,s)=>s.length-r.length))if(bt(a).test(t))return[...e[a]]}}var J,U,ke,vt,tt,ta=(tt=class{constructor(){h(this,ke);m(this,"name","RegExpRouter");h(this,J);h(this,U);m(this,"match",Kt);p(this,J,{[w]:Object.create(null)}),p(this,U,{[w]:Object.create(null)})}add(e,t,a){var l;const r=i(this,J),s=i(this,U);if(!r||!s)throw new Error(mt);r[e]||[r,s].forEach(c=>{c[e]=Object.create(null),Object.keys(c[w]).forEach(d=>{c[e][d]=[...c[w][d]]})}),t==="/*"&&(t="*");const n=(t.match(/\/:/g)||[]).length;if(/\*$/.test(t)){const c=bt(t);e===w?Object.keys(r).forEach(d=>{var u;(u=r[d])[t]||(u[t]=se(r[d],t)||se(r[w],t)||[])}):(l=r[e])[t]||(l[t]=se(r[e],t)||se(r[w],t)||[]),Object.keys(r).forEach(d=>{(e===w||e===d)&&Object.keys(r[d]).forEach(u=>{c.test(u)&&r[d][u].push([a,n])})}),Object.keys(s).forEach(d=>{(e===w||e===d)&&Object.keys(s[d]).forEach(u=>c.test(u)&&s[d][u].push([a,n]))});return}const o=ot(t)||[t];for(let c=0,d=o.length;c<d;c++){const u=o[c];Object.keys(s).forEach(f=>{var g;(e===w||e===f)&&((g=s[f])[u]||(g[u]=[...se(r[f],u)||se(r[w],u)||[]]),s[f][u].push([a,n-d+c+1]))})}}buildAllMatchers(){const e=Object.create(null);return Object.keys(i(this,U)).concat(Object.keys(i(this,J))).forEach(t=>{e[t]||(e[t]=x(this,ke,vt).call(this,t))}),p(this,J,p(this,U,void 0)),Zt(),e}},J=new WeakMap,U=new WeakMap,ke=new WeakSet,vt=function(e){const t=[];let a=e===w;return[i(this,J),i(this,U)].forEach(r=>{const s=r[e]?Object.keys(r[e]).map(n=>[n,r[e][n]]):[];s.length!==0?(a||(a=!0),t.push(...s)):e!==w&&t.push(...Object.keys(r[w]).map(n=>[n,r[w][n]]))}),a?ea(t):null},tt),W,L,at,aa=(at=class{constructor(e){m(this,"name","SmartRouter");h(this,W,[]);h(this,L,[]);p(this,W,e.routers)}add(e,t,a){if(!i(this,L))throw new Error(mt);i(this,L).push([e,t,a])}match(e,t){if(!i(this,L))throw new Error("Fatal error");const a=i(this,W),r=i(this,L),s=a.length;let n=0,o;for(;n<s;n++){const l=a[n];try{for(let c=0,d=r.length;c<d;c++)l.add(...r[c]);o=l.match(e,t)}catch(c){if(c instanceof ht)continue;throw c}this.match=l.match.bind(l),p(this,W,[l]),p(this,L,void 0);break}if(n===s)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,o}get activeRouter(){if(i(this,L)||i(this,W).length!==1)throw new Error("No active router has been determined yet.");return i(this,W)[0]}},W=new WeakMap,L=new WeakMap,at),ve=Object.create(null),ra=e=>{for(const t in e)return!0;return!1},K,S,Z,pe,C,F,G,me,sa=(me=class{constructor(t,a,r){h(this,F);h(this,K);h(this,S);h(this,Z);h(this,pe,0);h(this,C,ve);if(p(this,S,r||Object.create(null)),p(this,K,[]),t&&a){const s=Object.create(null);s[t]={handler:a,possibleKeys:[],score:0},p(this,K,[s])}p(this,Z,[])}insert(t,a,r){p(this,pe,++We(this,pe)._);let s=this;const n=At(a),o=[];for(let l=0,c=n.length;l<c;l++){const d=n[l],u=n[l+1],f=Dt(d,u),g=Array.isArray(f)?f[0]:d;if(g in i(s,S)){s=i(s,S)[g],f&&o.push(f[1]);continue}i(s,S)[g]=new me,f&&(i(s,Z).push(f),o.push(f[1])),s=i(s,S)[g]}return i(s,K).push({[t]:{handler:r,possibleKeys:o.filter((l,c,d)=>d.indexOf(l)===c),score:i(this,pe)}}),s}search(t,a){var u;const r=[];p(this,C,ve);let n=[this];const o=st(a),l=[],c=o.length;let d=null;for(let f=0;f<c;f++){const g=o[f],v=f===c-1,b=[];for(let j=0,R=n.length;j<R;j++){const y=n[j],k=i(y,S)[g];k&&(p(k,C,i(y,C)),v?(i(k,S)["*"]&&x(this,F,G).call(this,r,i(k,S)["*"],t,i(y,C)),x(this,F,G).call(this,r,k,t,i(y,C))):b.push(k));for(let he=0,De=i(y,Z).length;he<De;he++){const qe=i(y,Z)[he],z=i(y,C)===ve?{}:{...i(y,C)};if(qe==="*"){const ae=i(y,S)["*"];ae&&(x(this,F,G).call(this,r,ae,t,i(y,C)),p(ae,C,z),b.push(ae));continue}const[jt,Je,ge]=qe;if(!g&&!(ge instanceof RegExp))continue;const D=i(y,S)[jt];if(ge instanceof RegExp){if(d===null){d=new Array(c);let re=a[0]==="/"?1:0;for(let xe=0;xe<c;xe++)d[xe]=re,re+=o[xe].length+1}const ae=a.substring(d[f]),$e=ge.exec(ae);if($e){if(z[Je]=$e[0],x(this,F,G).call(this,r,D,t,i(y,C),z),ra(i(D,S))){p(D,C,z);const re=((u=$e[0].match(/\//))==null?void 0:u.length)??0;(l[re]||(l[re]=[])).push(D)}continue}}(ge===!0||ge.test(g))&&(z[Je]=g,v?(x(this,F,G).call(this,r,D,t,z,i(y,C)),i(D,S)["*"]&&x(this,F,G).call(this,r,i(D,S)["*"],t,z,i(y,C))):(p(D,C,z),b.push(D)))}}const T=l.shift();n=T?b.concat(T):b}return r.length>1&&r.sort((f,g)=>f.score-g.score),[r.map(({handler:f,params:g})=>[f,g])]}},K=new WeakMap,S=new WeakMap,Z=new WeakMap,pe=new WeakMap,C=new WeakMap,F=new WeakSet,G=function(t,a,r,s,n){for(let o=0,l=i(a,K).length;o<l;o++){const c=i(a,K)[o],d=c[r]||c[w],u={};if(d!==void 0&&(d.params=Object.create(null),t.push(d),s!==ve||n&&n!==ve))for(let f=0,g=d.possibleKeys.length;f<g;f++){const v=d.possibleKeys[f],b=u[d.score];d.params[v]=n!=null&&n[v]&&!b?n[v]:s[v]??(n==null?void 0:n[v]),u[d.score]=!0}}},me),ee,rt,na=(rt=class{constructor(){m(this,"name","TrieRouter");h(this,ee);p(this,ee,new sa)}add(e,t,a){const r=ot(t);if(r){for(let s=0,n=r.length;s<n;s++)i(this,ee).insert(e,r[s],a);return}i(this,ee).insert(e,t,a)}match(e,t){return i(this,ee).search(e,t)}},ee=new WeakMap,rt),yt=class extends Wt{constructor(e={}){super(e),this.router=e.router??new aa({routers:[new ta,new na]})}},ia=/^\s*(?:text\/(?!event-stream(?:[;\s]|$))[^;\s]+|application\/(?:javascript|json|xml|xml-dtd|ecmascript|dart|postscript|rtf|tar|toml|vnd\.dart|vnd\.ms-fontobject|vnd\.ms-opentype|wasm|x-httpd-php|x-javascript|x-ns-proxy-autoconfig|x-sh|x-tar|x-virtualbox-hdd|x-virtualbox-ova|x-virtualbox-ovf|x-virtualbox-vbox|x-virtualbox-vdi|x-virtualbox-vhd|x-virtualbox-vmdk|x-www-form-urlencoded)|font\/(?:otf|ttf)|image\/(?:bmp|vnd\.adobe\.photoshop|vnd\.microsoft\.icon|vnd\.ms-dds|x-icon|x-ms-bmp)|message\/rfc822|model\/gltf-binary|x-shader\/x-fragment|x-shader\/x-vertex|[^;\s]+?\+(?:json|text|xml|yaml))(?:[;\s]|$)/i,Ye=(e,t=la)=>{const a=/\.([a-zA-Z0-9]+?)$/,r=e.match(a);if(!r)return;let s=t[r[1].toLowerCase()];return s&&s.startsWith("text")&&(s+="; charset=utf-8"),s},oa={aac:"audio/aac",avi:"video/x-msvideo",avif:"image/avif",av1:"video/av1",bin:"application/octet-stream",bmp:"image/bmp",css:"text/css",csv:"text/csv",eot:"application/vnd.ms-fontobject",epub:"application/epub+zip",gif:"image/gif",gz:"application/gzip",htm:"text/html",html:"text/html",ico:"image/x-icon",ics:"text/calendar",jpeg:"image/jpeg",jpg:"image/jpeg",js:"text/javascript",json:"application/json",jsonld:"application/ld+json",map:"application/json",mid:"audio/x-midi",midi:"audio/x-midi",mjs:"text/javascript",mp3:"audio/mpeg",mp4:"video/mp4",mpeg:"video/mpeg",oga:"audio/ogg",ogv:"video/ogg",ogx:"application/ogg",opus:"audio/opus",otf:"font/otf",pdf:"application/pdf",png:"image/png",rtf:"application/rtf",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",ts:"video/mp2t",ttf:"font/ttf",txt:"text/plain",wasm:"application/wasm",webm:"video/webm",weba:"audio/webm",webmanifest:"application/manifest+json",webp:"image/webp",woff:"font/woff",woff2:"font/woff2",xhtml:"application/xhtml+xml",xml:"application/xml",zip:"application/zip","3gp":"video/3gpp","3g2":"video/3gpp2",gltf:"model/gltf+json",glb:"model/gltf-binary"},la=oa,ca=(...e)=>{let t=e.filter(s=>s!=="").join("/");t=t.replace(new RegExp("(?<=\\/)\\/+","g"),"");const a=t.split("/"),r=[];for(const s of a)s===".."&&r.length>0&&r.at(-1)!==".."?r.pop():s!=="."&&r.push(s);return r.join("/")||"."},wt={br:".br",zstd:".zst",gzip:".gz"},da=Object.keys(wt),ua="index.html",fa=e=>{const t=e.root??"./",a=e.path,r=e.join??ca;return async(s,n)=>{var u,f,g,v;if(s.finalized)return n();let o;if(e.path)o=e.path;else try{if(o=nt(s.req.path),/(?:^|[\/\\])\.\.(?:$|[\/\\])/.test(o))throw new Error}catch{return await((u=e.onNotFound)==null?void 0:u.call(e,s.req.path,s)),n()}let l=r(t,!a&&e.rewriteRequestPath?e.rewriteRequestPath(o):o);e.isDir&&await e.isDir(l)&&(l=r(l,ua));const c=e.getContent;let d=await c(l,s);if(d instanceof Response)return s.newResponse(d.body,d);if(d){const b=e.mimes&&Ye(l,e.mimes)||Ye(l);if(s.header("Content-Type",b||"application/octet-stream"),e.precompressed&&(!b||ia.test(b))){const T=new Set((f=s.req.header("Accept-Encoding"))==null?void 0:f.split(",").map(j=>j.trim()));for(const j of da){if(!T.has(j))continue;const R=await c(l+wt[j],s);if(R){d=R,s.header("Content-Encoding",j),s.header("Vary","Accept-Encoding",{append:!0});break}}}return await((g=e.onFound)==null?void 0:g.call(e,l,s)),s.body(d)}await((v=e.onNotFound)==null?void 0:v.call(e,l,s)),await n()}},pa=async(e,t)=>{let a;t&&t.manifest?typeof t.manifest=="string"?a=JSON.parse(t.manifest):a=t.manifest:typeof __STATIC_CONTENT_MANIFEST=="string"?a=JSON.parse(__STATIC_CONTENT_MANIFEST):a=__STATIC_CONTENT_MANIFEST;let r;t&&t.namespace?r=t.namespace:r=__STATIC_CONTENT;const s=a[e];if(!s)return null;const n=await r.get(s,{type:"stream"});return n||null},ma=e=>async function(a,r){return fa({...e,getContent:async n=>pa(n,{manifest:e.manifest,namespace:e.namespace?e.namespace:a.env?a.env.__STATIC_CONTENT:void 0})})(a,r)},He=e=>ma(e);const _=new yt;_.use("/static/*",He({root:"./public"}));_.use("/manifest.json",He({path:"./public/manifest.json"}));_.use("/sw.js",He({path:"./public/sw.js"}));_.get("/",e=>e.html(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>S&S Serviços - Assistência Técnica</title>
    <meta name="description" content="App para gestão de assistência técnica em sistemas tintométricos">
    <meta name="theme-color" content="#1e40af">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <meta name="apple-mobile-web-app-title" content="S&S Serviços">
    
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"><\/script>
    
    <!-- Font Awesome -->
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    
    <!-- Custom Styles -->
    <style>
      :root {
        --primary-color: #1e40af;
        --primary-dark: #1e3a8a;
      }
      
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      
      .ios-install-prompt {
        display: none;
      }
      
      @supports (-webkit-touch-callout: none) {
        .ios-install-prompt {
          display: block;
          position: fixed;
          bottom: 80px;
          left: 50%;
          transform: translateX(-50%);
          background: #1e40af;
          color: white;
          padding: 12px 20px;
          border-radius: 25px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          z-index: 1000;
          font-size: 14px;
          max-width: 280px;
          text-align: center;
        }
      }
    </style>
</head>
<body class="bg-gray-100 min-h-screen">
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <!-- Header -->
        <header class="bg-white shadow-lg border-b-4 border-blue-600">
            <div class="max-w-4xl mx-auto px-4 py-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-tools text-white text-xl"></i>
                        </div>
                        <div>
                            <h1 class="text-2xl font-bold text-gray-800">S&S Serviços</h1>
                            <p class="text-sm text-gray-600">Assistência Técnica Tintométrica</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                            <i class="fas fa-circle text-green-500 mr-1"></i>
                            Online
                        </span>
                    </div>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <main class="max-w-4xl mx-auto px-4 py-6">
            <!-- Status Cards -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-600 text-sm">Chamados Hoje</p>
                            <p class="text-3xl font-bold text-blue-600">12</p>
                        </div>
                        <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <i class="fas fa-calendar-day text-blue-600 text-xl"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-600 text-sm">Concluídos</p>
                            <p class="text-3xl font-bold text-green-600">8</p>
                        </div>
                        <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <i class="fas fa-check-circle text-green-600 text-xl"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-600 text-sm">Pendentes</p>
                            <p class="text-3xl font-bold text-orange-600">4</p>
                        </div>
                        <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                            <i class="fas fa-clock text-orange-600 text-xl"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 class="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-bolt text-yellow-500 mr-2"></i>
                    Ações Rápidas
                </h2>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button onclick="window.location.href='/cadastro-cliente'" class="flex flex-col items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                        <i class="fas fa-user-plus text-blue-600 text-2xl mb-2"></i>
                        <span class="text-sm font-medium text-gray-700">Novo Cliente</span>
                    </button>
                    <button onclick="alert('Nova OS - Em desenvolvimento')" class="flex flex-col items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors cursor-pointer">
                        <i class="fas fa-wrench text-green-600 text-2xl mb-2"></i>
                        <span class="text-sm font-medium text-gray-700">Nova OS</span>
                    </button>
                    <button onclick="alert('Buscar OS - Em desenvolvimento')" class="flex flex-col items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors cursor-pointer">
                        <i class="fas fa-search text-purple-600 text-2xl mb-2"></i>
                        <span class="text-sm font-medium text-gray-700">Buscar OS</span>
                    </button>
                    <button onclick="alert('Relatórios - Em desenvolvimento')" class="flex flex-col items-center p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors cursor-pointer">
                        <i class="fas fa-chart-line text-red-600 text-2xl mb-2"></i>
                        <span class="text-sm font-medium text-gray-700">Relatórios</span>
                    </button>
                </div>
            </div>

            <!-- Recent Activities -->
            <div class="bg-white rounded-xl shadow-lg p-6">
                <h2 class="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-history text-indigo-500 mr-2"></i>
                    Atividades Recentes
                </h2>
                <div class="space-y-3">
                    <div class="flex items-center p-3 bg-gray-50 rounded-lg">
                        <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <i class="fas fa-user text-blue-600"></i>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-gray-800">João Silva</p>
                            <p class="text-sm text-gray-600">Cadastro realizado - Tintométrica ABC</p>
                            <p class="text-xs text-gray-500">Há 15 minutos</p>
                        </div>
                    </div>
                    <div class="flex items-center p-3 bg-gray-50 rounded-lg">
                        <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                            <i class="fas fa-check text-green-600"></i>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-gray-800">OS #1234</p>
                            <p class="text-sm text-gray-600">Manutenção concluída - Sistema XPTO</p>
                            <p class="text-xs text-gray-500">Há 1 hora</p>
                        </div>
                    </div>
                    <div class="flex items-center p-3 bg-gray-50 rounded-lg">
                        <div class="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                            <i class="fas fa-clock text-orange-600"></i>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-gray-800">Maria Santos</p>
                            <p class="text-sm text-gray-600">Aguardando peças - Calibração</p>
                            <p class="text-xs text-gray-500">Há 2 horas</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <!-- Bottom Navigation -->
        <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
            <div class="max-w-4xl mx-auto px-4 py-2">
                <div class="flex justify-around">
                    <button class="flex flex-col items-center p-2 text-blue-600">
                        <i class="fas fa-home text-xl mb-1"></i>
                        <span class="text-xs">Início</span>
                    </button>
                    <button onclick="alert('Clientes - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-users text-xl mb-1"></i>
                        <span class="text-xs">Clientes</span>
                    </button>
                    <button onclick="alert('OS - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-tasks text-xl mb-1"></i>
                        <span class="text-xs">OS</span>
                    </button>
                    <button onclick="alert('Config - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-cog text-xl mb-1"></i>
                        <span class="text-xs">Config</span>
                    </button>
                </div>
            </div>
        </nav>

        <!-- Espaço para o bottom nav não sobrepor conteúdo -->
        <div class="h-20"></div>
        
        <!-- iOS Install Prompt -->
        <div class="ios-install-prompt">
            <div style="display: flex; align-items: center; justify-content: space-between;">
                <span>Instalar este app no iPhone</span>
                <button onclick="this.parentElement.parentElement.style.display='none'" style="background: none; border: none; color: white; font-size: 18px; margin-left: 10px;">
                    ×
                </button>
            </div>
            <div style="font-size: 12px; margin-top: 8px; opacity: 0.9;">
                Toque em compartilhar → "Adicionar à Tela de Início"
            </div>
        </div>
    </div>

    <script>
        // Registrar Service Worker para PWA
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then((registration) => {
                        console.log('ServiceWorker registrado com sucesso:', registration);
                    })
                    .catch((error) => {
                        console.log('Falha ao registrar ServiceWorker:', error);
                    });
            });
        }

        // Detectar iOS e mostrar instruções de instalação
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
        
        // Funções para os botões
        function novoCliente() {
            alert('Módulo de cadastro de clientes será implementado na próxima fase!');
        }

        function novaOS() {
            alert('Módulo de ordens de serviço será implementado na próxima fase!');
        }

        // Atualizar status de conexão
        function updateStatus() {
            const statusElement = document.querySelector('.bg-green-100');
            if (statusElement) {
                if (navigator.onLine) {
                    statusElement.innerHTML = '<i class="fas fa-circle text-green-500 mr-1"></i>Online';
                } else {
                    statusElement.innerHTML = '<i class="fas fa-circle text-red-500 mr-1"></i>Offline';
                }
            }
        }

        // Atualizar status periodicamente
        updateStatus();
        setInterval(updateStatus, 30000);

        // Event listeners para online/offline
        window.addEventListener('online', updateStatus);
        window.addEventListener('offline', updateStatus);
    <\/script>
</body>
</html>
  `));_.get("/clientes",e=>e.html(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Clientes - S&S Serviços</title>
    <script src="https://cdn.tailwindcss.com"><\/script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-gray-100 min-h-screen">
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header class="bg-white shadow-lg border-b-4 border-blue-600">
            <div class="max-w-4xl mx-auto px-4 py-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-tools text-white text-xl"></i>
                        </div>
                        <div>
                            <h1 class="text-2xl font-bold text-gray-800">Clientes</h1>
                            <p class="text-sm text-gray-600">Gerenciamento de Clientes</p>
                        </div>
                    </div>
                    <a href="/cadastro-cliente" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        <i class="fas fa-plus mr-2"></i>
                        Novo Cliente
                    </a>
                </div>
            </div>
        </header>

        <main class="max-w-4xl mx-auto px-4 py-6">
            <div class="bg-white rounded-xl shadow-lg p-6">
                <div class="mb-4">
                    <div class="flex gap-3">
                        <input 
                            type="text" 
                            id="search-input"
                            placeholder="Buscar por CNPJ, razão social ou nome fantasia..." 
                            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button 
                            onclick="buscarClientes()" 
                            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <i class="fas fa-search mr-2"></i>
                            Buscar
                        </button>
                    </div>
                </div>
                
                <div id="loading" class="hidden text-center py-8">
                    <i class="fas fa-spinner fa-spin text-blue-600 text-2xl mb-4"></i>
                    <p class="text-gray-600">Carregando clientes...</p>
                </div>
                
                <div class="space-y-4" id="lista-clientes">
                    <div class="text-center py-8 text-gray-500">
                        <i class="fas fa-users text-4xl mb-4"></i>
                        <p>Carregando clientes...</p>
                    </div>
                </div>
                
                <!-- Paginação -->
                <div id="pagination" class="flex justify-center items-center gap-2 mt-6">
                    <!-- Paginação será inserida aqui -->
                </div>
            </div>
        </main>

        <!-- Bottom Navigation -->
        <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
            <div class="max-w-4xl mx-auto px-4 py-2">
                <div class="flex justify-around">
                    <a href="/" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-home text-xl mb-1"></i>
                        <span class="text-xs">Início</span>
                    </a>
                    <div class="flex flex-col items-center p-2 text-blue-600">
                        <i class="fas fa-users text-xl mb-1"></i>
                        <span class="text-xs">Clientes</span>
                    </div>
                    <button onclick="alert('OS - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-tasks text-xl mb-1"></i>
                        <span class="text-xs">OS</span>
                    </button>
                    <button onclick="alert('Config - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-cog text-xl mb-1"></i>
                        <span class="text-xs">Config</span>
                    </button>
                </div>
            </div>
        </nav>

        <div class="h-20"></div>
    </div>

    <!-- Modal de Confirmação de Exclusão -->
    <div id="delete-modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 max-w-sm mx-4">
            <h3 class="text-lg font-bold text-gray-800 mb-4">Confirmar Exclusão</h3>
            <p class="text-gray-600 mb-6">Tem certeza que deseja excluir este cliente?</p>
            <div class="flex gap-3">
                <button onclick="confirmarExclusao()" class="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                    Sim, excluir
                </button>
                <button onclick="fecharModal()" class="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors">
                    Cancelar
                </button>
            </div>
        </div>
    </div>
</body>
</html>

<script>
let clientes = [];
let clienteParaExcluir = null;
let paginaAtual = 1;
let totalPaginas = 1;

// Função para formatar CNPJ
function formatarCNPJ(cnpj) {
    return cnpj.replace(/(d{2})(d{3})(d{3})(d{4})(d{2})/, '$1.$2.$3/$4-$5');
}

// Função para formatar telefone
function formatarTelefone(telefone) {
    if (!telefone) return '';
    return telefone.replace(/(d{2})(d{4,5})(d{4})/, '($1) $2-$3');
}

// Função para formatar CEP
function formatarCEP(cep) {
    if (!cep) return '';
    return cep.replace(/(d{5})(d{3})/, '$1-$2');
}

// Função para buscar clientes
async function buscarClientes(pagina = 1, busca = '') {
    const loadingDiv = document.getElementById('loading');
    const listaClientes = document.getElementById('lista-clientes');
    const searchInput = document.getElementById('search-input');
    
    loadingDiv.classList.remove('hidden');
    listaClientes.innerHTML = '';
    
    try {
        const params = new URLSearchParams({
            page: pagina,
            limit: 10,
            search: busca || searchInput.value
        });
        
        const response = await fetch('/api/clientes/list?' + params.toString());
        const data = await response.json();
        
        clientes = data.clientes;
        paginaAtual = pagina;
        totalPaginas = data.totalPages;
        
        if (clientes.length === 0) {
            listaClientes.innerHTML = \`
                <div class="text-center py-8 text-gray-500">
                    <i class="fas fa-users text-4xl mb-4"></i>
                    <p>Nenhum cliente encontrado</p>
                    <a href="/cadastro-cliente" class="text-blue-600 hover:text-blue-800 mt-2 inline-block">
                        Cadastrar primeiro cliente
                    </a>
                </div>
            \`;
        } else {
            listaClientes.innerHTML = clientes.map(cliente => \`
                <div class="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors">
                    <div class="flex justify-between items-start mb-3">
                        <div>
                            <h3 class="font-bold text-gray-800">\${cliente.razao_social}</h3>
                            <p class="text-sm text-gray-600">CNPJ: \${formatarCNPJ(cliente.cnpj)}</p>
                            \${cliente.nome_fantasia ? \`<p class="text-sm text-gray-600">Nome Fantasia: \${cliente.nome_fantasia}</p>\` : ''}
                        </div>
                        <span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                            \${cliente.situacao_cadastral || 'Ativo'}
                        </span>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                        <div>
                            <p><i class="fas fa-envelope mr-1"></i> \${cliente.email || 'Não informado'}</p>
                            <p><i class="fas fa-phone mr-1"></i> \${formatarTelefone(cliente.telefone) || 'Não informado'}</p>
                        </div>
                        <div>
                            <p><i class="fas fa-map-marker-alt mr-1"></i> \${cliente.cidade || 'Não informado'}, \${cliente.uf || ''}</p>
                            <p><i class="fas fa-mail-bulk mr-1"></i> CEP: \${formatarCEP(cliente.cep) || 'Não informado'}</p>
                        </div>
                    </div>
                    
                    <div class="flex gap-2">
                        <button 
                            onclick="editarCliente(\${cliente.id})" 
                            class="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
                        >
                            <i class="fas fa-edit mr-1"></i>
                            Editar
                        </button>
                        <button 
                            onclick="confirmarExclusaoCliente(\${cliente.id}, '\${cliente.razao_social}')" 
                            class="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                        >
                            <i class="fas fa-trash mr-1"></i>
                            Excluir
                        </button>
                    </div>
                </div>
            \`).join('');
            
            atualizarPaginacao();
        }
        
    } catch (error) {
        console.error('Erro ao buscar clientes:', error);
        listaClientes.innerHTML = \`
            <div class="text-center py-8 text-red-600">
                <i class="fas fa-exclamation-triangle text-4xl mb-4"></i>
                <p>Erro ao carregar clientes</p>
                <button onclick="buscarClientes()" class="text-blue-600 hover:text-blue-800 mt-2">
                    Tentar novamente
                </button>
            </div>
        \`;
    } finally {
        loadingDiv.classList.add('hidden');
    }
}

// Função para atualizar paginação
function atualizarPaginacao() {
    const paginationDiv = document.getElementById('pagination');
    
    if (totalPaginas <= 1) {
        paginationDiv.innerHTML = '';
        return;
    }
    
    let html = '';
    
    // Botão anterior
    if (paginaAtual > 1) {
        html += \`<button onclick="mudarPagina(\${paginaAtual - 1})" class="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded">Anterior</button>\`;
    }
    
    // Páginas
    for (let i = 1; i <= totalPaginas; i++) {
        if (i === paginaAtual) {
            html += \`<span class="px-3 py-1 bg-blue-600 text-white rounded">\${i}</span>\`;
        } else {
            html += \`<button onclick="mudarPagina(\${i})" class="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded">\${i}</button>\`;
        }
    }
    
    // Botão próximo
    if (paginaAtual < totalPaginas) {
        html += \`<button onclick="mudarPagina(\${paginaAtual + 1})" class="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded">Próximo</button>\`;
    }
    
    paginationDiv.innerHTML = html;
}

// Função para mudar de página
function mudarPagina(novaPagina) {
    buscarClientes(novaPagina);
}

// Função para editar cliente
function editarCliente(id) {
    window.location.href = \`/editar-cliente/\${id}\`;
}

// Função para confirmar exclusão
function confirmarExclusaoCliente(id, nome) {
    clienteParaExcluir = { id, nome };
    document.getElementById('delete-modal').classList.remove('hidden');
}

// Função para confirmar exclusão
async function confirmarExclusao() {
    if (!clienteParaExcluir) return;
    
    try {
        const response = await fetch(\`/api/clientes/\${clienteParaExcluir.id}\`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Cliente excluído com sucesso!');
            buscarClientes(paginaAtual);
        } else {
            alert('Erro ao excluir cliente');
        }
    } catch (error) {
        console.error('Erro ao excluir cliente:', error);
        alert('Erro ao conectar com o servidor');
    } finally {
        fecharModal();
    }
}

// Função para fechar modal
function fecharModal() {
    document.getElementById('delete-modal').classList.add('hidden');
    clienteParaExcluir = null;
}

// Função para buscar com timeout
let searchTimeout;
function buscarClientesComDelay() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        buscarClientes(1);
    }, 500);
}

// Event listeners
document.getElementById('search-input').addEventListener('input', buscarClientesComDelay);

// Carregar clientes ao abrir a página
buscarClientes();
<\/script>
</html>
  `));_.get("/cadastro-cliente",e=>e.html(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro de Cliente - S&S Serviços</title>
    <script src="https://cdn.tailwindcss.com"><\/script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-gray-100 min-h-screen">
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header class="bg-white shadow-lg border-b-4 border-blue-600">
            <div class="max-w-4xl mx-auto px-4 py-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-tools text-white text-xl"></i>
                        </div>
                        <div>
                            <h1 class="text-2xl font-bold text-gray-800">Cadastro de Cliente</h1>
                            <p class="text-sm text-gray-600">Assistência Técnica Tintométrica</p>
                        </div>
                    </div>
                    <a href="/clientes" class="text-blue-600 hover:text-blue-800">
                        <i class="fas fa-arrow-left mr-2"></i>
                        Voltar
                    </a>
                </div>
            </div>
        </header>

        <main class="max-w-4xl mx-auto px-4 py-6">
            <form id="form-cliente" class="bg-white rounded-xl shadow-lg p-6">
                <!-- Busca CNPJ -->
                <div class="mb-8 p-6 bg-blue-50 rounded-lg">
                    <h2 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                        <i class="fas fa-search text-blue-600 mr-2"></i>
                        Buscar por CNPJ
                    </h2>
                    <div class="flex gap-3">
                        <input 
                            type="text" 
                            id="cnpj-input" 
                            placeholder="Digite o CNPJ (apenas números)" 
                            class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            maxlength="14"
                            pattern="[0-9]{14}"
                            required
                        />
                        <button 
                            type="button" 
                            onclick="buscarCNPJ()" 
                            class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                        >
                            <i class="fas fa-search mr-2"></i>
                            Pesquisar CNPJ
                        </button>
                    </div>
                    <div id="cnpj-loading" class="hidden mt-3 text-blue-600">
                        <i class="fas fa-spinner fa-spin mr-2"></i>
                        Buscando informações do CNPJ...
                    </div>
                    <div id="cnpj-error" class="hidden mt-3 text-red-600"></div>
                </div>

                <!-- Dados da Empresa -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">CNPJ *</label>
                        <input 
                            type="hidden" 
                            id="cnpj" 
                            name="cnpj" 
                            required
                        />
                        <input 
                            type="text" 
                            id="cnpj-display" 
                            readonly
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Razão Social *</label>
                        <input 
                            type="text" 
                            id="razao_social" 
                            name="razao_social" 
                            required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nome Fantasia</label>
                        <input 
                            type="text" 
                            id="nome_fantasia" 
                            name="nome_fantasia" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                        <input 
                            type="text" 
                            id="telefone" 
                            name="telefone" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Situação Cadastral</label>
                        <input 
                            type="text" 
                            id="situacao_cadastral" 
                            name="situacao_cadastral" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>

                <!-- Endereço -->
                <div class="mb-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                        <i class="fas fa-map-marker-alt text-blue-600 mr-2"></i>
                        Endereço
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">CEP</label>
                            <input 
                                type="text" 
                                id="cep" 
                                name="cep" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div class="md:col-span-2">
                            <label class="block text-sm font-medium text-gray-700 mb-2">Logradouro</label>
                            <input 
                                type="text" 
                                id="logradouro" 
                                name="logradouro" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Número</label>
                            <input 
                                type="text" 
                                id="numero" 
                                name="numero" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Complemento</label>
                            <input 
                                type="text" 
                                id="complemento" 
                                name="complemento" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Bairro</label>
                            <input 
                                type="text" 
                                id="bairro" 
                                name="bairro" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Cidade</label>
                            <input 
                                type="text" 
                                id="cidade" 
                                name="cidade" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">UF</label>
                            <input 
                                type="text" 
                                id="uf" 
                                name="uf" 
                                maxlength="2"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>

                <!-- Informações Adicionais -->
                <div class="mb-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                        <i class="fas fa-info-circle text-blue-600 mr-2"></i>
                        Informações Adicionais
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Data de Abertura</label>
                            <input 
                                type="text" 
                                id="data_abertura" 
                                name="data_abertura" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Natureza Jurídica</label>
                            <input 
                                type="text" 
                                id="natureza_juridica" 
                                name="natureza_juridica" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div class="md:col-span-2">
                            <label class="block text-sm font-medium text-gray-700 mb-2">Atividade Principal</label>
                            <input 
                                type="text" 
                                id="atividade_principal" 
                                name="atividade_principal" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Porte</label>
                            <input 
                                type="text" 
                                id="porte" 
                                name="porte" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Capital Social</label>
                            <input 
                                type="text" 
                                id="capital_social" 
                                name="capital_social" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>

                <!-- Botões -->
                <div class="flex gap-4">
                    <button 
                        type="submit" 
                        class="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                    >
                        <i class="fas fa-save mr-2"></i>
                        Salvar Cliente
                    </button>
                    <button 
                        type="button" 
                        onclick="limparFormulario()" 
                        class="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
                    >
                        <i class="fas fa-eraser mr-2"></i>
                        Limpar
                    </button>
                </div>
            </form>
        </main>

        <div class="h-20"></div>
    </div>

    <script>
        // Função para buscar CNPJ
        async function buscarCNPJ() {
            const cnpjInput = document.getElementById('cnpj-input');
            const cnpj = cnpjInput.value.replace(/D/g, '');
            
            if (cnpj.length !== 14) {
                alert('Por favor, digite um CNPJ válido com 14 números');
                return;
            }

            const loadingDiv = document.getElementById('cnpj-loading');
            const errorDiv = document.getElementById('cnpj-error');
            const searchButton = document.querySelector('button[onclick="buscarCNPJ()"]');
            
            // Mostrar loading e desabilitar botão
            loadingDiv.classList.remove('hidden');
            errorDiv.classList.add('hidden');
            searchButton.disabled = true;
            
            try {
                const response = await fetch(\`/api/cnpj/\${cnpj}\`);
                const data = await response.json();
                
                if (!response.ok) {
                    throw new Error(data.error || 'Erro ao buscar CNPJ');
                }
                
                // Preencher formulário com dados do CNPJ
                document.getElementById('cnpj').value = data.cnpj;
                document.getElementById('cnpj-display').value = data.cnpj;
                document.getElementById('razao_social').value = data.razao_social || '';
                document.getElementById('nome_fantasia').value = data.nome_fantasia || '';
                document.getElementById('email').value = data.email || '';
                document.getElementById('telefone').value = data.telefone || '';
                document.getElementById('situacao_cadastral').value = data.situacao_cadastral || '';
                document.getElementById('cep').value = data.cep || '';
                document.getElementById('logradouro').value = data.logradouro || '';
                document.getElementById('numero').value = data.numero || '';
                document.getElementById('complemento').value = data.complemento || '';
                document.getElementById('bairro').value = data.bairro || '';
                document.getElementById('cidade').value = data.cidade || '';
                document.getElementById('uf').value = data.uf || '';
                document.getElementById('data_abertura').value = data.data_abertura || '';
                document.getElementById('natureza_juridica').value = data.natureza_juridica || '';
                document.getElementById('atividade_principal').value = data.atividade_principal || '';
                document.getElementById('porte').value = data.porte || '';
                document.getElementById('capital_social').value = data.capital_social ? 'R$ ' + data.capital_social.toLocaleString('pt-BR') : '';
                
            } catch (error) {
                errorDiv.textContent = error.message;
                errorDiv.classList.remove('hidden');
            } finally {
                loadingDiv.classList.add('hidden');
                searchButton.disabled = false;
            }
        }

        // Função para salvar cliente
        document.getElementById('form-cliente').addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const cliente = Object.fromEntries(formData.entries());
            
            // Validar campos obrigatórios
            if (!cliente.cnpj) {
                alert('Por favor, busque um CNPJ válido antes de salvar');
                return;
            }
            
            if (!cliente.razao_social) {
                alert('Por favor, preencha a razão social');
                return;
            }
            
            // Converter capital social para número
            if (cliente.capital_social) {
                cliente.capital_social = parseFloat(cliente.capital_social.replace(/[^0-9,]/g, '').replace(',', '.'));
            }
            
            try {
                const response = await fetch('/api/clientes', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(cliente)
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    alert('Cliente cadastrado com sucesso!');
                    window.location.href = '/clientes';
                } else if (response.status === 409) {
                    alert('Cliente já cadastrado!');
                } else {
                    alert('Erro: ' + (result.error || 'Erro ao cadastrar cliente'));
                }
            } catch (error) {
                alert('Erro ao conectar com o servidor');
            }
        });

        // Função para limpar formulário
        function limparFormulario() {
            document.getElementById('form-cliente').reset();
            document.getElementById('cnpj-input').value = '';
            document.getElementById('cnpj-error').classList.add('hidden');
        }

        // Máscara para CNPJ
        document.getElementById('cnpj-input').addEventListener('input', function(e) {
            let value = e.target.value.replace(/D/g, '');
            if (value.length > 14) value = value.slice(0, 14);
            e.target.value = value;
        });
    <\/script>
</body>
</html>
  `));_.get("/api/cnpj/:cnpj",async e=>{var a;const t=e.req.param("cnpj").replace(/\D/g,"");if(t.length!==14)return e.json({error:"CNPJ inválido"},400);try{const r=await fetch(`https://receitaws.com.br/v1/cnpj/${t}`,{headers:{Accept:"application/json","User-Agent":"S&S Serviços/1.0"}});if(!r.ok)return e.json({error:"CNPJ não encontrado"},404);const s=await r.json();if(s.status==="ERROR")return e.json({error:s.message||"Erro ao consultar CNPJ"},400);const n={cnpj:s.cnpj,razao_social:s.nome||s.razao_social,nome_fantasia:s.fantasia||s.nome_fantasia,email:s.email,telefone:s.telefone,cep:s.cep,logradouro:s.logradouro,numero:s.numero,complemento:s.complemento,bairro:s.bairro,cidade:s.municipio||s.cidade,uf:s.uf,situacao_cadastral:s.situacao,data_abertura:s.abertura,natureza_juridica:s.natureza_juridica,atividade_principal:((a=s.atividade_principal)==null?void 0:a.text)||s.atividade_principal,porte:s.porte,capital_social:s.capital_social?parseFloat(s.capital_social):null};return e.json(n)}catch(r){return console.error("Erro ao consultar CNPJ:",r),e.json({error:"Erro ao consultar CNPJ"},500)}});_.get("/api/clientes",async e=>{const{results:t}=await e.env.DB.prepare("SELECT * FROM clientes ORDER BY created_at DESC").all();return e.json(t)});_.get("/api/clientes/list",async e=>{const t=parseInt(e.req.query("page")||"1"),a=parseInt(e.req.query("limit")||"10"),r=(t-1)*a,s=e.req.query("search")||"";let n="SELECT * FROM clientes",o="SELECT COUNT(*) as total FROM clientes",l=[];if(s){n+=" WHERE razao_social LIKE ? OR cnpj LIKE ? OR nome_fantasia LIKE ?",o+=" WHERE razao_social LIKE ? OR cnpj LIKE ? OR nome_fantasia LIKE ?";const u=`%${s}%`;l=[u,u,u]}n+=" ORDER BY created_at DESC LIMIT ? OFFSET ?",l.push(a,r);const[c,d]=await Promise.all([e.env.DB.prepare(n).bind(...l).all(),e.env.DB.prepare(o).bind(...l.slice(0,-2)).first()]);return e.json({clientes:c.results,total:d.total,page:t,totalPages:Math.ceil(d.total/a)})});_.get("/api/clientes/:id",async e=>{const t=e.req.param("id"),{results:a}=await e.env.DB.prepare("SELECT * FROM clientes WHERE id = ?").bind(t).all();return a.length===0?e.json({error:"Cliente não encontrado"},404):e.json(a[0])});_.post("/api/clientes",async e=>{try{const t=await e.req.json();if(console.log("Dados recebidos:",t),!t.cnpj||t.cnpj.replace(/\D/g,"").length!==14)return e.json({error:"CNPJ inválido"},400);if(await e.env.DB.prepare("SELECT id FROM clientes WHERE cnpj = ?").bind(t.cnpj).first())return e.json({error:"Cliente já cadastrado"},409);const r=await e.env.DB.prepare(`
      INSERT INTO clientes (
        cnpj, razao_social, nome_fantasia, email, telefone, cep, logradouro, 
        numero, complemento, bairro, cidade, uf, situacao_cadastral, 
        data_abertura, natureza_juridica, atividade_principal, porte, capital_social
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(t.cnpj,t.razao_social||t.nome_fantasia||"RAZÃO SOCIAL NÃO INFORMADA",t.nome_fantasia||null,t.email||null,t.telefone||null,t.cep||null,t.logradouro||null,t.numero||null,t.complemento||null,t.bairro||null,t.cidade||null,t.uf||null,t.situacao_cadastral||null,t.data_abertura||null,t.natureza_juridica||null,t.atividade_principal||null,t.porte||null,t.capital_social||null).run();return e.json({success:!0,id:r.meta.last_row_id,message:"Cliente cadastrado com sucesso"})}catch(t){return console.error("Erro detalhado ao criar cliente:",t),e.json({error:"Erro ao cadastrar cliente: "+t.message},500)}});_.put("/api/clientes/:id",async e=>{const t=e.req.param("id"),a=await e.req.json();try{return await e.env.DB.prepare(`
      UPDATE clientes SET
        razao_social = ?, nome_fantasia = ?, email = ?, telefone = ?, 
        cep = ?, logradouro = ?, numero = ?, complemento = ?, 
        bairro = ?, cidade = ?, uf = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(a.razao_social,a.nome_fantasia,a.email,a.telefone,a.cep,a.logradouro,a.numero,a.complemento,a.bairro,a.cidade,a.uf,t).run(),e.json({success:!0,message:"Cliente atualizado com sucesso"})}catch(r){return console.error("Erro ao atualizar cliente:",r),e.json({error:"Erro ao atualizar cliente"},500)}});_.delete("/api/clientes/:id",async e=>{const t=e.req.param("id");try{return await e.env.DB.prepare("DELETE FROM clientes WHERE id = ?").bind(t).run(),e.json({success:!0,message:"Cliente excluído com sucesso"})}catch(a){return console.error("Erro ao deletar cliente:",a),e.json({error:"Erro ao excluir cliente"},500)}});const Xe=new yt,ha=Object.assign({"/src/index.tsx":_});let Et=!1;for(const[,e]of Object.entries(ha))e&&(Xe.all("*",t=>{let a;try{a=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,a)}),Xe.notFound(t=>{let a;try{a=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,a)}),Et=!0);if(!Et)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");export{Xe as default};
