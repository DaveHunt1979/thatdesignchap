import React,{useState} from 'react';
import {printStyles,signLayout,artworkPDF,jobPDF} from './fireSignArtwork.js';

const sizes=[100,150,200];
const choices=[['left','Left'],['right','Right'],['up','Up'],['down','Down'],['none','No arrow']];
const surveys=[
 {id:'DEMO-001',slug:'maple-court',name:'Maple Court',description:'300 × 150 · left and right arrows',size:150,rows:[{text:'Flats 61',direction:'left'},{text:'Flats 62',direction:'right'},{text:'Flats 63',direction:'up'}]},
 {id:'DEMO-002',slug:'oak-court',name:'Oak Court',description:'300 × 200 · three rows',size:200,rows:[{text:'Flats 8–15',direction:'left'},{text:'Flats 21',direction:'none'},{text:'Flats 20',direction:'right'}]},
 {id:'DEMO-003',slug:'willow-house',name:'Willow House',description:'300 × 100 · no arrow',size:100,rows:[{text:'Flats 13–14',direction:'none'},{text:'Flats 25–28',direction:'right'},{text:'Flats 29–30',direction:'left'}]}
];
const surveyAsset=(sample,extension)=>'/media/demo-surveys/'+sample.slug+'.'+extension;
const artworkAsset=(sample,extension)=>'/media/demo-artwork/'+sample.slug+'.'+extension;
const rowsFor=(sample,height)=>sample.rows.slice(0,sizes.indexOf(height)+1).map(r=>({...r}));
const steps=['Survey','Review','Build','Output'];
function csvCell(value){const s=String(value);return '"'+(/^[=+\-@]/.test(s)?"'"+s:s).replace(/"/g,'""')+'"'}
function download(filename,contents,mime){const url=URL.createObjectURL(new Blob([contents],{type:mime}));const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2500)}
function SampleSign({rows,height,style}){
 return <svg className="sample-sign" role="img" aria-label="InDesign-style sample directional sign, not for production" viewBox={'0 0 300 '+height} xmlns="http://www.w3.org/2000/svg">
  {signLayout(rows,height,style).map((s,i)=>s.kind==='rect'?<rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} fill={s.fill}/>:s.kind==='poly'?<polygon key={i} points={s.points.map(pt=>pt.join(',')).join(' ')} fill={s.fill}/>:<text key={i} x={s.x} y={s.y} fill={s.fill} fontFamily="Helvetica Neue,Helvetica,Arial,sans-serif" fontSize={s.fs} fontWeight="700" textLength={s.w} lengthAdjust="spacingAndGlyphs">{s.text}</text>)}
 </svg>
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
 const [exportError,setExportError]=useState('');
 const authentic=size===survey.size&&style==='GR'&&JSON.stringify(rows)===JSON.stringify(rowsFor(survey,survey.size));
 const valid=rows.every(r=>r.text.trim());
 async function actualBytes(){
  const response=await fetch(artworkAsset(survey,'pdf'));
  if(!response.ok)throw new Error('Sample artwork could not be loaded');
  return new Uint8Array(await response.arrayBuffer());
 }
 function restoreArtwork(){setSize(survey.size);setRows(rowsFor(survey,survey.size));setStyle('GR');setReviewed(false);setGenerated(false)}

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
 const pdf=async()=>{
  setExportError('');
  try{
   let data=jobPDF(rows,size,quantity,style,survey,!authentic);
   if(authentic){
    const {PDFDocument}=await import('pdf-lib');
    const doc=await PDFDocument.load(new TextEncoder().encode(data));
    const [embedded]=await doc.embedPdf(await actualBytes());
    const h=465*size/300;
    doc.getPage(0).drawPage(embedded,{x:65,y:611-h,width:465,height:h});
    data=await doc.save();
   }
   download('FireSign_Demo_Job_'+survey.id+'.pdf',data,'application/pdf');
  }catch(e){setExportError('Could not create the sample PDF. Please try again.')}
 };
 const signPDF=async()=>{
  setExportError('');
  try{download('FireSign_Demo_Artwork_'+survey.id+'_300x'+size+'.pdf',authentic?await actualBytes():artworkPDF(rows,size,style),'application/pdf')}
  catch(e){setExportError('Could not load the sample artwork. Please try again.')}
 };
 const goTo=(n)=>{setStage(n)};
 return <section className="section demo-section"><div className="container">
  <div className="demo-alert"><strong>Browser simulation · fictional sample only</strong><p>Try three anonymised survey forms paired with isolated, genuine InDesign sign artwork. The browser uses pre-filled example data, not live OCR. It is not connected to InDesign, L4L or any live production system. All outputs are demo-only.</p></div>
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
     {stage===1&&<><div className="eyebrow">02 / REVIEW</div><h2>Check the sign data.</h2><p>Verify the example values loaded from the highlighted survey entry. The original sample shows the genuine InDesign output. Edits to wording, arrows, dimensions or style switch to an illustrative browser preview; quantity does not affect the artwork.</p>
      <div className="source-ref"><span>{survey.id} · {survey.name}</span><a href={surveyAsset(survey,'pdf')} target="_blank" rel="noopener noreferrer">Open sample scan ↗</a></div><div className="demo-form">
      {rows.map((row,i)=><div className="demo-fields" key={i}><div><label htmlFor={'line-'+i}>Line {i+1}</label><input id={'line-'+i} maxLength={24} value={row.text} onChange={e=>edit(i,'text',e.target.value)} /></div><div><label htmlFor={'arrow-'+i}>Arrow {i+1}</label><select id={'arrow-'+i} value={row.direction} onChange={e=>edit(i,'direction',e.target.value)}>{choices.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div></div>)}
      <div className="demo-fields"><div><label htmlFor="variant">Sample style</label><select id="variant" value={style} onChange={e=>choose(e.target.value)}>{Object.entries(printStyles).map(([v,l])=><option key={v} value={v}>{v} · {l.name}</option>)}</select></div><div><label htmlFor="quantity">Quantity</label><select id="quantity" value={quantity} onChange={e=>changeQuantity(e.target.value)}>{Array.from({length:10},(_,i)=><option key={i+1}>{i+1}</option>)}</select></div></div>
      {!authentic&&<p className="sample-altered" role="status">Edited example: this is a simulated layout, not the original exported artwork. <button type="button" className="demo-back" onClick={restoreArtwork}>Restore original artwork</button></p>}
      <label className="review-checkbox"><input type="checkbox" checked={reviewed} onChange={e=>setReviewed(e.target.checked)} /> I've checked the fictional sample wording and directions.</label>
      {!valid&&<p className="demo-error" role="status">Please enter text for each row.</p>}
     </div><div className="demo-actions"><button type="button" className="demo-back" onClick={()=>goTo(0)}>← Survey</button><button type="button" className="button" disabled={!reviewed||!valid} onClick={()=>{setGenerated(false);goTo(2)}}>Build sample proof →</button></div></>}
     {stage===2&&<><div className="eyebrow">03 / BUILD</div><h2>Generate a sample proof.</h2><p>FireSign Next uses master-based InDesign layouts in the real workflow. The unchanged sample displays the genuine InDesign-exported sign, with the original bold lettering and geometry preserved as vector outlines. Edited examples use the browser illustration.</p><div className="demo-stat-grid"><div><span>LAYOUT</span><strong>300 × {size} mm</strong></div><div><span>STYLE</span><strong>{style}</strong></div><div><span>QUANTITY</span><strong>{quantity}</strong></div></div>
     {generated?<div className="demo-success" role="status">✓ Sample proof generated. The demonstration is ready for outputs.</div>:<p className="note">Nothing will be sent to InDesign or to a print system.</p>}
     <div className="demo-actions"><button type="button" className="demo-back" onClick={()=>goTo(1)}>← Review</button>{generated?<button type="button" className="button" onClick={()=>goTo(3)}>View demo outputs →</button>:<button type="button" className="button" onClick={()=>setGenerated(true)}>Generate sample proof</button>}</div></>}
     {stage===3&&<><div className="eyebrow">04 / OUTPUT</div><h2>Ready for review.</h2><p>Download the full-size sample sign PDF, A4 job sheet and CSV data. Each is produced from the values you reviewed in this browser demo.</p><div className="demo-downloads"><button type="button" className="download-card" onClick={signPDF}><span className="download-type">PDF</span><span><strong>Demo sign artwork</strong><small>300 × {size} mm · {authentic?'original artwork':'illustrative layout'}</small></span><span aria-hidden="true">↓</span></button><button type="button" className="download-card" onClick={pdf}><span className="download-type">PDF</span><span><strong>Demo job sheet</strong><small>A4 artwork preview and sample job details</small></span><span aria-hidden="true">↓</span></button><button type="button" className="download-card" onClick={csv}><span className="download-type">CSV</span><span><strong>Demo sign data</strong><small>Rows, arrows, dimensions and quantity</small></span><span aria-hidden="true">↓</span></button></div>{exportError&&<p className="demo-error" role="alert">{exportError}</p>}<p className="note">These demonstration files are not suitable for production or safety signage.</p><div className="demo-actions"><button type="button" className="demo-back" onClick={()=>goTo(2)}>← Proof</button><button type="button" className="button" onClick={reset}>Try another layout ↺</button></div></>}
    </div>
    <aside className="demo-preview" aria-label="Sample artwork preview"><div className="demo-preview-top"><div><div className="eyebrow">FICTIONAL JOB / {survey.id}</div><h3>{survey.name}</h3><p>Ground floor · Sample directional sign</p></div><span className="demo-state">{stage===0?'SURVEY':stage===1?'REVIEW':generated?'PROOF':'READY'}</span></div>{stage===0?<div className="demo-scan-canvas"><a href={surveyAsset(survey,'pdf')} target="_blank" rel="noopener noreferrer" aria-label={'Open the anonymised '+survey.name+' sample PDF'}><img src={surveyAsset(survey,'jpg')} alt={'Anonymised scanned survey form for '+survey.name+', highlighting the fictional entry'}/></a><a className="source-pdf-link" href={surveyAsset(survey,'pdf')} target="_blank" rel="noopener noreferrer">View sample survey PDF ↗</a><span className="demo-dims">Scanned form layout · all site details are fictional</span></div>:<div className="demo-canvas">{authentic?<img className="sample-sign" src={artworkAsset(survey,'svg')} alt="Original InDesign sign artwork sample, vector outlines"/>:<SampleSign rows={rows} height={size} style={style}/>}<span className="demo-dims">300 × {size} mm · {style}</span><span className="demo-dims">{authentic?'GENUINE INDESIGN ARTWORK · DEMO ONLY':'EDITED BROWSER ILLUSTRATION · DEMO ONLY'}</span></div>}<div className="demo-preview-bottom"><span>Rows <strong>{rows.length}</strong></span><span>Quantity <strong>{quantity}</strong></span><span>{stage===0?'Source survey':'Live sample preview'}</span></div></aside>
   </div>
  </div>
  <div className="demo-after"><div><div className="eyebrow">THE REAL WORKFLOW</div><h3>Designed around real production.</h3><p>The browser demo uses genuine artwork samples for unedited examples. The installed InDesign extension is the actual artwork-building tool.</p></div><a className="button" href="/tools">About FireSign Next ↗</a></div>
 </div></section>
}
