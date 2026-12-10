import "./RxDecemberStudy.css";
import Image from "./PortfolioImage";

const phases = [
 ["01","Discover","Audit both entry points, inspect navigation and compare three competing purchasing journeys.","Duplicate content and missing return paths."],
 ["02","Define","Translate support evidence and desk research into five provisional customer types and task journeys.","One consistent experience, two distinct page purposes."],
 ["03","Develop","Compare marketing-first, ordering-first and task-based concepts; evaluate tradeoffs against customer goals and legacy constraints.","Keep product selection immediately available without a mandatory wizard."],
 ["04","Deliver","Iterate through three releases, verify product mapping and responsive behavior, and plan controlled live validation.","Preserve existing ordering and avoid global template changes."]
];
const personas = [
 ["DC","Dr. Daniel Chen","Independent provider","First-time buyer","Needs a small, compliant order for an independent practice.","Uncertain about printer approval, the right format and required credentials.","Approval cues, starting prices and an order preparation checklist."],
 ["SM","Sarah Martinez","Medical office manager","Multi-prescriber buyer","Needs to order accurately for six providers.","Repeated data entry and uncertainty about which configuration to choose.","Two grouped choices, explicit per-pad prescriber wording and a selection summary."],
 ["JP","Jessica Park","Practice coordinator","Returning buyer","Needs to replenish the office’s previous pad design.","Time spent rediscovering a familiar product or account path.","Hero reorder shortcut and consistent account access, with required verification preserved."],
 ["MT","Michael Thompson","Purchasing coordinator","Comparison shopper","Needs to compare quantity pricing and lead times before approval.","Unclear units, costs and production expectations.","Starting and per-pad prices, expandable quantity pricing and visible turnaround."],
 ["ED","Emily Davis","Specialty office administrator","Non-secure buyer","Needs to locate an appropriate non-secure form.","Difficulty distinguishing secure and non-secure products.","Visible non-secure category and direct product entry point."]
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
 <div className="rx-persona-showcase" id="rx-personas" aria-labelledby="rx-persona-title">
 <div className="rx-mini-heading"><p className="kicker">Customer scenarios / 05 profiles</p><h3 id="rx-persona-title">Designing for different reasons to order.</h3><p>Fictional names and scenarios based on support trends, existing workflows and desk research. These are provisional personas, not interview-validated customer profiles.</p></div>
 <div className="rx-persona-grid">{personas.map(([initials,name,role,kind,goal,friction,response],i)=><article className="rx-persona-card" key={name}><div className="rx-persona-top"><span className="rx-persona-avatar" aria-hidden="true">{initials}</span><div><h4>{name}</h4><span>{role}</span></div></div><p className="rx-persona-kind">{kind} · {i<3?"Primary design scenario":"Secondary design scenario"}</p><p className="rx-persona-goal">{goal}</p><details><summary>Friction &amp; design response</summary><p><b>Likely friction:</b> {friction}</p><p><b>Design response:</b> {response}</p></details></article>)}</div>
 <p className="rx-dec-note">Priorities are design hypotheses, not measured audience sizes. Validate them with customer interviews and order history.</p>
 </div>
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
 <div className="rx-access-showcase" id="rx-accessibility" aria-labelledby="rx-accessibility-title">
 <div className="rx-mini-heading"><p className="kicker">Inclusive design / WCAG 2.2 AA target</p><h3 id="rx-accessibility-title">Make the ordering interaction usable beyond the mouse.</h3><p>Accessibility was considered in the redesign. The portfolio prototype provides inspectable examples of the following patterns. The complete live 4D journey has not been audited for conformance.</p></div>
 <div className="rx-access-grid">
 {[
 ["01","Keyboard &amp; focus","Native radio inputs, Tab and arrow-key interaction, and visible focus styling.","2.1.1 · 2.4.7"],
 ["02","Semantic form controls","Fieldset and legend groups, associated labels, and named choices.","1.3.1 · 3.3.2 · 4.1.2"],
 ["03","Selection feedback","A polite live region communicates the chosen format and count; the demo confirmation uses a status role.","4.1.3"],
 ["04","Responsive &amp; touch-friendly","Responsive grids and 44 CSS-pixel minimum height in the demo count controls.","1.4.10 · 2.5.8"]
 ].map(([n,title,copy,criterion])=><article key={n}><div className="rx-access-criterion">{criterion}</div><h4>{title.replace("&amp;","&")}</h4><p>{copy}</p></article>)}
 </div>
 <p className="rx-access-note"><b>Evidence status:</b> Patterns verified in the portfolio prototype source, not a completed browser, assistive-technology or production accessibility audit. <a href="#rx-prototype">Explore the interactive selector ↓</a></p>
 <details className="rx-compact-disclosure"><summary><span><b>WCAG evidence &amp; verification plan</b><small>What is implemented in the demo and what must be tested in production</small></span></summary><div className="rx-compact-detailbody">
 <div className="rx-access-table-wrap"><table className="rx-access-table"><caption>Selected WCAG 2.2 criteria; not a complete conformance checklist</caption><thead><tr><th scope="col">Criterion</th><th scope="col">Current evidence</th><th scope="col">Required verification</th></tr></thead><tbody>
 {[
 ["1.3.1 / 3.3.2 / 4.1.2 — Structure, labels and controls","Native grouped radio controls and labels in demo source.","Verify accessible names, roles, states and labels across live templates."],
 ["1.4.3 / 1.4.11 — Contrast","Color and selected-state styles documented; ratios not audited.","Measure text and meaningful control contrast in all states."],
 ["2.1.1 / 2.4.7 / 2.4.11 — Keyboard and focus","Native controls and focus styling in demo source.","Complete live journey by keyboard; check focus visibility and obstruction."],
 ["1.4.10 — Reflow","Responsive grids and prior local width checks reported.","Test live pages at 320 CSS px and equivalent zoom without loss of content."],
 ["2.5.8 — Target size","Demo count labels have a 44 px minimum height.","Measure rendered width, height and spacing of all live targets against the criterion."],
 ["3.3.1 / 3.3.3 — Errors","Existing server validation retained; recovery not independently tested.","Test missing/invalid fields and confirm descriptive errors and correction guidance."],
 ["4.1.3 — Status messages","Demo selection uses aria-live and confirmation uses a status role.","Test announcements with assistive technology and verify live proof/checkout feedback."],
 ["1.1.1 — Non-text content","Portfolio screenshots have descriptive alt text; demo decorative SVGs are hidden from assistive technology.","Verify meaningful product images and decorative artwork on the actual site."]
 ].map(([criterion,evidence,check])=><tr key={criterion}><th scope="row">{criterion}</th><td>{evidence}</td><td>{check}</td></tr>)}
 </tbody></table></div>
 <p className="rx-dec-note">Reference: <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer">W3C Web Content Accessibility Guidelines 2.2</a>. Formal conformance requires evaluating the complete applicable process, documenting issues, and retesting. No AA compliance is claimed.</p>
 </div></details></div>
 </section>
}
