import React,{useState} from 'react';

const sizes=[100,150,200];
const choices=[['left','Left'],['right','Right'],['up','Up'],['down','Down'],['none','No arrow']];
const surveys=[
 {id:'DEMO-001',slug:'maple-court',name:'Maple Court',description:'Two rows · left and right arrows',size:150,rows:[{text:'Flats 1–2',direction:'left'},{text:'Flats 3–5',direction:'right'},{text:'Flats 6–8',direction:'up'}]},
 {id:'DEMO-002',slug:'oak-court',name:'Oak Court',description:'Two rows · right and left arrows',size:150,rows:[{text:'Flats 31–34',direction:'right'},{text:'Flats 35–37',direction:'left'},{text:'Flats 38–40',direction:'up'}]},
 {id:'DEMO-003',slug:'willow-house',name:'Willow House',description:'One row · no arrow',size:100,rows:[{text:'Flats 21–24',direction:'none'},{text:'Flats 25–28',direction:'right'},{text:'Flats 29–30',direction:'left'}]}
];
const surveyAsset=(sample,extension)=>'/media/demo-surveys/'+sample.slug+'.'+extension;
const rowsFor=(sample,height)=>sample.rows.slice(0,sizes.indexOf(height)+1).map(r=>({...r}));
const directions={right:0,down:90,left:180,up:270};
const steps=['Survey','Review','Build','Output'];
const printStyles={
 GR:{name:'Green background',paper:'#007846',ink:'#ffffff',border:'#ffffff',pdfPaper:'0 .47 .275',pdfInk:'1 1 1'},
 GK:{name:'Green keyline',paper:'#ffffff',ink:'#007846',border:'#007846',pdfPaper:'1 1 1',pdfInk:'0 .47 .275'},
 BK:{name:'Black keyline',paper:'#ffffff',ink:'#161616',border:'#161616',pdfPaper:'1 1 1',pdfInk:'.086 .086 .086'}
};
function safeText(value){return String(value).replace(/[\u2013\u2014]/g,'-').replace(/[^\x20-\x7E]/g,'?')}
function csvCell(value){const s=String(value);return '"'+(/^[=+\-@]/.test(s)?"'"+s:s).replace(/"/g,'""')+'"'}
function download(filename,contents,mime){const url=URL.createObjectURL(new Blob([contents],{type:mime}));const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2500)}
function Arrow({direction,x,y,color,scale=1}){
 if(direction==='none')return null;
 return <g transform={'translate('+x+' '+y+') rotate('+directions[direction]+') scale('+scale+')'} fill={color}>
  <path d="M-15,-6 H2 V-13 L17,0 2,13 V6 H-15Z"/>
 </g>
}
function SampleSign({rows,height,style}){
 const palette=printStyles[style];const rowH=(height-12)/rows.length;
 return <svg className="sample-sign" role="img" aria-label="Illustrative, sample-only directional sign proof" viewBox={'0 0 300 '+height} xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="300" height={height} rx="1" fill={palette.paper}/>
  <rect x="3" y="3" width="294" height={height-6} fill="none" stroke={palette.border} strokeWidth="2"/>
  {rows.map((row,i)=>{
   const y=6+(i+.5)*rowH;
   const hasArrow=row.direction!=='none';
   const arrowLeft=row.direction==='left'||row.direction==='up';
   return <g key={i}><Arrow direction={row.direction} x={arrowLeft?31:269} y={y} color={palette.ink} scale={Math.min(1,rowH/37)} />
     <text x={hasArrow?(arrowLeft?57:15):150} y={y} fill={palette.ink} fontFamily="Helvetica,Arial,sans-serif" fontWeight="700" fontSize={Math.min(26,rowH*.55)} dominantBaseline="central" textAnchor={hasArrow?'start':'middle'} {...(row.text.length>15?{textLength:hasArrow?220:270,lengthAdjust:'spacingAndGlyphs'}:{})}>{row.text.trim()||'Sample text'}</text>
   </g>
  })}
  <g transform={'translate(150 '+height/2+') rotate(-20)'}>
   <rect x="-140" y="-11" width="280" height="22" fill="#141716" opacity=".76" rx="2"/>
   <text x="0" y="0" dominantBaseline="central" textAnchor="middle" fill="#B7EC37" fontSize="10" fontWeight="700" fontFamily="Arial,sans-serif" letterSpacing="1">DEMO ONLY • NOT FOR PRODUCTION</text>
  </g>
 </svg>
}
function pdfString(rows,height,quantity,style,survey){
 // Simple one-page, vector demo job sheet. All inputs are sanitized ASCII before encoding.
 const esc=x=>safeText(x).replace(/([\\()])/g,'\\$1');
 const c=[];
 const t=(x,y,size,text,bold=false,color='.08 .09 .086')=>c.push('BT /'+(bold?'F2':'F1')+' '+size+' Tf '+color+' rg 1 0 0 1 '+x+' '+y+' Tm ('+esc(text)+') Tj ET');
 const rect=(x,y,w,h,col)=>c.push(col+' rg '+x+' '+y+' '+w+' '+h+' re f');
 const stroke=(x,y,w,h,col)=>c.push(col+' RG 1.8 w '+x+' '+y+' '+w+' '+h+' re S');
 const count=rows.length,p=printStyles[style];
 rect(0,746,595,96,'.08 .09 .086');t(37,798,18,'THAT DESIGN CHAP.',true,'.72 .92 .22');t(37,769,13,'FIRESIGN NEXT / BROWSER DEMONSTRATION',true,'1 1 1');
 t(37,710,27,'Sample job sheet',true);t(37,684,11,survey.name+' (fictional)  |  Ground floor  |  '+survey.id);
 t(37,658,11,'Size: 300 x '+height+' mm   /   Quantity: '+quantity+'   /   Style: '+style,true);
 const w=465,h=w*height/300,x=65,y=611-h;
 rect(x,y,w,h,p.pdfPaper);stroke(x+3,y+3,w-6,h-6,p.pdfInk);
 const rh=(h-12)/count;
 for(let i=0;i<count;i++){
  const row=rows[i],yy=y+h-6-(i+.5)*rh,has=row.direction!=='none';
  let ax=row.direction==='left'||row.direction==='up'?x+40:x+w-40;
  let tx=has&&(row.direction==='left'||row.direction==='up')?x+76:x+20;
  const text=esc(row.text.trim()||'Sample text'),fs=Math.min(36,rh*.48,Math.max(12,340/(text.length*.55)));
  t(tx,yy-fs*.30,fs,row.text.trim()||'Sample text',true,p.pdfInk);
  if(has){
   const ang=-(directions[row.direction]||0)*Math.PI/180;
   const pts=[[-14,-5],[2,-5],[2,-12],[16,0],[2,12],[2,5],[-14,5]].map(([xx,yyy])=>[ax+xx*Math.cos(ang)-yyy*Math.sin(ang),yy+xx*Math.sin(ang)+yyy*Math.cos(ang)]);
   c.push(p.pdfInk+' rg '+pts[0].map(n=>n.toFixed(2)).join(' ')+' m '+pts.slice(1).map(pt=>pt.map(n=>n.toFixed(2)).join(' ')+' l').join(' ')+' h f');
  }
 }
 c.push('q .9613 .2756 -.2756 .9613 '+(x+w/2)+' '+(y+h/2)+' cm q /GS1 gs');rect(-w/2+10,-10,w-20,20,'.08 .09 .086');c.push('Q');t(-w/2+32,-4,13,'DEMO ONLY / NOT FOR PRODUCTION',true,'.72 .92 .22');c.push('Q');
 t(37,y-35,13,'Reviewed sample sign data',true);
 rows.forEach((row,i)=>t(37,y-58-i*19,10,(i+1)+'. '+row.text+'   |   Arrow: '+row.direction));
 t(37,56,11,'Fictional example. Not a print-ready or safety-approved sign.',true);t(37,39,10,'Illustrative browser demo only; no live InDesign or production system is connected.');
 const stream=c.join('\n')+'\n';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> /ExtGState << /GS1 << /Type /ExtGState /ca .65 /CA .65 >> >> >> /Contents 6 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream'];
 let out='%PDF-1.4\n',offsets=[0];objects.forEach((obj,i)=>{offsets.push(out.length);out+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'});const xref=out.length;
 out+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
 return out
}

export default function FireSignDemo(){
 const [stage,setStage]=useState(0);
 const [surveyIndex,setSurveyIndex]=useState(0);
 const survey=surveys[surveyIndex];
 const [size,setSize]=useState(surveys[0].size);
 const [rows,setRows]=useState(rowsFor(surveys[0],surveys[0].size));
 const [quantity,setQuantity]=useState(2);
 const [style,setStyle]=useState('GR');
 const [reviewed,setReviewed]=useState(false);
 const [generated,setGenerated]=useState(false);
 const valid=rows.every(r=>r.text.trim());
 function selectSize(h){setSize(h);setRows(rowsFor(survey,h));setReviewed(false);setGenerated(false)}
 function selectSurvey(i){const next=surveys[i];setSurveyIndex(i);setSize(next.size);setRows(rowsFor(next,next.size));setQuantity(2);setStyle('GR');setReviewed(false);setGenerated(false)}
 function edit(i,key,value){setRows(prev=>prev.map((row,j)=>i===j?{...row,[key]:value}:row));setReviewed(false);setGenerated(false)}
 function choose(value){setStyle(value);setReviewed(false);setGenerated(false)}
 function changeQuantity(value){setQuantity(Number(value));setReviewed(false);setGenerated(false)}
 function reset(){setStage(0);selectSurvey(0)}
 const csv=()=>download('FireSign_Demo_Job_'+survey.id+'.csv',[
  ['job_ref','building','floor','size_mm','style','quantity','row','text','direction','status'].map(csvCell).join(','),
  ...rows.map((r,i)=>[survey.id,survey.name+' (fictional)','Ground','300x'+size,style,quantity,i+1,r.text,r.direction,'DEMO ONLY - NOT FOR PRODUCTION'].map(csvCell).join(','))
 ].join('\r\n'),'text/csv;charset=utf-8');
 const pdf=()=>download('FireSign_Demo_Job_'+survey.id+'.pdf',pdfString(rows,size,quantity,style,survey),'application/pdf');
 const goTo=(n)=>{setStage(n)};
 return <section className="section demo-section"><div className="container">
  <div className="demo-alert"><strong>Browser simulation · fictional sample only</strong><p>Try the workflow with three real scanned survey-form layouts, adapted with fictional entries. The browser uses pre-filled example data, not live OCR. It is not connected to InDesign, L4L or any live production system. All outputs are demo-only.</p></div>
  <div className="demo-app">
   <div className="demo-app-header"><div className="demo-app-brand"><span className="demo-id">Id</span><div><strong>FireSign Next</strong><span>GUIDED BROWSER DEMO</span></div></div><button type="button" className="demo-reset" onClick={reset}>Reset demo ↺</button></div>
   <nav className="demo-steps" aria-label="Demo progress">{steps.map((label,i)=><button type="button" key={label} className={i===stage?'current':i<stage?'done':''} aria-current={i===stage?'step':undefined} disabled={i>stage} onClick={()=>goTo(i)}><span>{String(i+1).padStart(2,'0')}</span>{label}</button>)}</nav>
   <div className="demo-body">
    <div className="demo-panel">
      {stage===0&&<><div className="eyebrow">01 / SAMPLE SURVEY</div><h2>Read a sample survey.</h2><p>Pick one of the three adapted survey sheets. Green highlighting shows the fictional sign entry used in this demo.</p>
      <fieldset className="demo-form"><legend>Choose a scanned sample</legend>{surveys.map((item,i)=><label className={'size-option survey-option '+(surveyIndex===i?'selected':'')} key={item.id}><input type="radio" name="survey" value={item.id} checked={surveyIndex===i} onChange={()=>selectSurvey(i)}/><img src={surveyAsset(item,'jpg')} alt=""/><div><strong>{item.name}</strong><span>{item.description}</span></div></label>)}</fieldset>
      <fieldset className="demo-form demo-layout-select"><legend>Demo layout</legend><div className="demo-size-row">{sizes.map((h,i)=><label className={'size-option '+(size===h?'selected':'')} key={h}><input type="radio" name="size" value={h} checked={h===size} onChange={()=>selectSize(h)}/><div><strong>300 × {h} mm</strong><span>{i+1} {i===0?'row':'rows'}</span></div></label>)}</div></fieldset>
      {size!==survey.size&&<p className="sample-altered" role="status">Layout changed: additional rows use fictional example data, not the highlighted source entry.</p>}
      <p className="sample-read-note">The real extension reads scanned sheets and reviews the result. This guided demo loads the corresponding example values.</p>
      <div className="demo-actions"><button type="button" className="button" onClick={()=>goTo(1)}>Read sample &amp; review <span aria-hidden="true">→</span></button></div></>}
     {stage===1&&<><div className="eyebrow">02 / REVIEW</div><h2>Check the sign data.</h2><p>Check the example values loaded from the highlighted survey entry. Adjust wording, directional arrows and quantity, then confirm the review.</p>
      <div className="source-ref"><span>{survey.id} · {survey.name}</span><a href={surveyAsset(survey,'pdf')} target="_blank" rel="noopener noreferrer">Open sample scan ↗</a></div><div className="demo-form">
      {rows.map((row,i)=><div className="demo-fields" key={i}><div><label htmlFor={'line-'+i}>Line {i+1}</label><input id={'line-'+i} maxLength={24} value={row.text} onChange={e=>edit(i,'text',e.target.value)} /></div><div><label htmlFor={'arrow-'+i}>Arrow {i+1}</label><select id={'arrow-'+i} value={row.direction} onChange={e=>edit(i,'direction',e.target.value)}>{choices.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div></div>)}
      <div className="demo-fields"><div><label htmlFor="variant">Sample style</label><select id="variant" value={style} onChange={e=>choose(e.target.value)}>{Object.entries(printStyles).map(([v,l])=><option key={v} value={v}>{v} · {l.name}</option>)}</select></div><div><label htmlFor="quantity">Quantity</label><select id="quantity" value={quantity} onChange={e=>changeQuantity(e.target.value)}>{Array.from({length:10},(_,i)=><option key={i+1}>{i+1}</option>)}</select></div></div>
      <label className="review-checkbox"><input type="checkbox" checked={reviewed} onChange={e=>setReviewed(e.target.checked)} /> I've checked the fictional sample wording and directions.</label>
      {!valid&&<p className="demo-error" role="status">Please enter text for each row.</p>}
     </div><div className="demo-actions"><button type="button" className="demo-back" onClick={()=>goTo(0)}>← Survey</button><button type="button" className="button" disabled={!reviewed||!valid} onClick={()=>{setGenerated(false);goTo(2)}}>Build sample proof →</button></div></>}
     {stage===2&&<><div className="eyebrow">03 / BUILD</div><h2>Generate a sample proof.</h2><p>FireSign Next uses master-based InDesign layouts in the real workflow. Here, a browser illustration shows how your reviewed data fits a sample format.</p><div className="demo-stat-grid"><div><span>LAYOUT</span><strong>300 × {size} mm</strong></div><div><span>STYLE</span><strong>{style}</strong></div><div><span>QUANTITY</span><strong>{quantity}</strong></div></div>
     {generated?<div className="demo-success" role="status">✓ Sample proof generated. The demonstration is ready for outputs.</div>:<p className="note">Nothing will be sent to InDesign or to a print system.</p>}
     <div className="demo-actions"><button type="button" className="demo-back" onClick={()=>goTo(1)}>← Review</button>{generated?<button type="button" className="button" onClick={()=>goTo(3)}>View demo outputs →</button>:<button type="button" className="button" onClick={()=>setGenerated(true)}>Generate sample proof</button>}</div></>}
     {stage===3&&<><div className="eyebrow">04 / OUTPUT</div><h2>Ready for review.</h2><p>Download the sample job sheet and CSV data. Each is produced from the values you reviewed in this browser demo.</p><div className="demo-downloads"><button type="button" className="download-card" onClick={pdf}><span className="download-type">PDF</span><span><strong>Demo job sheet</strong><small>A4 proof and sample job details</small></span><span aria-hidden="true">↓</span></button><button type="button" className="download-card" onClick={csv}><span className="download-type">CSV</span><span><strong>Demo sign data</strong><small>Rows, arrows, dimensions and quantity</small></span><span aria-hidden="true">↓</span></button></div><p className="note">These demonstration files are not suitable for production or safety signage.</p><div className="demo-actions"><button type="button" className="demo-back" onClick={()=>goTo(2)}>← Proof</button><button type="button" className="button" onClick={reset}>Try another layout ↺</button></div></>}
    </div>
    <aside className="demo-preview" aria-label="Sample artwork preview"><div className="demo-preview-top"><div><div className="eyebrow">FICTIONAL JOB / {survey.id}</div><h3>{survey.name}</h3><p>Ground floor · Sample directional sign</p></div><span className="demo-state">{stage===0?'SURVEY':stage===1?'REVIEW':generated?'PROOF':'READY'}</span></div>{stage===0?<div className="demo-scan-canvas"><a href={surveyAsset(survey,'pdf')} target="_blank" rel="noopener noreferrer" aria-label={'Open the anonymised '+survey.name+' sample PDF'}><img src={surveyAsset(survey,'jpg')} alt={'Anonymised scanned survey form for '+survey.name+', highlighting the fictional entry'}/></a><a className="source-pdf-link" href={surveyAsset(survey,'pdf')} target="_blank" rel="noopener noreferrer">View sample survey PDF ↗</a><span className="demo-dims">Scanned form layout · all site details are fictional</span></div>:<div className="demo-canvas"><SampleSign rows={rows} height={size} style={style}/><span className="demo-dims">300 × {size} mm · {style}</span></div>}<div className="demo-preview-bottom"><span>Rows <strong>{rows.length}</strong></span><span>Quantity <strong>{quantity}</strong></span><span>{stage===0?'Source survey':'Live sample preview'}</span></div></aside>
   </div>
  </div>
  <div className="demo-after"><div><div className="eyebrow">THE REAL WORKFLOW</div><h3>Designed around real production.</h3><p>The browser demo is a simplified illustration. The installed InDesign extension is the actual artwork-building tool.</p></div><a className="button" href="/tools">About FireSign Next ↗</a></div>
 </div></section>
}
