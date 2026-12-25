import{r as _,j as t}from"./react-MxW3akht.js";import{r as b,i as X,s as z,c as q,u as H}from"./index-BnwSHP6K.js";import"./three-B00f8nFN.js";function W(o){const d={lastSketchId:null,sketches:new Map,parameters:new Map};async function j(e,a){o.getState().startNewSketch(e,a)}async function E(e,a){o.getState().startNewSketch(q(e*Math.PI/180,a))}async function S(){const e=o.getState().exitSketch();return e&&(d.lastSketchId=e),e}async function g(e){const a=o.getState(),n=d.sketches.get(e)||e;if(!a.sketches.find(r=>r.id===n))throw new Error(`Sketch not found: ${e}`);a.editSketch(n),d.lastSketchId=n}async function y(e,a,n,s,r){const c=o.getState();if(!c.activePlane)throw new Error("No active sketch");const i=crypto.randomUUID();return c.addSketchElement({type:"line",id:i,start:{x:e,y:a},end:{x:n,y:s},...r?{construction:!0}:{}}),i}async function I(e,a,n,s,r){const c=o.getState();if(!c.activePlane)throw new Error("No active sketch");const i=crypto.randomUUID();return c.addSketchElement({type:"rect",id:i,start:{x:e,y:a},end:{x:n,y:s},...r?{construction:!0}:{}}),i}async function k(e,a,n,s,r,c){const i=o.getState();if(!i.activePlane)throw new Error("No active sketch");const p=crypto.randomUUID();return i.addSketchElement({type:"arc",id:p,center:{x:e,y:a},radius:n,startAngle:s*Math.PI/180,endAngle:r*Math.PI/180,...c?{construction:!0}:{}}),p}async function C(e,a,n,s,r=0,c){const i=o.getState();if(!i.activePlane)throw new Error("No active sketch");await X();const p=c??i.sketchFontId;z(p);const u=crypto.randomUUID();return i.placeSketchText({id:u,text:e,origin:{x:a,y:n},height:s,angleDeg:r,fontId:p,tracking:.12}),o.getState().sketchElements.filter(v=>v.type==="line"&&v.textId===u).map(v=>v.id)}async function f(e,a,n,s=12,r=15){const c=o.getState();if(!c.activePlane)throw new Error("No active sketch");const i=b({x:e,y:a},n,s,r*Math.PI/180);return c.addSketchElements(i),i.map(p=>p.id)}async function h(e,a,n,s){const r=o.getState();if(!r.activePlane)throw new Error("No active sketch");const c=crypto.randomUUID();return r.addSketchElement({type:"circle",id:c,center:{x:e,y:a},radius:n,...s?{construction:!0}:{}}),c}async function w(e){const a=o.getState();if(!a.activePlane)throw new Error("No active sketch");const n=crypto.randomUUID();if(e.type==="length"){if(!e.elementId||e.value===void 0)throw new Error("length constraint requires elementId and value");a.addSketchConstraint({id:n,type:"length",elementId:e.elementId,value:e.value,...e.paramRef?{paramRef:e.paramRef}:{}})}else if(e.type==="horizontal"){if(!e.elementId)throw new Error("horizontal constraint requires elementId");a.addSketchConstraint({id:n,type:"horizontal",elementId:e.elementId})}else if(e.type==="vertical"){if(!e.elementId)throw new Error("vertical constraint requires elementId");a.addSketchConstraint({id:n,type:"vertical",elementId:e.elementId})}else if(e.type==="parallel"){if(!e.elementId1||!e.elementId2)throw new Error("parallel constraint requires elementId1 and elementId2");a.addSketchConstraint({id:n,type:"parallel",elementId1:e.elementId1,elementId2:e.elementId2})}else if(e.type==="perpendicular"){if(!e.elementId1||!e.elementId2)throw new Error("perpendicular constraint requires elementId1 and elementId2");a.addSketchConstraint({id:n,type:"perpendicular",elementId1:e.elementId1,elementId2:e.elementId2})}else if(e.type==="equal"){if(!e.elementId1||!e.elementId2)throw new Error("equal constraint requires elementId1 and elementId2");a.addSketchConstraint({id:n,type:"equal",elementId1:e.elementId1,elementId2:e.elementId2})}else if(e.type==="angle"){if(!e.elementId1||!e.elementId2||e.value===void 0)throw new Error("angle constraint requires elementId1, elementId2, and value");a.addSketchConstraint({id:n,type:"angle",elementId1:e.elementId1,elementId2:e.elementId2,value:e.value,...e.paramRef?{paramRef:e.paramRef}:{}})}return n}async function P(e,a){const n=o.getState().addParameter(e,a);return d.parameters.set(e,n),n}async function R(e,a,n){const s=o.getState(),r=d.parameters.get(e)||e,c=s.parameters.find(i=>i.id===r);if(!c)throw new Error(`Parameter not found: ${e}`);s.updateParameter(r,n??c.name,a??c.value)}async function L(e,a,n="add",s,r){let c;if(e==="last"){if(!d.lastSketchId)throw new Error("No last sketch");c=d.lastSketchId}else c=d.sketches.get(e)||e;const i=o.getState();if(!i.sketches.find(u=>u.id===c))throw new Error(`Sketch not found: ${e}`);return i.addExtrude(c,a,n,s,r)}async function m(e="last",a="z",n=360,s,r="add"){let c;if(e==="last"){if(!d.lastSketchId)throw new Error("No last sketch");c=d.lastSketchId}else c=d.sketches.get(e)||e;const i=o.getState();if(!i.sketches.find(u=>u.id===c))throw new Error(`Sketch not found: ${e}`);return i.addRevolve(c,a,n,s,void 0,r)}async function x(e="last",a,n,s="cut",r={}){let c;if(e==="last"){if(!d.lastSketchId)throw new Error("No last sketch");c=d.lastSketchId}else c=d.sketches.get(e)||e;const i=o.getState();if(!i.sketches.find(u=>u.id===c))throw new Error(`Sketch not found: ${e}`);return i.addWrap(c,a,n,s,r)}async function B(e,a,n=360,s="z",r="extrude"){return o.getState().addPattern(e,r,a,n,s)}async function M(e,a,n="add"){const s=d.sketches.get(e)||e,r=d.sketches.get(a)||a,c=o.getState(),i=c.sketches.find(u=>u.id===s),p=c.sketches.find(u=>u.id===r);if(!i)throw new Error(`Sketch not found: ${e}`);if(!p)throw new Error(`Sketch not found: ${a}`);return c.addLoft(s,r,n)}async function D(e,a,n="add"){const s=d.sketches.get(e)||e,r=d.sketches.get(a)||a,c=o.getState(),i=c.sketches.find(u=>u.id===s),p=c.sketches.find(u=>u.id===r);if(!i)throw new Error(`Sketch not found: ${e}`);if(!p)throw new Error(`Sketch not found: ${a}`);return c.addSweep(s,r,n)}function F(){return o.getState().sketches}function A(){return o.getState().parameters}function U(){return o.getState().extrudes}async function Y(e,a,n){const s=o.getState(),r=d.sketches.get(e)||e;if(!s.sketches.find(i=>i.id===r))throw new Error(`Sketch not found: ${e}`);s.setSketchAppearance(r,a,n??1)}async function $(e,a){const n=o.getState(),s=d.sketches.get(e)||e;if(!n.sketches.find(c=>c.id===s))throw new Error(`Sketch not found: ${e}`);n.setSketchName(s,a),d.sketches.set(a,s)}return{startSketch:j,startFaceSketch:E,exitSketch:S,editSketch:g,addLine:y,addRect:I,addCircle:h,addArc:k,addText:C,addPolygon:f,addWrap:x,addCircularPattern:B,addConstraint:w,addParameter:P,updateParameter:R,addExtrude:L,addRevolve:m,addLoft:M,addSweep:D,getSketches:F,getParameters:A,getExtrudes:U,setSketchColor:Y,setSketchName:$,context:d}}const T="_modalOverlay_moj5j_1",Z="_modal_moj5j_1",J="_header_moj5j_51",V="_closeBtn_moj5j_83",G="_content_moj5j_111",K="_editorSection_moj5j_127",Q="_editorHeader_moj5j_141",O="_exampleBtn_moj5j_171",ee="_editor_moj5j_127",te="_outputSection_moj5j_239",ae="_outputHeader_moj5j_261",ne="_output_moj5j_239",ce="_outputLine_moj5j_301",se="_errorLine_moj5j_311",re="_warnLine_moj5j_321",ie="_footer_moj5j_331",oe="_runBtn_moj5j_349",de="_closeFooterBtn_moj5j_391",le="_helpSection_moj5j_421",he="_apiDocs_moj5j_471",l={modalOverlay:T,modal:Z,header:J,closeBtn:V,content:G,editorSection:K,editorHeader:Q,exampleBtn:O,editor:ee,outputSection:te,outputHeader:ae,output:ne,outputLine:ce,errorLine:se,warnLine:re,footer:ie,runBtn:oe,closeFooterBtn:de,helpSection:le,apiDocs:he},N=`// Example: Create a simple box
// Start a new sketch on the XY plane
await api.startSketch('XY');

// Add a rectangle
await api.addRect(-1, -1, 1, 1);

// Exit the sketch and save it
await api.exitSketch();

// Extrude the sketch to create a 3D box
await api.addExtrude('last', 2);

// Done! You now have a box.
`,ue=`// Outer maze shell: 12-gon base, thin cylinder, wrap-cut maze channels
await api.startSketch('XY');
await api.addPolygon(0, 0, 2.53, 12);
await api.exitSketch();
await api.addExtrude('last', 0.8);

await api.startSketch('XY');
await api.addCircle(0, 0, 2.08);
await api.exitSketch();
await api.addExtrude('last', 8.1);

await api.startSketch('XY');
await api.addCircle(0, 0, 1.88);
await api.exitSketch();
await api.addExtrude('last', 8.1, 'cut');

// Unwrapped maze: X is arc length around the cylinder, Y is height
await api.startSketch('XY');
const radius = 2.08;
const circ = 2 * Math.PI * radius;
const cols = 10;
const rows = 8;
const slot = 0.18;
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const x = -circ / 2 + (col + 0.5) * (circ / cols);
    const y = 1.3 + row * 0.78;
    if ((row + col) % 3 !== 0) await api.addRect(x - slot, y, x + slot, y + 0.52);
    if ((row * 2 + col) % 4 !== 0) await api.addRect(x, y + 0.18, x + circ / cols * 0.55, y + 0.18 + slot);
  }
}
await api.exitSketch();
await api.addWrap('last', radius, 0.22, 'cut');
`,pe=`// 12-sided ornament sleeve with vertical engraved text
const sides = 12;
const vertexR = 2.55;
const apothem = vertexR * Math.cos(Math.PI / sides);

await api.startSketch('XY');
await api.addPolygon(0, 0, vertexR, sides);
await api.exitSketch();
await api.addExtrude('last', 8.4);

await api.startSketch('XY');
await api.addCircle(0, 0, 2.36);
await api.exitSketch();
await api.addExtrude('last', 8.4, 'cut');

const words = [
  { text: 'Merry', angle: 0 },
  { text: 'Christmas', angle: 60 },
  { text: 'and', angle: 120 },
  { text: 'Happy', angle: 180 },
  { text: 'New', angle: 240 },
  { text: 'Year', angle: 300 },
];
for (const word of words) {
  const rad = word.angle * Math.PI / 180;
  const nx = Math.cos(rad);
  const ny = Math.sin(rad);
  const height = 0.55;
  await api.startFaceSketch(word.angle, apothem);
  await api.addText(word.text, 0, 4.2, height, -90);
  await api.exitSketch();
  await api.addExtrude('last', 0.08, 'cut', [-nx, -ny, 0]);
}
`;function Se({onClose:o}){const[d,j]=_.useState(N),[E,S]=_.useState([]),[g,y]=_.useState(!1),[I,k]=_.useState(null),C=async()=>{y(!0),S([]),k(null);try{const h=W(H),w=[],P={log:(...m)=>w.push(m.map(x=>String(x)).join(" ")),error:(...m)=>w.push("ERROR: "+m.map(x=>String(x)).join(" ")),warn:(...m)=>w.push("WARN: "+m.map(x=>String(x)).join(" ")),info:(...m)=>w.push("INFO: "+m.map(x=>String(x)).join(" "))},R=`(async function() { ${d} })()`;await new Function("api","console",`return ${R}`)(h,P),S([...w,"Script executed successfully!"])}catch(h){const w=h instanceof Error?h.message:String(h);k(w),S([w])}finally{y(!1)}},f=h=>{j(h),S([]),k(null)};return t.jsx("div",{className:l.modalOverlay,onClick:o,children:t.jsxs("div",{className:l.modal,onClick:h=>h.stopPropagation(),children:[t.jsxs("div",{className:l.header,children:[t.jsx("h2",{children:"Script Editor"}),t.jsx("button",{className:l.closeBtn,onClick:o,children:"×"})]}),t.jsxs("div",{className:l.content,children:[t.jsxs("div",{className:l.editorSection,children:[t.jsxs("div",{className:l.editorHeader,children:[t.jsx("label",{children:"JavaScript Code"}),t.jsx("button",{className:l.exampleBtn,onClick:()=>f(N),children:"Box"}),t.jsx("button",{className:l.exampleBtn,onClick:()=>f(ue),children:"Maze shell"}),t.jsx("button",{className:l.exampleBtn,onClick:()=>f(pe),children:"Ornament"})]}),t.jsx("textarea",{className:l.editor,value:d,onChange:h=>j(h.target.value),placeholder:"Write your script here...",spellCheck:"false"})]}),t.jsxs("div",{className:l.outputSection,children:[t.jsx("div",{className:l.outputHeader,children:"Output"}),t.jsxs("div",{className:l.output,children:[I&&t.jsx("div",{className:l.errorLine,children:I}),E.map((h,w)=>t.jsx("div",{className:h.startsWith("ERROR:")?l.errorLine:h.startsWith("WARN:")?l.warnLine:l.outputLine,children:h},w))]})]})]}),t.jsxs("div",{className:l.footer,children:[t.jsx("button",{className:l.runBtn,onClick:C,disabled:g,children:g?"Running...":"Run Script"}),t.jsx("button",{className:l.closeFooterBtn,onClick:o,children:"Close"})]}),t.jsx("div",{className:l.helpSection,children:t.jsxs("details",{children:[t.jsx("summary",{children:"API Reference"}),t.jsxs("div",{className:l.apiDocs,children:[t.jsx("h4",{children:"Sketch Operations"}),t.jsx("code",{children:"await api.startSketch('XY' | 'XZ' | 'YZ')"}),t.jsx("code",{children:"await api.startFaceSketch(angleDeg, radius)"}),t.jsx("code",{children:"await api.addLine(x1, y1, x2, y2)"}),t.jsx("code",{children:"await api.addRect(x1, y1, x2, y2)"}),t.jsx("code",{children:"await api.addCircle(x, y, radius)"}),t.jsx("code",{children:"await api.addArc(cx, cy, r, startDeg, endDeg)"}),t.jsx("code",{children:"await api.addText(text, x, y, height, angleDeg?, fontId?)"}),t.jsx("code",{children:"await api.addPolygon(cx, cy, radius, sides?)"}),t.jsxs("code",{children:["await api.addWrap(sketchId, radius, depth, 'cut', ","{"," axis, origin, offset, angle ","}",")"]}),t.jsx("code",{children:"await api.addCircularPattern(extrudeId, count)"}),t.jsx("code",{children:"await api.exitSketch()"}),t.jsx("code",{children:"await api.editSketch(sketchName)"}),t.jsx("h4",{children:"Constraints"}),t.jsx("code",{children:"await api.addConstraint({ type: 'length', elementId, value })"}),t.jsx("code",{children:"await api.addConstraint({ type: 'horizontal', elementId })"}),t.jsx("code",{children:"await api.addConstraint({ type: 'vertical', elementId })"}),t.jsx("code",{children:"await api.addConstraint({ type: 'parallel', elementId1, elementId2 })"}),t.jsx("h4",{children:"3D Features"}),t.jsx("code",{children:"await api.addExtrude('last', depth)"}),t.jsx("code",{children:"await api.addRevolve('last', 'z', 360)"}),t.jsx("code",{children:"await api.addLoft(sketch1, sketch2)"}),t.jsx("code",{children:"await api.addSweep(profileSketch, pathSketch)"}),t.jsx("h4",{children:"Parameters"}),t.jsx("code",{children:"await api.addParameter(name, value)"}),t.jsx("code",{children:"await api.updateParameter(name, newValue)"}),t.jsx("h4",{children:"Utilities"}),t.jsx("code",{children:"api.getSketches()"}),t.jsx("code",{children:"api.getParameters()"}),t.jsx("code",{children:"await api.setSketchColor(sketchName, '#ff0000')"})]})]})})]})})}export{Se as ScriptEditor};
