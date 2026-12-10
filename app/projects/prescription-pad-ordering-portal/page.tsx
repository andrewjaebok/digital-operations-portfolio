import type { Metadata } from "next";
import WireframeBoard from "../../components/WireframeBoard";
import Image from "../../components/PortfolioImage";
import { CaseStudyEnding, CaseStudyWorkspace } from "../../components/CaseStudyWorkspace";
import ProjectOperatingViews from "../../components/ProjectOperatingViews";
import RxOperationalResults from "../../components/RxOperationalResults";
import RxExperienceEvidence from "../../components/RxExperienceEvidence";
import RxExperiencePrototype from "../../components/RxExperiencePrototype";
import RxDecemberStudy from "../../components/RxDecemberStudy";

export const metadata: Metadata = {
  title: "Prescription Pad Ordering | UX Research & Digital Experience Optimization",
  description: "A regulated ordering transformation that modernized a legacy customer journey, preserved production logic, and supported measurable new-user growth.",
};

const caseNavigation = [
  { id: "overview", label: "Overview & impact" },
  { id: "rx-december", label: "December UX evolution" },
  { id: "assessment", label: "Original discovery" },
  { id: "rx-journey", label: "Customer journey" },
  { id: "rx-wireframes", label: "UX design" },
  { id: "rx-validation", label: "Validation" },
  { id: "rx-accessibility", label: "WCAG review" },
  { id: "rx-design-measurement", label: "Components & analytics" },
  { id: "rx-prototype", label: "Prototype" },
  { id: "rx-support-handoff", label: "Support handoff" },
  { id: "outcome", label: "Outcomes" },
  { id: "full-wireframe", label: "Full wireframe board" },
];

const changes = [
  ["Page purpose", "Product education and ordering competed on the same legacy surfaces", "A welcome-focused index and a task-focused ordering experience"],
  ["Product comparison", "Two pad formats presented through dense text and repeated links", "Distinct product cards with images, descriptions, and clear selection paths"],
  ["Prescriber selection", "Long vertical lists labeled by doctor count", "Scannable one-to-ten selection grids designed for faster comparison"],
  ["Customer guidance", "Production, compliance, and customization details were fragmented", "Requirements, security features, timing, resources, and support are surfaced in context"],
  ["Device support", "Desktop-era layouts with limited responsive behavior", "Responsive structure and accessible tap targets across screen sizes"],
  ["Operational continuity", "Business-critical 4D forms, links, and session logic", "The existing backend workflow remained intact beneath the redesigned experience"],
];

const process = [
  ["01", "Audited both customer surfaces", "Reviewed the index and first ordering page as one connected journey rather than isolated screens."],
  ["02", "Mapped customer friction", "Documented where dense content, competing actions, repeated links, and inconsistent page patterns created unnecessary effort."],
  ["03", "Defined operational constraints", "Identified the 4D tags, item URLs, forms, session logic, pricing, and production steps that could not be disrupted."],
  ["04", "Separated page responsibilities", "Positioned the index around education and trust while focusing the retail page on product and prescriber selection."],
  ["05", "Created a shared design system", "Standardized typography, spacing, color, cards, buttons, inputs, responsiveness, and accessibility behavior."],
  ["06", "Reorganized ordering information", "Grouped product formats, security features, customization, timing, resources, and support around customer decisions."],
  ["07", "Iterated through visual QA", "Removed decorative treatments that competed with the hierarchy and refined the experience toward a cleaner operational interface."],
  ["08", "Validated backend preservation", "Confirmed that the original forms, IDs, actions, scripts, 4D tags, and product destinations remained available."],
  ["09", "Extended the acquisition surface", "Added an article and resource library to answer high-intent customer questions and improve organic and AI-search visibility."],
];

export default function PrescriptionPadOrderingPortal() {
  return <main id="top" className="case-study-page rx-case-study">
    <a className="skip-link" href="#overview">Skip to case study</a>
    <CaseStudyWorkspace
      number="PROJECT 02"
      archetype="REGULATED COMMERCE"
      shortTitle="Prescription Pad Ordering"
      title="Prescription Pad Ordering: UX Research & Digital Experience Optimization"
      subtitle="Modernizing a regulated customer journey while preserving the production system behind it."
      summary="I evaluated and redesigned two connected California security prescription pad experiences, improving customer decision-making while preserving the 4D ordering logic and production processes that supported fulfillment."
      metadata={[
        { label: "Project Role", value: "Product Operations Lead" },
        { label: "Scope", value: "UX research · Interaction design · Delivery · QA · Growth" },
        { label: "Project type", value: "Regulated product and growth operations" },
        { label: "Status", value: "Delivered · Optimization ongoing" },
      ]}
      navigation={caseNavigation}
      accent="rx"
      story={[
        { label: "Discovery", copy: "A connected audit of the education and ordering surfaces revealed dense content, unclear product comparison, repeated customer questions, and fragile 4D dependencies." },
        { label: "Decision", copy: "Separate education from selection and modernize the customer layer without rebuilding the regulated ordering or production foundation." },
        { label: "Delivery", copy: "Standardized both surfaces, clarified pad and prescriber choices, preserved 20 ordering paths, and added search-focused educational content." },
        { label: "Impact", copy: "Four tracked recurring support-question categories fell to zero over two months after launch." },
      ]}
    >
      <div className="rx-new-ux-banner" aria-label="December UX evolution and evidence">
        <strong>December 2026 / Latest UX iteration</strong>
        <p>See the five provisional personas, competitive research, three design iterations and the V3 selection experience. The original photographs and historical outcomes are preserved below.</p>
        <div><a href="#rx-december">Explore December research ↗</a><a href="#rx-dec-latest">See V3 design ↗</a><a href="#rx-prototype">Try updated prototype ↗</a></div>
      </div>
      <div className="executive-summary" aria-label="Case study executive summary">
        <article><span>Problem</span><p>A legacy ordering experience made compliant product selection and guidance harder to understand.</p></article>
        <article><span>My ownership</span><p>Discovery, requirements, UX direction, implementation, QA, rollout readiness, and growth follow-through.</p></article>
        <article><span>Key decision</span><p>Modernize the customer journey without disrupting 4D ordering logic or production fulfillment.</p></article>
        <article><span>Impact · Measured</span><p>Four tracked recurring question categories fell to zero during the two-month follow-up.</p></article>
      </div>
    </CaseStudyWorkspace>

    <RxDecemberStudy />

    <section className="shell featured-evidence" aria-labelledby="rx-feedback-title">
      <h2 id="rx-feedback-title">Customer calls showed what the ordering pages needed to explain</h2>
      <p><strong>Recurring question, paraphrased from tracked support questions:</strong> Can I order for multiple prescribers? Questions on this topic averaged 5.6 per month before the change. The two-month follow-up recorded zero.</p>
      <div className="featured-evidence-grid">
        <figure>
          <Image src="/images/rx-pad-portal/selection-before.png" width={514} height={430} alt="Original ordering links listed one through ten doctors beneath each of the two pad formats" />
          <figcaption><strong>Before.</strong> Customers could order for multiple prescribers, but the counts appeared as long lists of links under each pad format.</figcaption>
        </figure>
        <figure>
          <Image src="/images/rx-pad-portal/selection-after.png" width={1222} height={561} alt="Redesigned selection page with numbered doctor buttons grouped inside pocket and desk pad cards" />
          <figcaption><strong>After.</strong> I grouped the counts inside the pocket and desk pad cards and added a prompt to choose a pad type, then the number of prescribers.</figcaption>
        </figure>
      </div>
      <p>I also surfaced production timing earlier on the landing page. Turnaround questions averaged 10 per month before the change, with zero observed during the same follow-up.</p>
      <p><strong>GA4 acquisition snapshot.</strong> The post-launch 30-day report recorded 4.1K new users, up 1,272% from the previous period. <a href="#analytics">View the acquisition reports</a>.</p>
    </section>

    <section className="shell featured-evidence" id="rx-support-handoff" aria-labelledby="rx-handoff-title">
      <h2 id="rx-handoff-title">Rollout example · Ordering for multiple prescribers</h2>
      <p>Customer calls revealed confusion about ordering for multiple prescribers. I grouped the existing prescriber choices inside the redesigned pad selection cards so customers could scan them before starting an order. The case study documents release checks on the existing 4D order paths and zero observed questions in this category during the two-month follow-up.</p>
      <div className="featured-evidence-grid">
        <article><h3>Frontline FAQ</h3><p><strong>What should I point the customer to?</strong> Start with the pocket or desk pad format, then show them where to select their prescriber count. Escalate questions about eligibility or exceptions to the appropriate reviewer.</p></article>
        <article><h3>Readiness and follow-up</h3><p>Walk support through the revised path on mobile and desktop. Have the appropriate reviewer check wording before sharing it. Track repeat questions and report any mismatch between a selected count and the ordering destination.</p></article>
      </div>
      <p><strong>Retrospective example.</strong> I drafted this support handoff from the delivered changes and rollout evidence. It illustrates how I would brief support and compliance reviewers for a similar release.</p>
    </section>

    <section className="shell rx-exp-shortcuts" aria-label="Explore new UX case study work">
      <div><p className="kicker">New UX portfolio evidence</p><h2>Explore the design, test plan, and prototype.</h2><p>These sections extend the original redesign case study using real project context, clearly labeled reconstructed diagrams, and sample interactions.</p></div>
      <nav aria-label="RX Pads UX evidence shortcuts"><a href="#rx-journey">Customer journey ↗</a><a href="#rx-wireframes">Wireframes ↗</a><a href="#rx-prototype">Interactive prototype ↗</a><a href="#rx-validation">Usability evaluation ↗</a><a href="#rx-accessibility">WCAG review ↗</a><a href="#rx-design-measurement">Analytics & components ↗</a></nav>
    </section>

    <section className="signature-visual rx-signature shell" id="regulated-workflow" aria-labelledby="rx-signature-title">
      <div className="signature-heading">
        <div><p className="kicker">Signature workflow</p><h2 id="rx-signature-title">Improve the customer layer. Preserve the operational foundation.</h2></div>
        <p>Executive impact first, with acquisition analytics, operational follow-up, and raw evidence preserved in the detailed sections below.</p>
      </div>
      <div className="rx-executive-impact" aria-label="Prescription pad ordering executive impact summary">
        <article><span>Acquisition</span><strong>+1,272%</strong><b>new users</b><p>Following the redesign and search-content program.</p></article>
        <article><span>Self-service</span><strong>100%</strong><b>reduction</b><p>Across the tracked recurring question categories that fell to zero after the change.</p></article>
        <article><span>Operational continuity</span><strong>20</strong><b>ordering paths preserved</b><p>Pocket and desk configurations for one through ten prescribers remained available.</p></article>
      </div>
      <ol className="rx-funnel" aria-label="Regulated prescription pad customer-to-production workflow">
        {["Discovery", "Product education", "Pad selection", "Prescriber configuration", "Existing compliance and ordering logic", "Production", "Fulfillment"].map((step, index) =>
          <li key={step} className={index < 4 ? "customer-layer" : "foundation-layer"}><small>{index < 4 ? "Customer layer improved" : "Operational foundation preserved"}</small><strong>{step}</strong>{index < 6 && <span aria-hidden="true">→</span>}</li>
        )}
      </ol>
    </section>

    <section className="case-cover shell real-case-cover rx-case-cover"><span className="evidence-label">Original modernization · delivered landing experience</span><Image src="/images/rx-pad-portal/index-after.png" width={1383} height={855} priority alt="Redesigned California security prescription pad landing page with clear navigation, value proposition, order actions, and trust indicators" /></section>

    <section className="ownership-section shell" id="ownership">
      <div className="ownership-column"><p className="kicker">Product Operations Ownership</p><p>I treated the redesign as a customer, acquisition, and operational system improvement, not only a visual refresh.</p><ul><li>Audited the connected customer journey</li><li>Identified usability and content gaps</li><li>Translated customer calls into market insight</li><li>Defined and prioritized requirements</li><li>Protected backend and production dependencies</li><li>Implemented, iterated, and validated the experience</li></ul></div>
      <div className="ownership-column"><p className="kicker">Business objective</p><p>Make it easier for healthcare customers to discover, understand, select, and order the correct prescription pad without rebuilding the operational foundation.</p><ul><li>Reduce decision friction</li><li>Clarify product differences</li><li>Improve trust and guidance</li><li>Increase organic and AI-search visibility</li><li>Standardize the two portal surfaces</li><li>Create a foundation for growth</li></ul></div>
    </section>

    <section className="review-section shell" id="assessment"><div><p className="kicker">Operational Assessment</p><h2>The customer journey and the fulfillment system had to be evaluated together.</h2><p>I reviewed the experience from first arrival through product selection, while documenting the technical and production dependencies behind every ordering path.</p></div><div className="review-grid"><span>Landing-page purpose</span><span>Ordering clarity</span><span>Product comparison</span><span>Prescriber selection</span><span>Compliance guidance</span><span>Production expectations</span><span>Mobile responsiveness</span><span>4D compatibility</span><span>Support and resources</span><span>Visual consistency</span></div></section>

    <section className="constraints-section shell"><div><p className="kicker">Constraints</p><h2>Modernize the product without breaking the system behind it.</h2></div><div className="constraint-list"><span>All 4D server-side tags had to remain intact</span><span>Existing item destinations and session parameters had to be preserved</span><span>Forms, IDs, actions, and JavaScript could not change</span><span>Pricing and product configurations had to remain available</span><span>Security and production information needed to remain accurate</span><span>The experience had to work within the existing customer portal structure</span></div></section>

    <section className="story-section shell two-col" id="strategy">
      <div><p className="kicker">Product Strategy</p><h2>Give each page a clearer job within the customer journey.</h2></div>
      <div className="story-copy"><p>The index was reframed around welcome, trust, product education, resources, and clear next actions. The first ordering page was organized around a focused choice: select a pad format, then select the number of prescribers.</p><p>This separation created a more understandable journey while keeping the existing ordering destinations and fulfillment workflow unchanged.</p><aside>Product principle: simplify the customer&apos;s decision without creating new operational complexity.</aside></div>
    </section>

    <section className="before-section shell rx-before-section" id="baseline">
      <div className="section-intro"><p className="kicker">Baseline</p><h2>A functional ordering system with unnecessary customer effort.</h2><p>The original pages contained the required products and information, but visual hierarchy, page purpose, comparison, and responsiveness were limited.</p></div>
      <div className="evidence-pair">
        <figure className="evidence-frame"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>Original index and quick-order page</span></div><Image src="/images/rx-pad-portal/index-before.png" width={1500} height={889} alt="Original security prescription pad index with dense columns, small text, and ordering controls" /><figcaption><b>Index baseline:</b> Product education, pricing, ordering controls, contact information, and custom-layout guidance competed within one dense desktop-first interface.</figcaption></figure>
        <figure className="evidence-frame"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>Original retail selection page</span></div><Image src="/images/rx-pad-portal/order-before.png" width={1502} height={888} alt="Original prescription pad retail page with long lists of doctor-count links and large unused areas" /><figcaption><b>Ordering baseline:</b> Pocket and desk formats were available, but the repeated vertical link lists and limited hierarchy made comparison and selection feel dated.</figcaption></figure>
      </div>
      <div className="pain-grid"><div><strong>01</strong><span>Customer friction</span><p>Dense layouts and repeated options made customers work harder to understand the available products and next step.</p></div><div><strong>02</strong><span>Operational risk</span><p>Any redesign had to protect the server-side logic, product mapping, session behavior, and production workflow.</p></div><div><strong>03</strong><span>Maintenance friction</span><p>Two visually different pages made it harder to deliver a consistent experience and manage future updates.</p></div></div>
    </section>

    <section className="solution-section shell rx-solution-section" id="solution">
      <div className="section-intro light"><p className="kicker">Execution</p><h2>A connected experience built around customer decisions.</h2><p>The redesigned surfaces share one visual system while serving different parts of the journey: learn and build confidence, then choose and order.</p></div>
      <div className="evidence-pair rx-after-pair">
        <figure className="evidence-frame after-evidence"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>Welcome and product education</span></div><Image src="/images/rx-pad-portal/index-after.png" width={1383} height={855} alt="Redesigned prescription pad landing page with a focused headline, order actions, trust indicators, and organized content" /><figcaption><b>Landing experience:</b> A clearer value proposition, visible production timing, trust indicators, resources, and an intentional order path establish confidence before selection.</figcaption></figure>
        <figure className="evidence-frame after-evidence"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>Focused ordering experience</span></div><Image src="/images/rx-pad-portal/order-after.png" width={1225} height={788} alt="Redesigned prescription pad ordering page with product guidance, quick order choices, and security information" /><figcaption><b>Ordering experience:</b> Product guidance, security details, and quick selection options are organized around the task customers came to complete.</figcaption></figure>
      </div>
      <figure className="evidence-frame selection-evidence"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>Product and prescriber selection</span></div><Image src="/images/rx-pad-portal/selection-after.png" width={1222} height={561} alt="Redesigned pocket and desk prescription pad selection cards with one-to-ten prescriber options" /><figcaption><b>Selection model:</b> Pocket and desk pads can be compared side by side, with one-to-ten prescriber destinations presented as consistent, accessible controls.</figcaption></figure>
      <div className="feature-grid">
        <article><span>01</span><h3>Purposeful landing</h3><p>Build trust, explain the product, and direct customers toward the right next action.</p></article>
        <article><span>02</span><h3>Guided selection</h3><p>Separate pad format from prescriber count so customers can make one decision at a time.</p></article>
        <article><span>20</span><h3>Paths preserved</h3><p>Maintain all pocket and desk configurations for one through ten prescribers.</p></article>
        <article><span>4D</span><h3>Backend continuity</h3><p>Modernize the interface while retaining the existing server-side ordering foundation.</p></article>
      </div>
    </section>

    <RxExperienceEvidence />
    <WireframeBoard file="rx-ordering" name="Prescription Pad Ordering Portal" description="Follow the order from entry and prescriber selection through review, confirmation, and recovery. The board documents the workflow retrospectively." />
    <RxExperiencePrototype />

    <section className="growth-section shell" id="growth">
      <div className="growth-story">
        <div><p className="kicker">Growth Opportunity</p><h2>Customer calls revealed an acquisition opportunity beyond the ordering flow.</h2></div>
        <div className="story-copy"><p>Prospective customers contacted the organization after a previous prescription pad supplier stopped serving them or went out of business. I treated those conversations as voice-of-customer evidence that the category had unmet demand and that the portal could become a stronger acquisition channel.</p><p>In response, the experience expanded beyond product ordering to include practical prescription pad articles and resources. The content was structured to improve traditional search visibility and generative engine optimization, while helping customers answer compliance, ordering, and security questions before contacting support.</p><aside>Product Operations connection: customer feedback informed a growth hypothesis, which shaped the content roadmap and created a new path from discovery to order.</aside></div>
      </div>
      <figure className="evidence-frame resources-evidence"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>Articles and resources acquisition surface</span></div><Image src="/images/rx-pad-portal/resources-after.png" width={1315} height={744} alt="California prescription pad article library with searchable compliance, ordering, and security guidance" /><figcaption><b>Content-led acquisition:</b> A searchable resource library addresses high-intent questions, builds authority, and creates additional entry points into the prescription pad ordering journey.</figcaption></figure>
      <div className="growth-signals"><article><span>Signal 01</span><h3>Supplier disruption</h3><p>Inbound calls showed that healthcare customers were actively looking for a dependable replacement supplier.</p></article><article><span>Response 02</span><h3>Searchable guidance</h3><p>Practical articles expanded discoverability while helping customers understand requirements before ordering.</p></article><article><span>Result 03</span><h3>More orders observed</h3><p>Order volume increased after the website conversion, providing a directional signal that the improved experience supports growth.</p></article></div>
    </section>

    <section className="analytics-section shell" id="analytics" aria-labelledby="analytics-title">
      <div className="section-intro"><p className="kicker">Post-launch evidence</p><h2 id="analytics-title">Historical GA4 acquisition after the original redesign and content expansion</h2><p>Google Analytics showed an immediate increase in discovery and site activity following the website conversion and content expansion. The 30-day snapshot recorded 4.2K active users, 4.1K new users, and 14K events.</p></div>
      <div className="analytics-evidence-grid">
        <figure className="evidence-frame analytics-primary"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>30-day acquisition snapshot</span></div><Image src="/images/rx-pad-portal/analytics-30-days.png" width={797} height={411} unoptimized alt="Google Analytics 30-day report showing 4.2 thousand active users, 14 thousand events, and 4.1 thousand new users" /><figcaption><b>Acquisition growth:</b> New users increased 1,272%, active users increased 1,224.4%, and event activity increased 639.8% compared with the previous period.</figcaption></figure>
        <figure className="evidence-frame analytics-pages"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>Prescription content visibility</span></div><Image src="/images/rx-pad-portal/analytics-page-views.png" width={294} height={386} unoptimized alt="Google Analytics page report showing increased views across California prescription pad pages" /><figcaption><b>Page-level visibility:</b> Multiple California prescription pad pages recorded substantial increases in views, supporting the content-led SEO and GEO strategy.</figcaption></figure>
        <figure className="evidence-frame analytics-trend"><div className="browser-bar" aria-hidden="true"><i/><i/><i/><span>User activity trend</span></div><Image src="/images/rx-pad-portal/analytics-user-growth.png" width={801} height={417} unoptimized alt="Google Analytics user activity graph showing a sharp increase in active users during the post-launch period" /><figcaption><b>Immediate response:</b> The activity trend shows a clear post-launch rise, reaching 4.2K users over 30 days and 3.1K over seven days.</figcaption></figure>
      </div>
      <p className="analytics-caveat"><b>Measurement note:</b> These reports demonstrate increased traffic, discovery, and engagement. Because GA4 key events were not configured for completed orders, they are presented as visibility evidence rather than proof that the redesign alone caused order conversion.</p>
    </section>

    <RxOperationalResults />

    <section className="comparison-section shell" id="results">
      <div className="section-intro"><p className="kicker">What changed</p><h2>From legacy catalog pages to a managed product experience.</h2></div>
      <div className="comparison-table" role="table" aria-label="Prescription pad portal before and after comparison">
        <div className="comparison-row header-row" role="row"><span role="columnheader">Experience</span><span role="columnheader">Before</span><span role="columnheader">After</span></div>
        {changes.map(([area,before,after]) => <div className="comparison-row" role="row" key={area}><strong role="rowheader">{area}</strong><span role="cell">{before}</span><span role="cell">{after}</span></div>)}
      </div>
    </section>

    <section className="senior-ops-section shell" id="leadership">
      <div className="senior-ops-heading"><div><p className="kicker">Manager-level ownership</p><h2>Balance growth, compliance, usability, and operational continuity.</h2></div><p>The work was managed as a regulated digital product and acquisition channel, with decisions spanning customer experience, backend compatibility, content strategy, launch readiness, and measurement.</p></div>
      <div className="senior-ops-grid">
        <article><span>Decision and tradeoff</span><h3>Simplify the journey without rebuilding fulfillment.</h3><p>I separated education from ordering and standardized the two surfaces while preserving 4D tags, item destinations, pricing, forms, session behavior, and production dependencies.</p></article>
        <article><span>Stakeholder alignment</span><h3>Translate multiple needs into one scope.</h3><p>Customer questions, support needs, compliance guidance, production requirements, and platform constraints informed the prioritized experience and content roadmap.</p></article>
        <article><span>Launch and change</span><h3>Protect every business-critical path.</h3><p>Product links, prescriber options, forms, server-side logic, security guidance, responsive behavior, and resource entry points were validated before release.</p></article>
        <article><span>Growth roadmap</span><h3>Sequence acquisition work beyond launch.</h3><p>I separated delivered foundations from active optimization and planned experiments, creating a measurable path from search visibility to completed orders.</p></article>
      </div>
    </section>

    <section className="timeline-section product-process shell" id="process"><div className="section-intro"><p className="kicker">Product Operations Process</p><h2>From operational audit to validated customer experience.</h2></div><ol>{process.map(([number,title,why]) => <li key={number}><b>{number}</b><span>{title}</span><p>{why}</p></li>)}</ol></section>

    <ProjectOperatingViews variant="rx" showBacklog={false} />

    <section className="impact-section shell" id="outcome">
      <p className="kicker">Outcome</p>
      <h2>Original modernization: a clearer ordering capability and a path for organic growth.</h2>
      <div className="impact-grid"><div><strong>Zero</strong><span>Observed contacts in four tracked question categories during the two-month follow-up</span></div><div><strong>+50%</strong><span>Observed order increase from June to July</span></div><div><strong>+1,272%</strong><span>GA4 new users following redesign and content</span></div></div>
      <div className="outcome-columns"><article><h3>Customer experience</h3><ul><li>Clearer page purpose and next steps</li><li>Easier product comparison</li><li>More scannable prescriber selection</li><li>Improved responsive behavior</li></ul></article><article><h3>Operational outcomes</h3><ul><li>Existing order destinations preserved</li><li>Production workflow left unchanged</li><li>Customer calls captured as market insight</li><li>Lower-risk modernization approach</li></ul></article><article><h3>Growth foundation</h3><ul><li>SEO and GEO resource library</li><li>More entry points for high-intent customers</li><li>Observed increase in orders after launch</li><li>Clearer basis for future optimization</li></ul></article></div>
      <p className="impact-note">New users increased 1,272% compared with the previous reporting period. Prescription-page orders rose 50% from 20 in June to 30 in July, the highest count in the five-month series. The four tracked recurring-question categories declined 100%, from a combined baseline of 34.8 per month to zero during the two-month follow-up. Because completed-order events and a formal attribution model were not available, the order trend is presented as an observed signal rather than a sole-cause claim. The question result applies only to the four tracked categories.</p>
    </section>

    <section className="rx-roadmap-section shell" id="roadmap" aria-labelledby="roadmap-title">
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
    </section>

    <CaseStudyEnding
      capabilities={["UX Research & Interaction Design", "Information Architecture", "Voice of Customer", "Regulated Product Operations", "Legacy System Management", "Measurement Strategy"]}
      nextNumber="03"
      nextTitle="Lumafi Personal Finance Platform"
      nextDescription="Move from an established regulated workflow into zero-to-one product strategy, architecture, and release operations."
      nextHref="/projects/hearth"
    />
    <footer className="site-footer shell"><div><span className="brand-mark">A</span><strong>Andrew</strong></div><p>Professional client work · Product operations</p><a href="#top">Back to top ↑</a></footer>
  </main>;
}
