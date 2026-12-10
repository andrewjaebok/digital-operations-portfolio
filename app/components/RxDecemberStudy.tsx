import "./RxDecemberStudy.css";
import Image from "./PortfolioImage";

const phases = [
 ["01","Discover","Audit both entry points, inspect navigation and compare three competing purchasing journeys.","Duplicate content and missing return paths."],
 ["02","Define","Translate support evidence and desk research into five provisional customer types and task journeys.","One consistent experience, two distinct page purposes."],
 ["03","Develop","Compare marketing-first, ordering-first and task-based concepts; evaluate tradeoffs against customer goals and legacy constraints.","Keep product selection immediately available without a mandatory wizard."],
 ["04","Deliver","Iterate through three releases, verify product mapping and responsive behavior, and plan controlled live validation.","Preserve existing ordering and avoid global template changes."]
];
const personas = [
 ["Independent provider","First-time buyer","Confirm printer approval, find the correct format and understand requirements.","Trust cues, upfront pricing and preparation guidance."],
 ["Medical office manager","Multi-prescriber buyer","Choose the right configuration and avoid repeated entry errors.","Two grouped decisions, explicit per-pad prescriber wording and confirmation."],
 ["Practice coordinator","Returning buyer","Find an earlier design and reorder efficiently.","Direct reorder shortcut in the hero; account access in the sidebar."],
 ["Purchasing coordinator","Comparison shopper","Compare costs, quantities and lead times before approval.","Starting prices, per-pad prices and expandable quantity comparison."],
 ["Specialty office administrator","Non-secure buyer","Find the appropriate alternative without confusing product categories.","Non-secure pads visible in the navigation and beside the order action."]
];
const competitors = [
 ["Pacific Printing / QuickRxPads","https://quickrxpads.com/","Explicit home navigation, product specifications and quantity pricing.","Keep pricing visible and formats comparable."],
 ["American Security Rx","https://americansecurityrx.com/","Separate new-order and repeat-order entry points.","Give returning customers a direct path without duplicating sidebar links."],
 ["Minuteman Press San Mateo","https://www.mmpsm.com/products-services/rx-pads.html","Preparation guidance and downloadable order forms.","Explain required information before customization; preserve digital ordering."]
];
const principles = [
 ["01","Recognition rather than recall","Pad images, dimensions and clear names make product formats recognizable."],
 ["02","Hick’s Law / decision grouping","Twenty valid configurations are presented as two related choices, not twenty unrelated links."],
 ["03","Fitts’s Law / target size","Large labeled options and a prominent primary action make controls easier to select."],
 ["04","Gestalt proximity and similarity","Group product, order and support links; use consistent selection states across both pages."],
 ["05","Visual hierarchy","Give the public landing page a product-led hero and the storefront a compact transactional layout."],
 ["06","Progressive disclosure","Keep starting prices visible; expand full quantity pricing and FAQs on demand."],
 ["07","User control and freedom","Provide an explicit Rx Pads Home link and retain account access."],
 ["08","Error prevention","Show the chosen format and prescriber count before the existing customization handoff."],
 ["09","Accessibility","Use labeled native radio controls, keyboard focus, responsive layout and a non-JavaScript fallback."]
];
const versions = [
 ["V1","Ordering-first consolidation","Shared homepage content and simplified product selection.","Visual review revealed the entry page felt like an application; the legacy wrapper still introduced duplicate content."],
 ["V2","Separate page responsibilities","Restored a branded hero, retained the sidebar by request and created a focused storefront.","Review found the transactional layout and navigation still took too much vertical space."],
 ["V3","Refine the experience","Shorter hero, compact product cards, clearer pricing and reduced sidebar density.","Removed redundant Reorder from side navigation; retained the main-content shortcut and account access."]
];

function Concept({kind}:{kind:"marketing"|"ordering"|"hybrid"}){
 const blocks=kind==="marketing"?["Hero","Trust + education","Product selection","Resources"]:kind==="ordering"?["Compact introduction","Product selector","Reorder / alternatives","Resources"]:["Product-led hero + reorder","Trust cues","Product selector","Guidance + resources"];
 return <div className="rx-dec-concept" aria-label={kind+" conceptual wireframe"}><div className="rx-dec-wirehead">Castle Press / Rx Pads</div><div className="rx-dec-wirebody"><div className="rx-dec-wirenav"><i/><i/><i/><i/></div><div>{blocks.map((b,i)=><div key={b} className={(kind==="marketing"&&i===2)||(kind==="ordering"&&i===1)||(kind==="hybrid"&&i===2)?"selected":""}>{b}</div>)}</div></div></div>
}

export function RxResearch(){
 return <section id="research" className="shell rx-compact-chapter" aria-labelledby="rx-research-title">
 <p className="kicker">03 / Research &amp; discovery</p><h2 id="rx-research-title">Start with the customer’s task, not the interface.</h2>
 <p className="rx-compact-lead">I combined the existing support-question data with a public-page audit, source review and competitive benchmarking. The findings pointed to three priorities: faster product choice, clearer navigation and trust before ordering.</p>
 <div className="rx-dec-phases">{phases.map(([n,t,method,result])=><article key={n}><small>{n}</small><h4>{t}</h4><p>{method}</p><b>{result}</b></article>)}</div>
 <div className="rx-compact-insight"><b>Research synthesis</b><p>First-time buyers need confidence in the product. Office managers need accuracy across multiple prescribers. Returning customers need speed. A single mandatory wizard would add friction for customers who already know what they need.</p></div>
 <details className="rx-compact-disclosure"><summary><span><b>Five provisional personas</b><small>Goals, pain points and design implications</small></span></summary><div className="rx-compact-detailbody"><p>These are desk-research hypotheses informed by support trends and existing workflows, not formal interview-derived personas.</p><div className="rx-dec-personas">{personas.map(([name,kind,goal,response])=><article className="rx-compact-persona" key={name}><b>{name}</b><small>{kind}</small><p><b>Goal:</b> {goal}</p><p><b>Design response:</b> {response}</p></article>)}</div></div></details>
 <details className="rx-compact-disclosure"><summary><span><b>Competitive benchmarking</b><small>Three suppliers and research references</small></span></summary><div className="rx-compact-detailbody"><div className="rx-dec-competitors">{competitors.map(([name,url,feature,lesson])=><article key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a><p>{feature}</p><p><b>Design takeaway:</b> {lesson}</p></article>)}</div><p className="rx-dec-note">Public-page review, not authenticated checkout testing. References: <a href="https://www.nngroup.com/articles/ten-usability-heuristics/">Nielsen Norman Group heuristics</a>, <a href="https://www.nngroup.com/articles/homepage-links/">homepage navigation</a>, <a href="https://www.w3.org/WAI/tutorials/forms/grouping/">W3C form grouping</a> and <a href="https://www.w3.org/WAI/tutorials/forms/labels/">form labels</a>.</p></div></details>
 </section>
}
export function RxIterations(){
 return <section id="iterations" className="shell rx-compact-chapter" aria-labelledby="rx-iteration-title">
 <p className="kicker">04 / Design exploration &amp; iteration</p><h2 id="rx-iteration-title">Two page purposes, one recognizable experience.</h2>
 <div className="rx-dec-flow"><div><b>Before</b><span>Public landing page</span><span>↓ Secure Rx Pads</span><span>Second marketing homepage</span><span>↓ Customization</span><small>No consistent direct path back to the original homepage.</small></div><div><b>V3 direction</b><span>Branded entry + direct selector</span><span>↕ Consistent sidebar and Home link</span><span>Compact ordering storefront</span><span>↓ Existing customization and proof</span><small>Home navigation on both revised homepage templates; downstream rollout pending.</small></div></div>
 <div className="rx-dec-versions">{versions.map(([v,t,description,learning],i)=><article key={v}><Image src={"/images/rx-pad-portal/december-"+["v1-ordering","v2-landing","v3-landing"][i]+".webp"} width={1100} height={773} alt={["V1 ordering-first local preview","V2 branded landing local preview","V3 refined landing local preview"][i]} className="rx-dec-screenshot"/><small>{v}</small><h4>{t}</h4><p>{description}</p><p><b>Learning:</b> {learning}</p></article>)}</div>
 <p className="rx-dec-note">Rendered local previews with illustrative product artwork. Iterations were informed by project review, not formal moderated customer testing.</p>
 <details className="rx-compact-disclosure"><summary><span><b>Explore the alternative wireframes</b><small>Marketing-first, ordering-first and hybrid concepts</small></span></summary><div className="rx-compact-detailbody"><div className="rx-dec-concepts">{(["marketing","ordering","hybrid"] as const).map((k,i)=><figure key={k}><Concept kind={k}/><figcaption><b>{["A / Marketing first","B / Ordering first","C / Hybrid"][i]}</b><p>{["Strong education, slower selection discovery.","Efficient but risks losing brand identity.","Selected: brand-led entry with immediate product selection."][i]}</p></figcaption></figure>)}</div><p className="rx-dec-note">Reconstructed concept wireframes.</p></div></details>
 </section>
}
export function RxFinalDesign(){
 return <section id="design" className="shell rx-compact-chapter" aria-labelledby="rx-design-title">
 <p className="kicker">05 / Final design &amp; UX principles</p><h2 id="rx-design-title">A focused ordering interface, without losing the brand.</h2><p className="rx-compact-lead">The V3 candidate keeps the landing page’s product-led introduction and the same grouped sidebar, while making the transactional page more compact. Returning customers retain a hero reorder shortcut without a redundant sidebar item.</p>
 <figure className="rx-dec-exhibit"><div className="rx-dec-device-pair"><Image src="/images/rx-pad-portal/december-v3-store.webp" width={1100} height={773} alt="V3 desktop storefront with grouped sidebar, compact product cards and prescriber selection" className="rx-dec-screenshot"/><Image src="/images/rx-pad-portal/december-v3-mobile.webp" width={390} height={900} alt="V3 mobile storefront cropped to its first screen" className="rx-dec-screenshot rx-dec-phone"/></div><figcaption>V3 desktop and cropped mobile local previews. Product artwork is illustrative; these are not production screenshots.</figcaption></figure>
 <div className="rx-dec-principles">{principles.map(([n,t,description])=><article key={n}><small>{n}</small><div><h4>{t}</h4><p>{description}</p></div></article>)}</div>
 <p className="rx-dec-note">The principles explain the intended design behavior; they do not establish measured usability gains or WCAG conformance.</p>
 </section>
}
