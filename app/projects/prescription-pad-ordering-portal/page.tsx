import type { Metadata } from "next";
import type { ReactNode } from "react";
import WireframeBoard from "../../components/WireframeBoard";
import Image from "../../components/PortfolioImage";
import { CaseStudyEnding, CaseStudyWorkspace } from "../../components/CaseStudyWorkspace";
import ProjectOperatingViews from "../../components/ProjectOperatingViews";
import RxOperationalResults from "../../components/RxOperationalResults";
import RxExperienceEvidence from "../../components/RxExperienceEvidence";
import RxExperiencePrototype from "../../components/RxExperiencePrototype";
import { RxResearch, RxIterations, RxFinalDesign } from "../../components/RxDecemberStudy";
import "./rx-compact.css";

export const metadata: Metadata = {
  title: "Prescription Pad Ordering | UX Research & Digital Experience Optimization",
  description: "Two rounds of regulated commerce modernization: customer research, interaction design, iteration, and measured historical outcomes.",
};

const caseNavigation = [
  {id:"overview",label:"Overview"},
  {id:"problem",label:"Problem"},
  {id:"research",label:"Research"},
  {id:"iterations",label:"Iteration"},
  {id:"design",label:"Final design"},
  {id:"outcome",label:"Results"},
];

function Disclosure({title,description,children}:{title:string;description:string;children:ReactNode}){
 return <details className="rx-compact-disclosure"><summary><span><b>{title}</b><small>{description}</small></span></summary><div className="rx-compact-detailbody">{children}</div></details>
}

const originalScreens = [
 {file:"index-before.png",w:1500,h:889,title:"Original landing page",alt:"Legacy security prescription pad index with dense columns and ordering controls"},
 {file:"order-before.png",w:1502,h:888,title:"Original retail page",alt:"Legacy retail selection page with repeated doctor-count links"},
 {file:"index-after.png",w:1383,h:855,title:"First modernization: landing",alt:"Redesigned prescription pad landing page with clear headline and trust cues"},
 {file:"order-after.png",w:1225,h:788,title:"First modernization: ordering",alt:"Redesigned ordering page with product guidance and selection options"},
];

export default function PrescriptionPadOrderingPortal(){
 return <main id="top" className="case-study-page rx-case-study rx-compact">
 <a className="skip-link" href="#overview">Skip to case study</a>
 <CaseStudyWorkspace number="PROJECT 02" archetype="REGULATED COMMERCE" shortTitle="Prescription Pad Ordering"
 title="Redesigning a regulated ordering experience"
 subtitle="UX research, interaction design and continuous improvement for California prescription pads."
 summary="I redesigned two connected customer experiences to make product selection and navigation easier while preserving existing ordering and production logic."
 metadata={[
 {label:"Role",value:"Product Operations Lead"},
 {label:"Scope",value:"UX research · Interaction design · Delivery · QA"},
 {label:"Timeline",value:"Original modernization + December 2026 iteration"},
 {label:"Constraint",value:"Preserve the existing 4D ordering system"}
 ]}
 navigation={caseNavigation} accent="rx" story={[
 {label:"Discovery",copy:"Customer questions and a storefront audit revealed repeated choices, fragmented navigation and unclear guidance."},
 {label:"Decision",copy:"Separate marketing and transactional page responsibilities, with consistent controls and navigation."},
 {label:"Delivery",copy:"Iterate through three versions of the December redesign while preserving 20 product configurations."},
 {label:"Impact",copy:"Earlier modernization and content work was followed by higher discovery and fewer recurring support questions."}
 ]}
 >
 <div className="rx-compact-top">
 <div className="rx-compact-metrics" aria-label="Historical original modernization outcomes">
 <div><strong>+1,272%</strong><span>New users</span><small>30-day GA4 comparison</small></div>
 <div><strong>+50%</strong><span>Monthly orders</span><small>June 20 → July 30</small></div>
 <div><strong>−100%</strong><span>Tracked questions</span><small>Four types; two-month follow-up</small></div>
 </div>
 <p className="rx-compact-caption">Historical outcomes from the original modernization and content program, not measured results of the December V3 redesign. Order attribution was not established.</p>
 <div className="rx-compact-actions"><a className="rx-compact-primary" href="#design">Explore latest design ↓</a><a href="#rx-prototype">Try interactive prototype ↗</a><a href="#outcome">View evidence ↗</a></div>
 <figure className="rx-compact-hero"><Image src="/images/rx-pad-portal/december-v3-landing.webp" width={1100} height={773} priority alt="December V3 local landing preview with a branded product-led hero, order and reorder links, and grouped sidebar" /><figcaption>Latest iteration · V3 rendered local landing-page preview; illustrative product artwork, not a live screenshot.</figcaption></figure>
 </div>
 </CaseStudyWorkspace>
 <section className="shell rx-compact-chapter" id="problem" aria-labelledby="rx-problem-title">
 <p className="kicker">02 / The problem</p><h2 id="rx-problem-title">Customers could order, but the journey asked too much of them.</h2>
 <p className="rx-compact-lead">The original storefront made 20 configurations available through dense lists. Recurring questions about multi-prescriber orders, turnaround, barcodes and pad quantities revealed gaps in self-service. A later audit found duplicate homepage content and no consistent return to the public landing page.</p>
 <div className="rx-compact-pair">
 <figure className="rx-compact-figure"><Image src="/images/rx-pad-portal/selection-before.png" width={514} height={430} alt="Original product selection lists with one through ten doctor links for both formats"/><figcaption><b>Before:</b> Twenty separate links and limited visual grouping.</figcaption></figure>
 <figure className="rx-compact-figure"><Image src="/images/rx-pad-portal/selection-after.png" width={1222} height={561} alt="First modernization showing pocket and desk pad cards with grouped numbered prescriber options"/><figcaption><b>First modernization:</b> Grouped product and prescriber choices; the December cycle refined this further.</figcaption></figure>
 </div>
 <div className="rx-compact-insight"><b>Design constraint</b><p>Improve the customer-facing layer without changing the compiled 4D backend, product destinations, verification, proof generation or shared retail templates.</p></div>
 <Disclosure title="Original landing and ordering photographs" description="Four historical before-and-after screenshots"><div className="rx-compact-gallery">{originalScreens.map(s=><figure className="rx-compact-figure" key={s.file}><Image src={"/images/rx-pad-portal/"+s.file} width={s.w} height={s.h} alt={s.alt}/><figcaption>{s.title}</figcaption></figure>)}</div></Disclosure>
 </section>
 <RxResearch/>
 <RxIterations/>
 <RxFinalDesign/>
 <RxExperiencePrototype/>
 <section className="shell rx-compact-chapter" id="outcome" aria-labelledby="rx-outcome-title">
 <p className="kicker">06 / Results &amp; reflection</p><h2 id="rx-outcome-title">Measured history. Clear limits on the latest validation.</h2>
 <div className="rx-compact-result-grid"><article><p className="kicker">Original modernization</p><h3>Historical business outcomes</h3><p>New users increased 1,272% in the GA4 comparison. Orders rose from 20 in June to 30 in July. The four tracked support-question categories fell from a combined 34.8 per month to zero during the two-month follow-up.</p><p className="rx-dec-note">These are observed outcomes, not evidence that the redesign alone caused sales growth.</p></article><article><p className="kicker">December V3 candidate</p><h3>Local technical validation</h3><div className="rx-compact-mini-metrics"><div><strong>40/40</strong><small>Reported selection scenarios</small></div><div><strong>5</strong><small>Responsive widths per page</small></div><div><strong>0</strong><small>Shared templates changed</small></div></div><p className="rx-dec-note">Simulated 4D wrapper tests, not production checkout or customer usability tests.</p></article></div>
 <div className="rx-compact-insight"><b>What I learned</b><p>Ordering efficiency alone was not enough. V1 weakened the public landing page’s brand identity; V2 restored distinct page roles; V3 reduced visual density and redundant navigation. Next, establish a fresh baseline for task completion, time to select a product, navigation recovery and order conversion. Live sessions, checkout, downstream navigation and formal accessibility conformance remain to be validated.</p></div>
 <div className="rx-compact-evidence"><p className="kicker">Supporting evidence / optional deep dive</p>
 <Disclosure title="Business results and analytics" description="Original GA4 screenshots, monthly order trend and tracked support questions"><section className="analytics-section shell" id="analytics" aria-labelledby="analytics-title">
      <div className="section-intro"><p className="kicker">Post-launch evidence</p><h2 id="analytics-title">Historical GA4 acquisition after the original redesign and content expansion</h2><p>Google Analytics showed an immediate increase in discovery and site activity following the website conversion and content expansion. The 30-day snapshot recorded 4.2K active users, 4.1K new users, and 14K events.</p></div>
      <div className="analytics-evidence-grid">
        <figure className="evidence-frame analytics-primary"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>30-day acquisition snapshot</span></div><Image src="/images/rx-pad-portal/analytics-30-days.png" width={797} height={411} unoptimized alt="Google Analytics 30-day report showing 4.2 thousand active users, 14 thousand events, and 4.1 thousand new users" /><figcaption><b>Acquisition growth:</b> New users increased 1,272%, active users increased 1,224.4%, and event activity increased 639.8% compared with the previous period.</figcaption></figure>
        <figure className="evidence-frame analytics-pages"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>Prescription content visibility</span></div><Image src="/images/rx-pad-portal/analytics-page-views.png" width={294} height={386} unoptimized alt="Google Analytics page report showing increased views across California prescription pad pages" /><figcaption><b>Page-level visibility:</b> Multiple California prescription pad pages recorded substantial increases in views, supporting the content-led SEO and GEO strategy.</figcaption></figure>
        <figure className="evidence-frame analytics-trend"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>User activity trend</span></div><Image src="/images/rx-pad-portal/analytics-user-growth.png" width={801} height={417} unoptimized alt="Google Analytics user activity graph showing a sharp increase in active users during the post-launch period" /><figcaption><b>Immediate response:</b> The activity trend shows a clear post-launch rise, reaching 4.2K users over 30 days and 3.1K over seven days.</figcaption></figure>
      </div>
      <p className="analytics-caveat"><b>Measurement note:</b> These reports demonstrate increased traffic, discovery, and engagement. Because GA4 key events were not configured for completed orders, they are presented as visibility evidence rather than proof that the redesign alone caused order conversion.</p>
    </section><RxOperationalResults/></Disclosure>
 <Disclosure title="Detailed UX research, accessibility and wireframes" description="Original journey, design rationale, usability test plan, WCAG review and Figma board"><RxExperienceEvidence/><WireframeBoard file="rx-ordering" name="Prescription Pad Ordering Portal" description="Retrospective workflow board covering entry, selection, review, confirmation and recovery."/></Disclosure>
 <Disclosure title="Technical implementation and operational handoff" description="Backend boundaries, release readiness and support documentation"><div className="rx-compact-detailtext"><h3>Protected dependencies</h3><p>Existing 4D server directives, item destinations, dynamic session parameters, required form fields, pricing, production templates and proof generation were retained as implementation constraints. The December candidate changed only Rx-specific templates. The revised sidebar is not yet deployed across every downstream page.</p></div><section className="shell featured-evidence" id="rx-support-handoff" aria-labelledby="rx-handoff-title">
      <h2 id="rx-handoff-title">Rollout example · Ordering for multiple prescribers</h2>
      <p>Customer calls revealed confusion about ordering for multiple prescribers. I grouped the existing prescriber choices inside the redesigned pad selection cards so customers could scan them before starting an order. The case study documents release checks on the existing 4D order paths and zero observed questions in this category during the two-month follow-up.</p>
      <div className="featured-evidence-grid">
        <article><h3>Frontline FAQ</h3><p><strong>What should I point the customer to?</strong> Start with the pocket or desk pad format, then show them where to select their prescriber count. Escalate questions about eligibility or exceptions to the appropriate reviewer.</p></article>
        <article><h3>Readiness and follow-up</h3><p>Walk support through the revised path on mobile and desktop. Have the appropriate reviewer check wording before sharing it. Track repeat questions and report any mismatch between a selected count and the ordering destination.</p></article>
      </div>
      <p><strong>Retrospective example.</strong> I drafted this support handoff from the delivered changes and rollout evidence. It illustrates how I would brief support and compliance reviewers for a similar release.</p>
    </section><ProjectOperatingViews variant="rx" showBacklog={false}/></Disclosure>
 <Disclosure title="Growth strategy and measurement roadmap" description="Original resource-library photograph, acquisition strategy and six-month plan"><section className="growth-section shell" id="growth">
      <div className="growth-story">
        <div><p className="kicker">Growth Opportunity</p><h2>Customer calls revealed an acquisition opportunity beyond the ordering flow.</h2></div>
        <div className="story-copy"><p>Prospective customers contacted the organization after a previous prescription pad supplier stopped serving them or went out of business. I treated those conversations as voice-of-customer evidence that the category had unmet demand and that the portal could become a stronger acquisition channel.</p><p>In response, the experience expanded beyond product ordering to include practical prescription pad articles and resources. The content was structured to improve traditional search visibility and generative engine optimization, while helping customers answer compliance, ordering, and security questions before contacting support.</p><aside>Product Operations connection: customer feedback informed a growth hypothesis, which shaped the content roadmap and created a new path from discovery to order.</aside></div>
      </div>
      <figure className="evidence-frame resources-evidence"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>Articles and resources acquisition surface</span></div><Image src="/images/rx-pad-portal/resources-after.png" width={1315} height={744} alt="California prescription pad article library with searchable compliance, ordering, and security guidance" /><figcaption><b>Content-led acquisition:</b> A searchable resource library addresses high-intent questions, builds authority, and creates additional entry points into the prescription pad ordering journey.</figcaption></figure>
      <div className="growth-signals"><article><span>Signal 01</span><h3>Supplier disruption</h3><p>Inbound calls showed that healthcare customers were actively looking for a dependable replacement supplier.</p></article><article><span>Response 02</span><h3>Searchable guidance</h3><p>Practical articles expanded discoverability while helping customers understand requirements before ordering.</p></article><article><span>Result 03</span><h3>More orders observed</h3><p>Order volume increased after the website conversion, providing a directional signal that the improved experience supports growth.</p></article></div>
    </section><section className="rx-roadmap-section shell" id="roadmap" aria-labelledby="roadmap-title">
      <div className="rx-roadmap-heading">
        <div><p className="kicker">Growth roadmap and measurement plan</p><h2 id="roadmap-title">Turn the launch into a six-month product-growth program.</h2></div>
        <p>The roadmap sequences customer experience, search visibility, authority building, and conversion measurement. Status labels distinguish completed work from active optimization and future experiments.</p>
      </div>
      <ol className="rx-roadmap" aria-label="Six-month prescription pad portal growth roadmap">
        <li className="delivered"><div><span className="roadmap-status">Delivered</span><b>Weeks 1–3</b></div><h3>Measurement and technical foundation</h3><p>Established analytics visibility, search and indexing checks, and the technical SEO foundation needed to evaluate discovery.</p></li>
        <li className="delivered"><div><span className="roadmap-status">Delivered</span><b>Weeks 3–6</b></div><h3>Landing and ordering experience</h3><p>Modernized the main RX entry point, clarified product selection, preserved fulfillment logic, and launched the searchable article hub.</p></li>
        <li className="active"><div><span className="roadmap-status">In progress</span><b>Months 2–3</b></div><h3>Content and landing-page optimization</h3><p>Continue the compliance article program, monitor search performance, refine high-intent pages, and evaluate targeted California landing pages.</p></li>
        <li className="planned"><div><span className="roadmap-status">Planned</span><b>Months 3–6</b></div><h3>Authority and conversion experiments</h3><p>Test review generation, backlink outreach, paid search, and conversion improvements after reliable order-funnel tracking is available.</p></li>
      </ol>
      <div className="rx-kpi-panel">
        <div><span>Measurement focus</span><h3>Connect qualified discovery to completed orders.</h3><p>Visibility growth is already verified. The next instrumentation layer is designed to explain which acquisition and experience improvements produce business value.</p></div>
        <ul aria-label="Target growth key performance indicators">
          <li>Qualified organic traffic</li>
          <li>Search ranking and click-through rate</li>
          <li>Landing-to-order starts</li>
          <li>Completed organic orders</li>
          <li>Order conversion and abandonment</li>
          <li>Article-to-order journeys</li>
          <li>Reviews and referring domains</li>
          <li>Revenue attributed to organic search</li>
        </ul>
      </div>
    </section></Disclosure>
 </div>
 </section>
 <CaseStudyEnding capabilities={["UX Research & Interaction Design","Information Architecture","Voice of Customer","Regulated Product Operations","Legacy System Management","Measurement Strategy"]} nextNumber="03" nextTitle="Lumafi Personal Finance Platform" nextDescription="Explore a zero-to-one product, architecture and release operations case study." nextHref="/projects/hearth"/>
 <footer className="site-footer shell"><div><span className="brand-mark">A</span><strong>Andrew</strong></div><p>Professional client work · Digital experience</p><a href="#top">Back to top ↑</a></footer>
 </main>
}
