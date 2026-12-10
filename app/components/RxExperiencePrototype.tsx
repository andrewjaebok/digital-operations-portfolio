"use client";
import {useState} from "react";
import "./RxExperiencePrototype.css";
type Format="Pocket"|"Desk";
const prices=[[5,92,110],[10,150,173],[20,243,288],[50,464,600],[100,839,1116]];
export default function RxExperiencePrototype(){
 const [format,setFormat]=useState<Format>("Pocket");
 const [count,setCount]=useState(1);
 const [device,setDevice]=useState<"desktop"|"mobile">("desktop");
 const [done,setDone]=useState(false);
 const reset=()=>{setFormat("Pocket");setCount(1);setDone(false)};
 return <section className="shell rx-proto-section" id="rx-prototype" aria-labelledby="rx-proto-title">
 <div className="rx-proto-intro"><p className="kicker">Interactive prototype / December V3</p><h2 id="rx-proto-title">Try the two-decision ordering experience.</h2><p>This reconstructed V3 selector demonstrates grouped choices, progressive disclosure, selection confirmation and responsive behavior. Sample historical prices are illustrative; no connection to live accounts, purchases or checkout.</p></div>
 <div className="rx-proto-view" role="group" aria-label="Preview size"><button type="button" aria-pressed={device==="desktop"} onClick={()=>setDevice("desktop")}>Desktop</button><button type="button" aria-pressed={device==="mobile"} onClick={()=>setDevice("mobile")}>Mobile</button><button type="button" onClick={reset}>Restart</button></div>
 <div className={`rx-proto-stage rx-proto-v3 ${device==="mobile"?"is-mobile":""}`}><div className="rx-proto-app"><div className="rx-proto-appbar"><strong>CASTLE PRESS / Rx Pads</strong><span>Sample interaction</span></div><div className="rx-proto-content">
 <h3>Order security prescription pads</h3><p className="rx-proto-help">Choose a format and the number of prescribers who will appear on each pad.</p>
 <fieldset className="rx-proto-fieldset"><legend>1. Select your pad format</legend><div className="rx-proto-options">{(["Pocket","Desk"] as const).map(value=><label key={value} className={format===value?"is-selected":""}><input type="radio" name="rx-demo-format" checked={format===value} onChange={()=>{setFormat(value);setDone(false)}}/><svg viewBox="0 0 100 80" aria-hidden="true"><rect x={value==="Pocket"?29:4} y={value==="Pocket"?5:22} width={value==="Pocket"?42:92} height={value==="Pocket"?70:36} rx="3" fill="#dceaf2" stroke="#97b2c2"/><text x={value==="Pocket"?35:10} y={value==="Pocket"?18:34} fontSize="9" fill="#38647b">Rx</text>{[0,1,2].map(i=><line key={i} x1={value==="Pocket"?35:10} x2={value==="Pocket"?65:90} y1={(value==="Pocket"?30:40)+i*6} y2={(value==="Pocket"?30:40)+i*6} stroke="#9db7c8"/>)}</svg><span><strong>{value} pad</strong><small>{value==="Pocket"?"4 × 5 in":"8 × 3.3 in"}</small><b>${value==="Pocket"?92:110}</b><small>5 pads · sample price</small></span></label>)}</div></fieldset>
 <details className="rx-proto-pricing"><summary>Compare all quantity prices</summary><table><caption>Illustrative quantity pricing</caption><thead><tr><th scope="col">Pads</th><th scope="col">Pocket</th><th scope="col">Desk</th></tr></thead><tbody>{prices.map(([q,p,d])=><tr key={q}><th scope="row">{q}</th><td>${p.toLocaleString()}</td><td>${d.toLocaleString()}</td></tr>)}</tbody></table></details>
 <fieldset className="rx-proto-fieldset"><legend>2. Prescribers per pad</legend><div className="rx-proto-counts">{Array.from({length:10},(_,i)=>i+1).map(n=><label key={n} className={count===n?"is-selected":""}><input type="radio" name="rx-demo-count" checked={count===n} onChange={()=>{setCount(n);setDone(false)}}/><span>{n}</span></label>)}</div></fieldset>
 <div className="rx-proto-v3-summary"><div aria-live="polite"><small>Your selection</small><strong>{format} pad · {count} {count===1?"prescriber":"prescribers"}</strong></div><button type="button" className="rx-proto-next" onClick={()=>setDone(true)}>Continue to customization</button></div>
 {done&&<div className="rx-proto-done" role="status"><h4>Ready for the existing workflow</h4><p>{format} pad · {count} {count===1?"prescriber":"prescribers"}. This demo stops before the server handoff; no order was created.</p><button type="button" onClick={reset}>Try another selection</button></div>}
 <p className="rx-proto-guidance">Before ordering, gather applicable prescriber and practice information. Existing verification and proof review remain required.</p>
 </div></div></div><p className="rx-proto-footnote">Use Tab and arrow keys to navigate the native radio groups, expand pricing, and compare mobile and desktop layouts.</p>
 </section>
}