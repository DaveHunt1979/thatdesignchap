// Fictional browser-only artwork; reference: Dave's InDesign-exported GR/BK sign sheets.
// All geometry is in millimetres. The SVG and both PDFs use the same primitives.
export const printStyles={
 GR:{name:'Green background',paper:'#ffffff',ink:'#ffffff',panel:'#0d7b4b'},
 GK:{name:'Green keyline',paper:'#ffffff',ink:'#0d7b4b',panel:'#ffffff'},
 BK:{name:'Black keyline',paper:'#ffffff',ink:'#080808',panel:'#ffffff'}
};
const dirs={right:0,down:90,left:180,up:270};
// Helvetica Bold standard metrics; browser text is constrained to these same advances.
const widths={...Object.fromEntries('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((k,i)=>[k,[722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611][i]])),...Object.fromEntries('abcdefghijklmnopqrstuvwxyz'.split('').map((k,i)=>[k,[556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500][i]])),' ':278,'-':333,'–':556,'.':278,',':278,'/':278,'&':722,':':333,'(':333,')':333,'?':611};
export const safeText=(value)=>String(value).replace(/[\u2013\u2014]/g,'-').replace(/[^\x20-\x7E]/g,'?');
const signText=value=>safeText(value).trim().replace(/^flats\s*/i,'').trim().replace(/(\d)\s*-\s*(?=\d)/g,'$1–')||'—';
const advance=s=>[...s].reduce((sum,c)=>sum+(widths[c]??556),0)/1000;
export function signLayout(rows,height,style){
 const p=printStyles[style],shapes=[];
 const box=(x,y,w,h,fill)=>shapes.push({kind:'rect',x,y,w,h,fill});
 const label=(value,center,y,fs,maxWidth,fill=p.ink,anchor='middle')=>{
  const natural=advance(value)*fs,w=Math.min(natural,maxWidth);
  const x=anchor==='start'?center:anchor==='end'?center-w:center-w/2;
  shapes.push({kind:'text',text:value,x,y,fs,w,scale:w/natural,fill});
 };
 box(0,0,300,height,p.paper);
 // Actual artwork has a 6 mm white reveal surrounding a square-cornered panel.
 if(style==='GR')box(6,6,288,height-12,p.panel);
 else {box(6,6,288,height-12,p.ink);box(9,9,282,height-18,p.paper);}
 const one=rows.length===1;
 const side=r=>r.direction==='left'?'left':r.direction==='none'?'none':'right';
 const singleSide=one?side(rows[0]):'none';
 label('Flats',singleSide==='left'?183:singleSide==='right'?117:150,42,42,140);
 rows.forEach((r,i)=>{
  const s=side(r),centerY=one?50:70+47*i,base=one?88:89+47*i;
  const value=signText(r.text);
  const textSize=54;
  if(s==='none')label(value,150,base,textSize,272);
  else if(one)label(value,s==='left'?183:117,base,textSize,206);
  else label(value,s==='left'?83:217,base,textSize,199,p.ink,s==='left'?'start':'end');
  if(s!=='none'){
   const x=s==='left'?40:260,y=centerY;
   // Broad, square-ended safety-style arrow, as shown in the reference PDFs.
   const pts=[[-28,-6], [4,-6],[-10,-19],[7,-19],[28,0],[7,19],[-10,19],[4,6],[-28,6]];
   const a=(dirs[r.direction]??0)*Math.PI/180;
   const factor=!one&&(r.direction==='up'||r.direction==='down')?.8:1;
   shapes.push({kind:'poly',fill:p.ink,points:pts.map(([xx,yy])=>[x+factor*(xx*Math.cos(a)-yy*Math.sin(a)),y+factor*(xx*Math.sin(a)+yy*Math.cos(a))])});
  }
 });
 // Demo labelling lives in the paper margin rather than hiding the design.
 label('DEMO ONLY / NOT FOR PRODUCTION',150,height-1.4,2.8,180,'#555555');
 return shapes;
}
const rgb=hex=>[1,3,5].map(i=>(parseInt(hex.slice(i,i+2),16)/255).toFixed(5)).join(' ');
const f=v=>Number(v.toFixed(4));
const esc=s=>String(s).replace(/[\\()]/g,'\\$&').replace(/–/g,'\\226').replace(/—/g,'\\227').replace(/[^\x20-\x7E]/g,'?');
const txt=(x,y,size,value,bold=false,color='#141716',scale=1,down=false)=>'BT /'+(bold?'F2':'F1')+' '+f(size)+' Tf '+rgb(color)+' rg '+f(scale)+' 0 0 '+(down?-1:1)+' '+f(x)+' '+f(y)+' Tm ('+esc(value)+') Tj ET';
function artworkCommands(rows,height,style,x,y,scale){
 const c=['q '+f(scale)+' 0 0 '+f(-scale)+' '+f(x)+' '+f(y)+' cm'];
 for(const s of signLayout(rows,height,style)){
  if(s.kind==='rect')c.push(rgb(s.fill)+' rg '+[s.x,s.y,s.w,s.h].map(f).join(' ')+' re f');
  else if(s.kind==='poly')c.push(rgb(s.fill)+' rg '+s.points[0].map(f).join(' ')+' m '+s.points.slice(1).map(p=>p.map(f).join(' ')+' l').join(' ')+' h f');
  else c.push(txt(s.x,s.y,s.fs,s.text,true,s.fill,s.scale,true));
 }
 c.push('Q');return c.join('\n');
}
function makePDF(w,h,commands){
 const stream=commands.join('\n')+'\n';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+f(w)+' '+f(h)+'] /TrimBox [0 0 '+f(w)+' '+f(h)+'] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream'];
 let out='%PDF-1.4\n',offsets=[0];
 objects.forEach((obj,i)=>{offsets.push(out.length);out+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'});
 const xref=out.length;
 return out+'xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
}
export function artworkPDF(rows,height,style){
 const mm=72/25.4;
 return makePDF(300*mm,height*mm,[artworkCommands(rows,height,style,0,height*mm,mm)]);
}
export function jobPDF(rows,height,quantity,style,survey,includeArtwork=true){
 const c=[],t=(x,y,fs,val,bold=false,color='#141716')=>c.push(txt(x,y,fs,safeText(val),bold,color));
 c.push(rgb('#141716')+' rg 0 746 595 96 re f');
 t(37,798,18,'THAT DESIGN CHAP.',true,'#B7EC37');
 t(37,769,13,'FIRESIGN NEXT / BROWSER DEMONSTRATION',true,'#ffffff');
 t(37,710,27,'Sample job sheet',true);
 t(37,684,11,survey.name+' (fictional)  |  Ground floor  |  '+survey.id);
 t(37,658,11,'Size: 300 x '+height+' mm   /   Quantity: '+quantity+'   /   Style: '+style,true);
 const scale=465/300,bottom=611-height*scale;
 if(includeArtwork)c.push(artworkCommands(rows,height,style,65,611,scale));
 t(37,bottom-35,13,'Reviewed sample sign data',true);
 rows.forEach((row,i)=>t(37,bottom-58-i*19,10,(i+1)+'. '+row.text+'   |   Arrow: '+row.direction));
 t(37,56,11,'Fictional example. Not a print-ready or safety-approved sign.',true);
 t(37,39,10,'Browser demo only; no live InDesign or production system is connected.');
 return makePDF(595,842,c);
}
