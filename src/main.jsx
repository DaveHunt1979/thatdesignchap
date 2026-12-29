import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import FireSignDemo from './FireSignDemo.jsx';

const media = (name) => '/media/' + name;
const linkedIn = 'https://uk.linkedin.com/in/dave-hunt-5353764b';
const routes = [
  ['/', 'Home'], ['/work', 'Work'], ['/tools', 'Tools'], ['/adobe', 'Adobe'], ['/about', 'About']
];
const projects = [
  {
    id: 'millwall', tag: '01 / EDITORIAL', name: 'Millwall matchdays',
    summary: 'Matchday programme layouts, editorial features and collectible player cards.',
    lead: 'The matchday experience, designed for print.',
    intro: 'An ongoing series of matchday editorial designs and collectible player artwork, made to keep a consistent feel across the season while giving each fixture its own personality.',
    details: [['Editorial design','Programme pages bring match coverage, club features and typography together in the same visual family.'],['Collectible player art','A season-long series of A5 portrait player cards gives fans a recognisable collection.'],['Print production','Each piece is considered as physical artwork, with a focus on layout, consistency and print-ready delivery.']]
  },
  {
    id: 'signage', tag: '02 / SIGNAGE', name: 'Signage at scale',
    summary: 'From survey and sign schedules to repeatable artwork and production.',
    lead: 'Clear information. Consistent design.',
    intro: 'The L4L signage workflow connects a repeatable design system to real production. The challenge is to make clear, consistent directional artwork while reducing repetitive layout tasks.',
    details: [['Design system','Master layouts keep typography, arrows and sign variants consistent.'], ['Production artwork','Repeatable dimensions and artwork make it easier to prepare signs for print.'], ['Connected tools','FireSign Next is a companion InDesign extension for turning reviewed survey data into sign artwork.']]
  },
  {
    id:'print', tag:'03 / DESIGN & PRINT',name:'Print with purpose',
    summary:'Brand identities, creative artwork and print that is designed to be made.',
    lead:'A little personality. A lot of precision.',
    intro:'That Design Chap is my personal visual identity. With a D framed by crop marks, it connects my experience of print production to creative digital work.',
    details:[['Identity','The crop-mark D is a simple graphic shorthand for a design that is ready to be made.'],['Typography','Space Grotesk brings a modern, deliberate character to the identity.'],['Colour','Electric lime sits alongside ink and paper, with each individual project retaining its own colours.']]
  }
];

function Action({href,children,secondary=false}) {
 return <a className={'button'+(secondary?' button-secondary':'')} href={href}><span>{children}</span><span aria-hidden="true">↗</span></a>
}
function Header(){
 const [open,setOpen]=useState(false);const pathname=window.location.pathname;
 useEffect(()=>{const close=e=>{if(e.key==='Escape')setOpen(false);};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[]);
 return <header className="header"><div className="container header-inner">
  <a className="brand" aria-label="That Design Chap home" href="/"><img src={media('logo-reverse.svg')} alt="That Design Chap. Dave Hunt. Design / Print / Digital"/></a>
  <button className="menu-toggle" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="main-nav" aria-label={open?'Close navigation':'Open navigation'}><span></span><span></span></button>
  <nav id="main-nav" className={open?'open':''} aria-label="Main navigation">{routes.slice(1).map(([url,title])=><a key={url} href={url} aria-current={pathname===url||pathname.startsWith(url+'/')?'page':undefined}>{title}</a>)}<Action href="/contact">Let’s talk</Action></nav>
 </div></header>
}

function Video({variant='promo'}) {
 const ref=useRef(null);const [playing,setPlaying]=useState(false);const [ready,setReady]=useState(false);const [unavailable,setUnavailable]=useState(false);
 const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const isPromo=variant==='promo';
 useEffect(()=>{
   const query=window.matchMedia('(prefers-reduced-motion: reduce)');
   const onChange=e=>setReduced(e.matches);query.addEventListener('change',onChange);return()=>query.removeEventListener('change',onChange);
 },[]);
 useEffect(()=>{if(!ref.current)return;if(reduced)ref.current.pause();else ref.current.play().catch(()=>{});},[reduced]);
 function toggle(){const v=ref.current;if(v.paused){if(v.ended)v.currentTime=0;v.play().catch(()=>{});}else v.pause();}
 return <div className={'video-frame '+(isPromo?'promo-frame':'sting-frame')}>
  <div className="video-label"><span>{isPromo?'01 / THE DESIGN CHAP.':'THE SIGNATURE / IN MOTION'}</span><span>2027</span></div>
  <div className="video-media"><video ref={ref} aria-label={isPromo?'That Design Chap brand showreel: Millwall, signage, FireSign Next and Adobe tutorials':'Animated D logo and That Design Chap wordmark'} src={media(isPromo?'promo.mp4':'d-sting.mp4')} poster={media(isPromo?'promo-poster.jpg':'sting-poster.jpg')} muted playsInline preload="metadata" onLoadedData={()=>setReady(true)} onPlaying={()=>{setReady(true);setPlaying(true);}} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>{setUnavailable(true);setPlaying(false);}}/>{(!ready||unavailable)&&<img className="video-poster" src={media(isPromo?'promo-poster.jpg':'sting-poster.jpg')} alt="" aria-hidden="true"/>}</div>
  <div className="video-bottom"><span>{isPromo?'MADE FOR PRINT. BUILT FOR DIGITAL.':'DESIGN / PRINT / DIGITAL'}</span><button disabled={unavailable} onClick={toggle} aria-label={unavailable?'Animation unavailable':playing?'Pause animation':'Play animation'} className="video-control"><span className={playing?'pause-icon':'play-icon'} aria-hidden="true"/>{unavailable?'Unavailable':playing?'Pause':'Play'}</button></div>
 </div>
}

function Credentials(){
 const skills=[['illustrator','Illustrator','Graphic design & illustration'],['indesign','InDesign','Print & digital media publication'],['photoshop','Photoshop','Visual design']];
 return <section className="credentials" aria-label="Adobe credentials"><div className="container credentials-inner">
  <div className="credential-intro"><div className="eyebrow">ADOBE CREDENTIALS</div><h2>Expertise, recognised.</h2><p>Community knowledge and certified creative skills.</p></div>
  <div className="credential-lockups"><img src={media('credentials/community-expert.png')} alt="Adobe Community Expert"/><img src={media('credentials/certified-professional.svg')} alt="Adobe Certified Professional"/></div>
  <div className="credential-badges">{skills.map(([id,name,desc])=><figure key={id} className="credential-badge"><img src={media('credentials/'+id+'.png')} alt={'Adobe Certified Professional: '+name}/><figcaption>{name}<span>{desc}</span></figcaption></figure>)}</div>
 </div></section>
}
function ProjectArt({id,large=false}){
 if(id==='millwall')return <div className={'project-art millwall-art'+(large?' large':'')}>
   <img src={media('millwall-programme.webp')} alt="Portsmouth matchday programme transfer market feature"/>
   <img src={media('millwall-casper.webp')} alt="Casper De Norre collectible player card"/>
   <img src={media('millwall-luke.webp')} alt="Luke Cundle collectible player card"/>
  </div>;
 if(id==='signage')return <div className={'project-art signage-art'+(large?' large':'')}><img src={media('l4l-sample.webp')} alt="Generic green directional sign artwork with white arrows and flat numbers"/></div>;
 return <div className={'project-art identity-art'+(large?' large':'')}><img src={media('mark-black.svg')} alt="That Design Chap D crop-mark identity"/></div>
}
function CardGrid(){
 return <div className="project-grid">{projects.map(p=><a className="project-card" key={p.id} href={'/work/'+p.id}><ProjectArt id={p.id}/><div className="eyebrow">{p.tag}</div><h3>{p.name}</h3><p>{p.summary}</p><span className="text-link">VIEW CASE STUDY <span>↗</span></span></a>)}</div>
}
function SectionHeading({kicker,title,children}){
 return <div className="section-heading"><div className="eyebrow">{kicker}</div><h2>{title}</h2>{children}</div>
}
function Footer(){
 return <footer className="footer"><div className="container"><div className="footer-call"><div><div className="eyebrow">THE CHAP BEHIND THE D</div><h2>Let’s make something.</h2><p>Designer, print specialist, developer and mentor.</p></div><Action href="/contact">Get in touch</Action></div><div className="footer-bottom"><div><a href="/">THAT DESIGN CHAP. / DAVE HUNT</a><span className="footer-copyright">© {new Date().getFullYear()} Dave Hunt</span></div><nav className="footer-nav" aria-label="Footer navigation"><a href="/work">Work</a><a href="/tools">Tools</a><a href="/adobe">Adobe</a><a href="/about">About</a><a href="/contact">Contact</a></nav></div></div></footer>
}
function ToolsFeature(){
 return <section className="feature tools-feature"><div className="container feature-inner"><div><div className="eyebrow">02 / BUILT BY ME</div><h2>Meet FireSign Next.</h2><p>My InDesign extension brings survey data, artwork generation and production outputs into one connected workflow.</p><ul className="feature-list"><li>SURVEY → REVIEW</li><li>MASTER-BASED SIGN BUILD</li><li>PDF / CSV / JOB SHEETS</li></ul><Action href="/tools">Explore the extension</Action></div><figure><img src={media('firesign-workflow.webp')} alt="Illustrated FireSign Next workflow: read survey, review, build signs, generate outputs"/><figcaption>Workflow illustration, not a software screenshot.</figcaption></figure></div></section>
}
function AdobeFeature(){
 return <section className="feature adobe-feature"><div className="container feature-inner adobe-inner"><figure><img src={media('acrobat-tutorial.webp')} alt="January tutorial concept cover: One PDF. One approval."/><figcaption>TUTORIAL 01 / ACROBAT · IN PREPARATION</figcaption></figure><div><div className="eyebrow">03 / LEARN WITH ME</div><h2>The Design Chap <span>explains.</span></h2><p>Practical design and production tips from an Adobe Community Expert. First up: combining a quote, proof and sign-off into one PDF.</p><Action href="/adobe">Explore tutorials</Action></div></div></section>
}
function Home(){
 return <><section className="hero"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow">INDEPENDENT CREATIVE / DESIGN • PRINT • DIGITAL</div><h1>Design that<br/>actually gets<br/><span>made.</span></h1><p>I’m Dave Hunt. Known as That Design Chap. I bring ideas from the screen into the real world, from print and signage to digital products.</p><div className="button-row"><Action href="/work">Explore the work</Action><Action href="/adobe" secondary>Adobe tutorials</Action></div></div><Video/></div></section><div className="ticker" aria-label="Design, print, signage, digital, Adobe"><div className="container ticker-inner">{['DESIGN','PRINT','SIGNAGE','DIGITAL','ADOBE'].map((s,i)=><React.Fragment key={s}>{i>0&&<span aria-hidden="true">+</span>}<b>{s}</b></React.Fragment>)}</div></div><Credentials/><section className="section"><div className="container"><SectionHeading kicker="01 / SELECTED WORK" title="From idea to real life."><div className="heading-row"><p>A selection of the kinds of projects I get my hands on.</p><a className="text-link" href="/work">PROJECTS ↗</a></div></SectionHeading><CardGrid/></div></section><ToolsFeature/><AdobeFeature/></>
}
function PageHero({tag,title,summary}){
 return <section className="page-hero"><div className="container page-hero-grid"><div><div className="eyebrow">{tag}</div><h1>{title}</h1><p>{summary}</p></div><Video variant="sting"/></div></section>
}
function Work(){
 return <><PageHero tag="01 / SELECTED WORK" title="From idea to real life." summary="Editorial, signage, identity and print production, with a creative mind and a practical approach."/><section className="section"><div className="container"><CardGrid/></div></section></>
}
function Project({project}){
 return <><PageHero tag={project.tag} title={project.lead} summary={project.intro}/><section className="section"><div className="container"><a className="back-link" href="/work">← All projects</a><div className="case-head"><div className="eyebrow">{project.tag}</div><h2>{project.name}</h2></div><ProjectArt id={project.id} large/><div className="detail-grid">{project.details.map(([title,copy])=><article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>{project.id==='signage'&&<Action href="/tools">Explore FireSign Next</Action>}</div></section></>
}
function Tools(){
 return <><PageHero tag="02 / BUILT BY ME" title="Tools for the work." summary="I build practical software around the problems I see in design and print production."/><section className="section"><div className="container"><div className="tool-detail"><div><div className="eyebrow">INDESIGN EXTENSION / L4L FIRESIGN NEXT</div><h2>One connected workflow.</h2><p>FireSign Next is my custom InDesign panel for the L4L workflow, designed to move from survey data and review to master-based signage artwork and production outputs.</p><ul className="feature-list"><li>Read survey sheets and review sign data</li><li>Build artwork in InDesign using master layouts</li><li>Generate PDF and CSV outputs and job sheets</li></ul><p className="note">A personal project built for the L4L production workflow. A sample browser demonstration is available below; no public software download is currently available.</p></div><figure><img src={media('firesign-workflow.webp')} alt="FireSign workflow illustration"/><figcaption>Illustrative workflow diagram, not an actual software screenshot.</figcaption></figure></div><div className="detail-grid">{[['01 / REVIEW','Survey data is reviewed before artwork is built.'],['02 / BUILD','Master-based layouts provide a consistent starting point.'],['03 / OUTPUT','Prepare production outputs from the same workflow.']].map(([a,b])=><article key={a}><h3>{a}</h3><p>{b}</p></article>)}</div><div className="demo-teaser"><div><div className="eyebrow"><span className="status-dot"/> INTERACTIVE DEMO / TRY IT</div><h2>Try the workflow.</h2><p>Follow a hands-on browser demo using three anonymised sample survey forms adapted from actual scanned layouts. Review the fictional data, preview a sign and download a marked sample job sheet and CSV.</p></div><Action href="/tools/firesign-demo">Try the FireSign demo</Action></div></div></section></>
}
function DemoPage(){return <><PageHero tag="02 / FIRESIGN NEXT DEMO" title="From survey to proof." summary="Choose an anonymised sample survey adapted from a real scanned form, review its fictional data and build a marked demo job sheet."/><FireSignDemo/></>}
function Adobe(){
 return <><PageHero tag="03 / LEARN WITH ME" title="The Design Chap explains." summary="Practical tutorials for real design and production workflows, from an Adobe Community Expert."/><Credentials/><section className="section"><div className="container tutorial-grid"><a href="/adobe/one-pdf-one-approval" className="tutorial-card"><div className="tutorial-art"><img src={media('acrobat-tutorial.webp')} alt="One PDF, one approval tutorial cover"/></div><div className="eyebrow">ACROBAT / JANUARY 2027</div><h2>One PDF. One approval.</h2><p>Build a client approval pack with Combine Files, Organize Pages and a sample sign-off.</p><span className="text-link">PREVIEW TUTORIAL ↗</span></a><div className="adobe-note"><div className="eyebrow">COMING NEXT</div><h3>Tips from the studio.</h3><p>More tutorials will be added as they’re created, with practical examples from design, print and digital work.</p></div></div></section></>
}
function Tutorial(){
 return <><PageHero tag="ACROBAT / TUTORIAL 01" title="One PDF. One approval." summary="A signage quote, artwork proof and sign-off, combined into a single PDF."/><section className="section"><div className="container tutorial-detail"><figure><img src={media('acrobat-tutorial.webp')} alt="One PDF One Approval tutorial draft cover"/></figure><div><a href="/adobe" className="back-link">← Adobe tutorials</a><div className="eyebrow">IN PREPARATION / JANUARY 2027</div><h2>From proof to approval.</h2><p>Coming in January 2027. Follow a real print-production approval workflow with fictional client details and original sample signage artwork.</p><ol className="numbered"><li>Combine the separate quote, proof and approval PDFs.</li><li>Review and organise the pages in the right order.</li><li>Demo a sample sign-off on the final approval page.</li></ol><p className="note">Full tutorial, screenshots and sample files are coming in January. This is a preview of the subject, not the finished tutorial.</p></div></div></section></>
}
function About(){
 return <><PageHero tag="04 / THE CHAP BEHIND THE D" title="Hi, I’m Dave Hunt." summary="Designer, print production specialist, developer, mentor, Adobe Community Expert and Adobe Certified Professional."/><Credentials/><section className="section"><div className="container about-grid"><div><h2>Design that actually gets made.</h2><p>With over 25 years in the digital print industry, I like bringing ideas from the screen into the real world. My work spans editorial design, print-ready artwork, signage systems, and digital tools that make repetitive creative production easier.</p><p>That Design Chap brings those different projects together in one place. A space to share the work, the tools I’ve built, and what I’ve learned along the way.</p><Action href="/work">Explore the work</Action></div><div className="identity-art about-mark"><img src={media('mark-black.svg')} alt="My personal D mark"/></div></div></section></>
}
function Contact(){
 const email=(import.meta.env.VITE_CONTACT_EMAIL || 'davehunt79@gmail.com').trim();
 const validEmail=email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 const [copied,setCopied]=useState(false);
 const [copyError,setCopyError]=useState(false);
 const copy=async()=>{try{await navigator.clipboard.writeText(email);setCopied(true);setCopyError(false);setTimeout(()=>setCopied(false),2500);}catch{setCopyError(true)}};
 return <><PageHero tag="CONTACT" title="Let’s make something." summary="Have a creative project, print challenge or workflow idea? Let’s talk."/>
 <section className="section contact-section"><div className="container contact-layout">
 <div className="contact-box"><div className="eyebrow">START A CONVERSATION</div><h2>Get in touch.</h2><p>Tell me a little about your project, what you want to achieve, and any deadlines or print requirements.</p>
 {validEmail&&<div className="contact-method"><div><span className="eyebrow">EMAIL</span><a className="contact-email" href={'mailto:'+email}>{email}</a></div><div className="contact-actions"><Action href={'mailto:'+email+'?subject='+encodeURIComponent('That Design Chap – Project enquiry')}>Email Dave</Action><button className="copy-button" onClick={copy}>{copied?'Copied ✓':'Copy email'}</button></div><span className="sr-only" role="status">{copied?'Email copied to clipboard':copyError?'Could not copy. Select the email address above.':''}</span></div>}
 <div className="contact-method"><div><span className="eyebrow">CONNECT</span><strong>Dave Hunt on LinkedIn</strong></div><a className="button button-ink" href={linkedIn} target="_blank" rel="noopener noreferrer"><span>Connect on LinkedIn</span><span aria-hidden="true">↗</span></a></div></div>
 <aside className="contact-aside"><div className="eyebrow">HOW I CAN HELP</div><h3>Design to delivery.</h3><ul className="feature-list"><li>Editorial & brand design</li><li>Print-ready artwork & signage</li><li>Workflow tools & automation</li><li>Adobe tutorials & mentoring</li></ul><p>Good creative work starts with the right conversation.</p></aside>
 </div></section></>
}
function NotFound(){return <><PageHero tag="404 / NOT FOUND" title="That page isn’t here." summary="Head back to the homepage and explore the work."/><section className="section"><div className="container"><Action href="/">Back to home</Action></div></section></>}
function App(){
 const path=window.location.pathname.replace(/\/+$/,'')||'/';
 const project=path.startsWith('/work/')?projects.find(p=>p.id===path.slice(6)):null;
 const pages={'/':<Home/>, '/work':<Work/>, '/tools':<Tools/>, '/tools/firesign-demo':<DemoPage/>, '/adobe':<Adobe/>, '/adobe/one-pdf-one-approval':<Tutorial/>, '/about':<About/>, '/contact':<Contact/>};
 useEffect(()=>{const label=project?.name||(path==='/tools/firesign-demo'?'FireSign Next demo':path==='/adobe/one-pdf-one-approval'?'One PDF. One approval.':path==='/contact'?'Contact':routes.find(r=>r[0]===path)?.[1]||'Page not found');document.title=path==='/'?'That Design Chap | Design that actually gets made.':label+' | That Design Chap';},[]);
 return <><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{project?<Project project={project}/>:pages[path]||<NotFound/>}</main><Footer/></>
}
createRoot(document.getElementById('root')).render(<App/>);
