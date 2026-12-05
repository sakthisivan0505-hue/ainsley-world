import {useEffect,useRef,useState} from 'react'
import C from './content.js'

const NAMES=['Welcome','Appreciation','Little Things',"Let's Play",'Hidden Letters','Memories','Surprise','One Last Thing']

function Sky(){
  const ref=useRef()
  useEffect(()=>{
    const c=ref.current,x=c.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2)
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches
    let W,H,S=[],raf
    const size=()=>{W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)
      S=Array.from({length:Math.round(W*H/6500)+30},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,p:Math.random()*6,s:.5+Math.random(),k:Math.random()<.25?0:Math.random()<.5?1:2}))}
    const col=['#FFD447','#65C7FF','#FFFFFF']
    const draw=t=>{x.clearRect(0,0,W,H)
      for(const s of S){x.globalAlpha=.3+.7*Math.abs(Math.sin(t/1000*s.s+s.p));x.fillStyle=x.shadowColor=col[s.k];x.shadowBlur=s.r*5
        if(s.k===0&&!still){s.y-=.12;if(s.y<-5)s.y=H+5}
        x.beginPath();x.arc(s.x,s.y,s.r,0,6.3);x.fill()}
      if(!still)raf=requestAnimationFrame(draw)}
    size();addEventListener('resize',size);raf=requestAnimationFrame(draw)
    return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size)}
  },[])
  return <canvas ref={ref} className="sky" aria-hidden="true"/>
}

function Garden(){
  const n=innerWidth<600?8:14
  return <div className="garden" aria-hidden="true">{Array.from({length:n},(_,i)=>{
    const gold=i%2===0,h=60+((i*47)%110)
    return <div key={i} className="fl" style={{left:`${(i+.3)*100/n}%`,'--c':gold?'#FFD447':'#65C7FF','--d':`${4+(i%4)}s`,animationDelay:`-${i%5}s`,height:h+40}}>
      <svg viewBox="-50 -50 100 100" width="40" height="40">{[0,60,120,180,240,300].map(a=><ellipse key={a} cx="0" cy="-26" rx="12" ry="24" transform={`rotate(${a})`} className="petal"/>)}<circle r="9" fill="#fff7d6"/></svg>
      <i className="stem"/></div>})}</div>
}

function Confetti(){
  return <div className="confetti" aria-hidden="true">{Array.from({length:70},(_,i)=>
    <b key={i} style={{left:`${(i*37)%100}%`,'--dl':`${(i%10)*.12}s`,'--dx':`${(i%9-4)*30}px`,background:['#FFD447','#65C7FF','#fff'][i%3]}}/>)}</div>
}

const Head=({t,s})=><header className="head"><h2>{t}</h2>{s&&<p>{s}</p>}</header>

function Welcome({go}){return <div className="center">
  <p className="eyebrow">For Ainsley</p>
  <h1>A Little World<em>for Ainsley</em></h1>
  <p className="tag">{C.tagline}</p>
  <button className="btn" onClick={()=>go(1)}>Enter</button></div>}

const Appreciation=()=><><Head t="A Little Appreciation" s="A few of the reasons you're special."/>
  <div className="grid">{C.compliments.map((c,i)=><article className="card" style={{'--i':i}} key={i}><h3>{c.title}</h3><p>{c.text}</p></article>)}</div></>

function Things(){
  const [open,setOpen]=useState({})
  return <><Head t="Little Things" s="Tap a card to flip it."/>
  <div className="grid">{C.things.map((t,i)=><button key={i} className={'flip card'+(open[i]?' on':'')} style={{'--i':i}} aria-pressed={!!open[i]} onClick={()=>setOpen({...open,[i]:!open[i]})}>
    <span className="face"><span className="ico">{t.icon}</span><h3>{t.title}</h3></span>
    <span className="face back"><p>{t.fact}</p></span></button>)}</div></>
}

function ThisOrThat(){
  const [i,setI]=useState(0),[picks,setPicks]=useState([])
  const done=i>=C.thisOrThat.length
  const pick=v=>{setPicks([...picks,v]);setI(i+1)}
  if(done)return <div className="result" role="status"><h3>Your little profile</h3><p className="pop">{picks.join(' · ')}</p><button className="btn small" onClick={()=>{setI(0);setPicks([])}}>Play again</button></div>
  return <div key={i} className="qa"><p className="count">{i+1} / {C.thisOrThat.length}</p>
    <div className="duo">{C.thisOrThat[i].map(o=><button className="btn" key={o} onClick={()=>pick(o)}>{o}</button>)}</div></div>
}

function Quiz(){
  const [ans,setAns]=useState([])
  const qs=C.quiz.questions,done=ans.length>=qs.length
  if(done){const tally=[0,0,0];ans.forEach(a=>tally[a]++);const r=C.quiz.results[tally.indexOf(Math.max(...tally))]
    return <div className="result" role="status"><h3 className="pop">{r.name}</h3><p>{r.text}</p><button className="btn small" onClick={()=>setAns([])}>Retake</button></div>}
  const q=qs[ans.length]
  return <div key={ans.length} className="qa"><p className="count">{ans.length+1} / {qs.length}</p><h3>{q.q}</h3>
    <div className="stack">{q.a.map((o,k)=><button className="btn" key={o} onClick={()=>setAns([...ans,k])}>{o}</button>)}</div></div>
}

function Song(){
  const [i,setI]=useState(0),[score,setScore]=useState(0),[sel,setSel]=useState(null)
  const S=C.songs
  if(i>=S.length)return <div className="result" role="status"><h3 className="pop">{score} / {S.length}</h3><p>{score===S.length?'A perfect ear. 🎶':'Not bad at all. 🎶'}</p><button className="btn small" onClick={()=>{setI(0);setScore(0);setSel(null)}}>Again</button></div>
  const s=S[i]
  const choose=k=>{if(sel!==null)return;setSel(k);if(k===s.answer)setScore(score+1);setTimeout(()=>{setSel(null);setI(i+1)},1100)}
  return <div key={i} className="qa"><p className="count">{i+1} / {S.length}</p><h3>{s.clue}</h3>
    <div className="stack">{s.options.map((o,k)=><button key={o} className={'btn'+(sel!==null?(k===s.answer?' good':k===sel?' bad':''):'')} onClick={()=>choose(k)}>{o}</button>)}</div></div>
}

function Play(){
  const [tab,setTab]=useState(0),T=['This or That','Personality Quiz','Guess the Song'],V=[ThisOrThat,Quiz,Song],View=V[tab]
  return <><Head t="Let's Play" s="Just for fun. No wrong answers (mostly)."/>
    <div className="tabs" role="tablist">{T.map((t,k)=><button key={t} role="tab" aria-selected={tab===k} className={tab===k?'on':''} onClick={()=>setTab(k)}>{t}</button>)}</div>
    <div className="panel"><View key={tab}/></div></>
}

function Letters(){
  const [open,setOpen]=useState(null)
  return <><Head t="Hidden Letters" s="Open them whenever you like."/>
  <div className="grid">{C.letters.map((l,i)=><div key={i} className={'env'+(open===i?' open':'')} style={{'--i':i}}>
    <button className="envbtn" aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>
      <span className="flap"/><span className="paper"><p>{l.text}</p></span><span className="front"><b>{l.title}</b></span></button></div>)}</div></>
}

const Memories=()=><><Head t="Memories" s="Little moments, kept safe."/>
  <ol className="timeline">{C.memories.map((m,i)=><li key={i} className="card" style={{'--i':i}}><time>{m.date}</time><h3>{m.title}</h3><p>{m.text}</p></li>)}</ol></>

function Surprise(){
  const [open,setOpen]=useState(false)
  return <div className="center"><Head t="A Little Surprise" s={open?'':'Tap the gift.'}/>
    <button className={'gift'+(open?' open':'')} aria-label="Open the gift" aria-expanded={open} onClick={()=>setOpen(true)}>
      <span className="lid"/><span className="box"/></button>
    {open&&<><Confetti/><p className="msg" role="status">{C.surprise}</p></>}</div>
}

function Last(){
  const [r,setR]=useState(null)
  return <div className="letter"><Head t="One Last Thing"/>
    {C.finalLetter.map((p,i)=><p key={i}>{p}</p>)}
    <h3 className="ask">{C.question}</h3>
    {r===null?<div className="duo"><button className="btn" onClick={()=>setR('y')}>Yes</button><button className="btn ghost" onClick={()=>setR('n')}>No</button></div>
    :<><p className="msg" role="status">{r==='y'?C.yesReply:C.noReply}</p>{r==='y'&&<Confetti/>}<button className="link" onClick={()=>setR(null)}>Change my answer</button></>}</div>
}

export default function App(){
  const [p,setP]=useState(0),[music,setMusic]=useState(false)
  const go=n=>{setP(Math.max(0,Math.min(NAMES.length-1,n)));scrollTo(0,0)}
  const Pages=[<Welcome go={go}/>,<Appreciation/>,<Things/>,<Play/>,<Letters/>,<Memories/>,<Surprise/>,<Last/>]
  const id=C.spotifyTrackId
  return <>
    <Sky/><Garden/>
    <main className="page" key={p} id="main">{Pages[p]}</main>
    <nav className="nav" aria-label="Pages">
      <button className="nb" onClick={()=>go(p-1)} disabled={p===0} aria-label="Previous page">‹</button>
      <div className="dots">{NAMES.map((n,i)=><button key={n} className={i===p?'on':''} onClick={()=>go(i)} aria-label={n} aria-current={i===p}/>)}</div>
      <button className="nb" onClick={()=>go(p+1)} disabled={p===NAMES.length-1} aria-label="Next page">›</button>
      <button className="nb music" onClick={()=>setMusic(!music)} aria-expanded={music} aria-label="Music player">♪</button>
    </nav>
    {music&&<aside className="player" aria-label="Music player">
      <p>Coming Up Roses · Harry Styles</p>
      {id?<iframe title="Coming Up Roses on Spotify" src={`https://open.spotify.com/embed/track/${id}?theme=0`} width="100%" height="152" allow="encrypted-media" loading="lazy"/>
        :<a href="https://open.spotify.com/search/Coming%20Up%20Roses%20Harry%20Styles" target="_blank" rel="noreferrer">Open on Spotify ↗</a>}
      <button className="link" onClick={()=>setMusic(false)}>Close</button></aside>}
  </>
}
