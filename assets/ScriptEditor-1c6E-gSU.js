import{r as n,j as e}from"./react-MxW3akht.js";import{c as k,u as y}from"./index-Du2DkEP3.js";import"./three-B00f8nFN.js";const v="_modalOverlay_moj5j_1",C="_modal_moj5j_1",f="_header_moj5j_51",N="_closeBtn_moj5j_83",R="_content_moj5j_111",E="_editorSection_moj5j_127",B="_editorHeader_moj5j_141",P="_exampleBtn_moj5j_171",I="_editor_moj5j_127",L="_outputSection_moj5j_239",b="_outputHeader_moj5j_261",M="_output_moj5j_239",O="_outputLine_moj5j_301",Y="_errorLine_moj5j_311",D="_warnLine_moj5j_321",X="_footer_moj5j_331",F="_runBtn_moj5j_349",A="_closeFooterBtn_moj5j_391",H="_helpSection_moj5j_421",T="_apiDocs_moj5j_471",t={modalOverlay:v,modal:C,header:f,closeBtn:N,content:R,editorSection:E,editorHeader:B,exampleBtn:P,editor:I,outputSection:L,outputHeader:b,output:M,outputLine:O,errorLine:Y,warnLine:D,footer:X,runBtn:F,closeFooterBtn:A,helpSection:H,apiDocs:T},m=`// Example: Create a simple box
// Start a new sketch on the XY plane
await api.startSketch('XY');

// Add a rectangle
await api.addRect(-1, -1, 1, 1);

// Exit the sketch and save it
await api.exitSketch();

// Extrude the sketch to create a 3D box
await api.addExtrude('last', 2);

// Done! You now have a box.
`,W=`// Outer maze shell: 12-gon base, thin cylinder, wrap-cut maze channels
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
`,z=`// 12-sided ornament sleeve with vertical engraved text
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
`;function V({onClose:r}){const[p,h]=n.useState(m),[w,c]=n.useState([]),[x,u]=n.useState(!1),[j,d]=n.useState(null),S=async()=>{u(!0),c([]),d(null);try{const a=k(y),i=[],_={log:(...o)=>i.push(o.map(s=>String(s)).join(" ")),error:(...o)=>i.push("ERROR: "+o.map(s=>String(s)).join(" ")),warn:(...o)=>i.push("WARN: "+o.map(s=>String(s)).join(" ")),info:(...o)=>i.push("INFO: "+o.map(s=>String(s)).join(" "))},g=`(async function() { ${p} })()`;await new Function("api","console",`return ${g}`)(a,_),c([...i,"Script executed successfully!"])}catch(a){const i=a instanceof Error?a.message:String(a);d(i),c([i])}finally{u(!1)}},l=a=>{h(a),c([]),d(null)};return e.jsx("div",{className:t.modalOverlay,onClick:r,children:e.jsxs("div",{className:t.modal,onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:t.header,children:[e.jsx("h2",{children:"Script Editor"}),e.jsx("button",{className:t.closeBtn,onClick:r,"aria-label":"Close script editor",children:"×"})]}),e.jsxs("div",{className:t.content,children:[e.jsxs("div",{className:t.editorSection,children:[e.jsxs("div",{className:t.editorHeader,children:[e.jsx("label",{children:"JavaScript Code"}),e.jsx("button",{className:t.exampleBtn,onClick:()=>l(m),children:"Box"}),e.jsx("button",{className:t.exampleBtn,onClick:()=>l(W),children:"Maze shell"}),e.jsx("button",{className:t.exampleBtn,onClick:()=>l(z),children:"Ornament"})]}),e.jsx("textarea",{className:t.editor,value:p,onChange:a=>h(a.target.value),placeholder:"Write your script here...",spellCheck:"false","aria-label":"JavaScript Code","data-testid":"script-code"})]}),e.jsxs("div",{className:t.outputSection,children:[e.jsx("div",{className:t.outputHeader,children:"Output"}),e.jsxs("div",{className:t.output,"data-testid":"script-output","aria-live":"polite",children:[j&&e.jsx("div",{className:t.errorLine,children:j}),w.map((a,i)=>e.jsx("div",{className:a.startsWith("ERROR:")?t.errorLine:a.startsWith("WARN:")?t.warnLine:t.outputLine,children:a},i))]})]})]}),e.jsxs("div",{className:t.footer,children:[e.jsx("button",{className:t.runBtn,onClick:S,disabled:x,"data-testid":"run-script","aria-label":"Run Script",children:x?"Running...":"Run Script"}),e.jsx("button",{className:t.closeFooterBtn,onClick:r,children:"Close"})]}),e.jsx("div",{className:t.helpSection,children:e.jsxs("details",{children:[e.jsx("summary",{children:"API Reference"}),e.jsxs("div",{className:t.apiDocs,children:[e.jsx("h4",{children:"Sketch Operations"}),e.jsx("code",{children:"await api.startSketch('XY' | 'XZ' | 'YZ')"}),e.jsx("code",{children:"await api.startFaceSketch(angleDeg, radius)"}),e.jsx("code",{children:"await api.addLine(x1, y1, x2, y2)"}),e.jsx("code",{children:"await api.addRect(x1, y1, x2, y2)"}),e.jsx("code",{children:"await api.addCircle(x, y, radius)"}),e.jsx("code",{children:"await api.addArc(cx, cy, r, startDeg, endDeg)"}),e.jsx("code",{children:"await api.addText(text, x, y, height, angleDeg?, fontId?)"}),e.jsx("code",{children:"await api.addPolygon(cx, cy, radius, sides?)"}),e.jsxs("code",{children:["await api.addWrap(sketchId, radius, depth, 'cut', ","{"," axis, origin, offset, angle ","}",")"]}),e.jsx("code",{children:"await api.addCircularPattern(extrudeId, count)"}),e.jsx("code",{children:"await api.exitSketch()"}),e.jsx("code",{children:"await api.editSketch(sketchName)"}),e.jsx("h4",{children:"Constraints"}),e.jsx("code",{children:"await api.addConstraint({ type: 'length', elementId, value })"}),e.jsx("code",{children:"await api.addConstraint({ type: 'horizontal', elementId })"}),e.jsx("code",{children:"await api.addConstraint({ type: 'vertical', elementId })"}),e.jsx("code",{children:"await api.addConstraint({ type: 'parallel', elementId1, elementId2 })"}),e.jsx("h4",{children:"3D Features"}),e.jsx("code",{children:"await api.addExtrude('last', depth)"}),e.jsx("code",{children:"await api.addRevolve('last', 'z', 360)"}),e.jsx("code",{children:"await api.addLoft(sketch1, sketch2)"}),e.jsx("code",{children:"await api.addSweep(profileSketch, pathSketch)"}),e.jsx("code",{children:"await api.addShell('last', thickness)"}),e.jsx("h4",{children:"Parameters"}),e.jsx("code",{children:"await api.addParameter(name, value)"}),e.jsx("code",{children:"await api.updateParameter(name, newValue)"}),e.jsx("h4",{children:"Utilities"}),e.jsx("code",{children:"api.getSketches()"}),e.jsx("code",{children:"api.getParameters()"}),e.jsx("code",{children:"api.getModel()"}),e.jsx("code",{children:"api.getState()"}),e.jsx("code",{children:"await api.loadModel(json)"}),e.jsx("code",{children:"await api.newDocument()"}),e.jsx("code",{children:"await api.exportSTL()"}),e.jsx("code",{children:"await api.exportSTEP()"}),e.jsx("code",{children:"await api.setSketchColor(sketchName, '#ff0000')"}),e.jsx("code",{children:"window.glider"})]})]})})]})})}export{V as ScriptEditor};
