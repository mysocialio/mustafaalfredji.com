# What We Sell, and How the Money Is Structured

**Compiled:** 1 August 2026
**Scope:** Mustafa Alfredji (person), Elite Standard, MySocial, MySocial VIP
**Sources:** this repo's page content, `mysocial-website` source, live Stripe catalogue, live RevenueCat catalogue, and the July 2026 strategy corpus in `~/Downloads/`

Every price in this document carries a status:

| Status | Meaning |
|---|---|
| **LIVE** | Verified in a billing system or in shipped site content |
| **BUILT, NOT SELLING** | Page and price exist; checkout is a placeholder |
| **CONFIGURED** | Exists in Stripe/RevenueCat but not yet exposed to buyers |
| **STRATEGY** | Documented intent only — no page, no checkout |

---

# 1. The shape of the whole thing

Four commercial engines, one person underneath them:

```text
                              MUSTAFA
              Trust, proof, distribution, premium access
                                 │
    ┌────────────────┬───────────┴───────────┬────────────────┐
    │                │                       │                │
WORK WITH        ELITE STANDARD          MYSOCIAL        MYSOCIAL VIP
MUSTAFA          The person              Social memory   Creator products
(services)       (subscription)          (subscription)  (studio)

Private Elite    App: Free/Pro/Lifetime  Creator tiers   Product Blueprint
Brand & Growth   Elite Body Protocol     Web tiers       Digital Launch
AI Transform.    Assessment (free)       MCP access      Technology Studio
Advisory         Future: Circle, book    Agency plans
Speaking
```

The connective logic — the reason this is one business and not four — is a single repeated pattern:

> Mustafa sees what is actually happening, identifies the hidden constraint, and builds the standard or system required to move forward.

Elite Standard applies that to the person. MySocial applies it to social intelligence. MySocial VIP applies it to creator ownership. AI Transformation applies it to the business. The strategy corpus calls this a **judgment brand**, not a subject-matter brand — which is what licenses a portfolio this broad without it reading as unfocused.

**The governing sales rule**, inherited from the social-growth spec and enforced in the codebase: *never present everything as one offer.* Strategy is Mustafa. Memory is MySocial. Digital products let people move alone. VIP is for established creators. Four different buyers, four different doors.

---

# 2. The revenue model in one view

Money arrives through five structurally different mechanisms. This is the actual monetisation architecture:

| # | Mechanism | Who owns it | Price band | Margin shape | Role in the system |
|---|---|---|---|---|---|
| 1 | **Free / lead magnets** | Mustafa | $0 | Cost centre | Segment intent, capture email, prove competence |
| 2 | **Self-serve digital products** | Mustafa | $49–$149 | ~100% | Monetise the audience that will never book a call |
| 3 | **Subscription software** | Elite Standard, MySocial | $12.99–$799/mo | High, recurring | Compounding revenue + switching cost |
| 4 | **Premium human services** | Mustafa | $1,500–$100,000+ | Time-bound, high ticket | Cash now, case studies, reusable components |
| 5 | **Studio / equity-shaped** | MySocial VIP | $7,500–$100,000+ | Project or partnership | Turn other people's audiences into owned products |

The intended flow between them: **content → free tool → cheap product → subscription → premium access.** Services fund the product companies; product companies make the services credible. The explicit guardrail in the strategy is *do not let services consume the product companies* — services exist to generate cash, insight, case studies and reusable systems, not to become the business.

---

# 3. Layer 1 — Free (the segmentation layer)

| Offer | Where | Status | Job |
|---|---|---|---|
| **The Hook Framework** | `/hooks` | LIVE | Full hook → tension → payoff framework, 10 patterns with sourced evidence, plus a copy-ready AI export. No email gate. The canonical pillar page and upgrade path into the Hook Vault. |
| **Find What Fits** (pattern router) | `/pattern` | LIVE (interim) | Six named problems, each routing to its antidote. Placeholder for a nine-question diagnostic. |
| **The application** | `/apply` | LIVE | Three-step form: intent → stage → brief. This is the single funnel entry for every premium offer. |
| **Personal Standards Assessment** | elitestandard.ai | STRATEGY | Free archetype-based assessment; headline result is a shadow/aspirational identity, scores as supporting detail. Phase 1 build. |
| **MySocial Free** | mysocial.io | LIVE | Basic analytics, SmartLinks, limited brand discovery, 1 linked account. |
| **Elite Standard Free** | elitestandard.ai | STRATEGY | Limited Today, standards, check-in, memory, Elite Agent usage. |

Design note worth preserving: `/apply` is built around the finding that completion is killed by the effort of the *first* question, not the number of questions. Steps 1 and 2 are one tap each; only step 3 asks for typing. Deep links (`?intent=…`) pre-answer step 1 — those slugs are a contract the rest of the site depends on.

---

# 4. Layer 2 — Self-serve digital products

## 4a. The creator storefront (`/products`)

Five products, all **BUILT, NOT SELLING** — pages are complete, prices are set, and every `checkout.href` is still `'#'`.

| Product | Price | What it is |
|---|---:|---|
| **The Brand Doctrine System** | $149 | Guided AI experience that generates a 14-document brand doctrine stack — audience psychology, hidden desires, shame stories, voice, power words, hooks — compiled into a master context file for Claude/ChatGPT. The flagship; the OS the others plug into. |
| **The Short-Form System** | $129 | Complete short-form video course: viral structure, hooks, scripting, equipment, batching, editing, publishing, repurposing, views→business. |
| **The Threads Growth System** | $59 | Custom GPT for Meta's Threads (renamed from Viral Threads GPT, 2026-08 — a competitor owned the old name). Two modes: grow followers, drive leads. |
| **The Hook Vault** | $49 | Hook library organised by the reaction earned (curiosity, tension, recognition, proof), plus patterns, post structures, and a usage system. |
| **The Social Media Blueprint** | $79 | Four decisions made once: platforms, topics, formats, path to business. |

Positioning line for the storefront: *"Not every stage needs a strategist."* Each page carries a price above the CTA, a ✓ "what you get" list, one-time-payment framing, lifetime access including updates, and a cross-sell strip.

The catalog (`src/features/products/catalog.ts`) is the only file that knows about every product — each product folder is otherwise self-contained.

## 4b. The standards lane (deliberately separate)

| Product | Price | Where | Status |
|---|---:|---|---|
| **Elite Body Protocol** | $99 launch ($149–$199 standard) | `/elite-body` | BUILT, NOT SELLING |

Twelve years of training as one system: exact weekly schedule, full exercise library at beginner/intermediate/pro, form and plateau tips, fast nutrition, the actual supplements and gear.

**This separation is intentional and load-bearing.** Elite Body sits off the `/products` index, carries no breadcrumb and no cross-sell, because the buyer arrives from fitness content and nothing on the page should point them at creator products. Different audience, different lane.

## 4c. Planned but unbuilt

| Product | Price | Owner |
|---|---:|---|
| Shame Story Audit workbook | $29–$49 | Elite Standard |
| Elite Reset (7/14-day) | Free–$49 | Elite Standard |
| Standards Journal | $29–$79 | Elite Standard |
| Brand Diagnostic | $499–$1,500 | Mustafa |
| The Elite Standard Book | — | Elite Standard |

Explicitly considered and **rejected** for now: "The Rebuild" course and a paid Late-Night Letters newsletter.

---

# 5. Layer 3 — Subscription software

## 5a. Elite Standard — the personal performance OS

> **The personal AI operating system for people done living randomly.** Enemy: random living.

Product surface: **Today** (what matters now), **Momentum** (prioritised action against a North Star), **the "+" input** (fast context capture), **Standards** (identity, values, boundaries, memory), **Circle** (relationships, environment, accountability), **Elite Agent** (context-aware guidance).

Primary audience: ambitious, emotionally aware women who know they are capable of more but are tired of living below their own standards.

| Plan | Price | Status |
|---|---:|---|
| Free | $0 | STRATEGY |
| Pro Monthly | $12.99/mo | CONFIGURED — RevenueCat package `$rc_monthly` exists, store price not yet attached |
| Pro Annual | $79.99/yr | CONFIGURED — `$rc_annual` |
| Founding Standard Lifetime | $199, first 50 users | CONFIGURED — `$rc_lifetime` |

The RevenueCat project `Elite` has exactly the three packages the strategy calls for (monthly / yearly / lifetime), all active, with no store prices attached yet. The billing rails are laid; the catalogue is empty.

Annual is the *recommended* plan by design — positioned as "a year of living by design, not reaction." Lifetime is framed as founding-member status, not a discount.

## 5b. MySocial — social memory for AI

> **Give AI your social memory.** / *Bring your AI. MySocial brings the memory.*

The thesis: the customer already has ChatGPT, Claude or Gemini. MySocial supplies the thing those models lack — a structured, longitudinal memory of the customer's own social presence, exposed over MCP. **The intelligence graph** has seven layers: Social Memory (what happened), Audience Intelligence (who responded and why), Idea Memory (what could happen next), Brand Memory (how they think and speak), Universe Intelligence (what's happening outside their archive), MCP Access, and Opportunity Intelligence (who to work with).

Pricing doctrine: **"Full intelligence. Different memory size."** Tiers gate volume, not capability. MCP is included in every plan.

**This is where the pricing story is most fragmented — three different ladders exist simultaneously:**

**(i) LIVE — what the website sells today** (mobile-first, billed by Apple/Google):

| Plan | Price |
|---|---:|
| Free | $0 forever — basic analytics, SmartLinks, limited brand discovery, 1 linked account |
| Premium | **$29/mo** or **$199/yr** — unlimited analytics, 20M+ brands and 200M+ contacts, campaign reports, media kit, AI Content Studio, unlimited accounts, priority support |

RevenueCat confirms: the offering flagged `is_current` is `pro` (the 2021 legacy ladder, weekly/monthly/annual). The `pro_v2` offering carries the `$29`/`$199` SKUs. Discount offerings `pro_20off` and `pro_v2_33off` also sit active.

**(ii) CONFIGURED — the web/Stripe tier ladder, live in Stripe but not exposed:**

| Tier | Monthly | Annual | Capacity |
|---|---:|---:|---|
| **Creator Memory** | $49 | $490 | 100 posts tracked, 25k comments embedded, transcription, daily refresh, MCP |
| **Creator Pro** | $99 | $990 | 300 posts, 100k comments |
| **Creator Intelligence** | $299 | $2,990 | 1,000 posts, 500k comments, advanced audience memory, higher MCP/API throughput |
| **Studio** | $799 | $7,990 | 3,000 posts, 1–2M comments, 5 workspaces, team seats, high MCP/API usage |

All eight prices are live in Stripe (livemode, active, `tier_*` lookup keys, `app: mysocial-connect`). RevenueCat carries them as offering `tiers_v1` — "Creator tiers (2026 packaging)" — with the note: *"Web/Stripe tier ladder. Not current - the live app keeps selling the pro offering."*

**(iii) STRATEGY — the July 2026 doc's ladder:**

| Plan | Price | Buyer |
|---|---:|---|
| Creator | $20/mo | Serious solo creator |
| Power Creator | $60/mo | High-output creator |
| Intelligence Expansion | $299/mo | Established creator, brand or small team |
| Growth Team | $799/mo | High-output team |
| Agency | $2,000+/mo | Multi-client agency |

Note the convergence at the top ($299 and $799 are identical across (ii) and (iii)) and the divergence at the bottom: the built ladder entered at $49/$99, the strategy at $20/$60. The strategy's $2,000+ Agency tier has no Stripe equivalent yet.

**The moat**, as documented: first-party data, longitudinal context, workflow ownership, and switching cost that compounds on a timeline — channels connect day 1, ideas accumulate by week 2, workflow activates by month 1, external AI depends on it by month 3, and it becomes the social operating layer by month 6. *"MySocial is not a dashboard the customer checks. It is memory their AI depends on."*

**Legacy still active in Stripe:** Klipster AI Creator/Team credit plans and "Mysocial Ultra + 400 iMagic Credits" ($99/mo). Dormant product lines, not part of current packaging.

---

# 6. Layer 4 — Premium human services (Work with Mustafa)

This is the highest-margin, highest-signal layer, and the one the site currently under-serves. Four service lines:

## 6a. Private Elite Implementation — *implement the Elite Standard system privately with Mustafa*

| Offer | Price | Duration |
|---|---:|---|
| Private Performance Intensive | $1,500 | — |
| Private Elite Implementation | $7,500–$15,000 | 8–12 weeks |
| Ongoing Private Advisory | From $5,000/mo | — |

Elite Standard supplies the methodology; Mustafa supplies the premium human relationship. **A deliberate decision was taken not to build a `/private` sales page** — premium human offers are handled ad hoc: interested people make contact and get a custom offer if it fits.

## 6b. Brand and Social Growth — *build a personal brand that earns attention, trust, leads and customers*

| Offer | Price |
|---|---:|
| Brand Diagnostic | $499–$1,500 |
| Brand and Growth Intensive | $3,000–$7,500 |
| Private Brand Implementation | $10,000–$25,000 |
| Executive or Company Workshop | $5,000–$20,000 |

Site expression: `/social-growth` and the **Social Growth Blueprint** at `/social-growth/blueprint` — a done-with-you strategy built on the client's actual data. Deliverables: positioning, audience intelligence, content gaps, channel strategy, market opportunities, creator/influencer opportunities, product ideas, monetisation roadmap, 90-day execution plan. Gated by application, "qualified applications only · limited capacity." Four audience doors underneath: creators, founders, brands, agencies.

Deliberate distinction: the **Social Media Blueprint** ($79 product) is the self-serve version; the **Social Growth Blueprint** (application) is the done-with-you service. Same idea, two altitudes, different pages.

## 6c. AI Transformation and Systems — *I help businesses rebuild for the age of AI*

Internal identity: **just-in-time AI operator**. Ideal client: an owner-led B2B business with real revenue, fragmented knowledge, repeated manual work, and a leader who knows AI matters but doesn't know what the right system is.

| Offer | Price | Duration |
|---|---:|---|
| AI Opportunity and Systems Blueprint | $3,000–$7,500 | 1–2 weeks |
| AI Transformation Sprint | $10,000–$35,000 | 4–8 weeks |
| Custom AI Product or Internal System | $25,000–$100,000+ | — |
| Embedded AI Transformation Partner | $5,000–$15,000/mo | — |

Capabilities sold: AI opportunity diagnosis, context engineering, MCP architecture, agent skills, prompt/instruction systems, workflow automation, product development, business redesign.

The sequencing rule is the product: **diagnose before you automate.** The Blueprint is the only entry point; implementation offers appear only after the diagnosis process is understood. Reference case: Bureca — a B2B full-solution supplier where the work spanned commercial model, market position, website-as-growth-channel, supplier-product extraction, pricing control, SEO and lead systems.

Sacrifices that protect the category: not generic automation freelancing, not hourly technical support, not a cheap no-code agency, not a chatbot package, not workshops without implementation.

Site expression: `/ai` and `/ai/blueprint`, both LIVE as launch stubs.

## 6d. Founder and Strategic Advisory

| Offer | Price |
|---|---:|
| Strategic Intensive | $3,000–$7,500 |
| Monthly Advisory | $5,000–$12,000/mo |
| Embedded / board-level | Custom |

The difference from AI Transformation: that engagement is built around a specific operational or product change; advisory is ongoing access to judgment across the whole business.

## 6e. Speaking and workshops

| Engagement | Price |
|---|---:|
| Virtual session | $2,500–$7,500 |
| In-person workshop | $5,000–$20,000 |
| Keynote | Custom |

---

# 7. Layer 5 — MySocial VIP (the studio)

> **You built the audience. We help you build what they already want to buy.**

Category: creator product studio. Ideal client: an established creator with meaningful attention, audience trust, repeated demand, a clear territory, and no strong owned product.

| Offer | Price |
|---|---:|
| Product Blueprint | $7,500 |
| Digital Product Launch | $15,000–$30,000 |
| Technology Product Studio | $35,000–$100,000+ |

Commercial structures offered: fixed project fee, selected partnerships, or a custom structure for larger software products — i.e. this line can take equity-shaped upside, unlike the service lines.

What makes it defensible: the evidence model runs on MySocial's own data — Social Memory → Audience Intelligence → Universe Intelligence → Opportunity Intelligence. The pitch isn't "we can build products," it's "we can prove what your audience will buy before we build it."

Separation rule: **VIP serves creators and audience-led brands; AI Transformation serves B2B businesses with operational constraints.** Two studios, never merged.

Site expression: `/social-growth/vip`, LIVE as a launch stub, application-gated.

---

# 8. The complete price map

Sorted by price, across all engines:

| Offer | Owner | Price | Status |
|---|---|---:|---|
| Hook Framework, pattern router, assessment | Mustafa / ES | Free | LIVE / STRATEGY |
| MySocial Free · Elite Standard Free | MySocial / ES | $0 | LIVE / STRATEGY |
| Elite Standard Pro Monthly | Elite Standard | $12.99/mo | CONFIGURED |
| MySocial Premium (app) | MySocial | $29/mo · $199/yr | **LIVE** |
| The Hook Vault | Mustafa | $49 | BUILT |
| MySocial Creator Memory | MySocial | $49/mo · $490/yr | CONFIGURED |
| The Threads Growth System | Mustafa | $59 | BUILT |
| The Social Media Blueprint | Mustafa | $79 | BUILT |
| Elite Standard Pro Annual | Elite Standard | $79.99/yr | CONFIGURED |
| Elite Body Protocol | Elite Standard | $99 launch → $149–199 | BUILT |
| MySocial Creator Pro | MySocial | $99/mo · $990/yr | CONFIGURED |
| The Short-Form System | Mustafa | $129 | BUILT |
| The Brand Doctrine System | Mustafa | $149 | BUILT |
| Founding Standard Lifetime | Elite Standard | $199 (first 50) | CONFIGURED |
| MySocial Creator Intelligence | MySocial | $299/mo · $2,990/yr | CONFIGURED |
| Elite Body Cohort | Elite Standard | $499–$1,500 | STRATEGY |
| Brand Diagnostic | Mustafa | $499–$1,500 | STRATEGY |
| MySocial Studio | MySocial | $799/mo · $7,990/yr | CONFIGURED |
| Private Performance Intensive | Mustafa | $1,500 | STRATEGY |
| Virtual workshop | Mustafa | $2,500–$7,500 | STRATEGY |
| Brand and Growth Intensive | Mustafa | $3,000–$7,500 | STRATEGY |
| AI Systems Blueprint | Mustafa | $3,000–$7,500 | Page LIVE, price unlisted |
| Strategic Intensive | Mustafa | $3,000–$7,500 | STRATEGY |
| Ongoing Private Advisory | Mustafa | From $5,000/mo | STRATEGY |
| Monthly Founder Advisory | Mustafa | $5,000–$12,000/mo | STRATEGY |
| Embedded AI Partner | Mustafa | $5,000–$15,000/mo | STRATEGY |
| In-person workshop | Mustafa | $5,000–$20,000 | STRATEGY |
| Private Elite Implementation | Mustafa | $7,500–$15,000 | STRATEGY |
| MySocial VIP Product Blueprint | MySocial VIP | $7,500 | Page LIVE, price unlisted |
| Private Brand Implementation | Mustafa | $10,000–$25,000 | STRATEGY |
| AI Transformation Sprint | Mustafa | $10,000–$35,000 | Page LIVE, price unlisted |
| VIP Digital Product Launch | MySocial VIP | $15,000–$30,000 | STRATEGY |
| Custom AI Product or System | Mustafa | $25,000–$100,000+ | Page LIVE, price unlisted |
| VIP Technology Product | MySocial VIP | $35,000–$100,000+ | STRATEGY |

The ladder spans **$0 to $100,000+** — roughly five orders of magnitude, held together by the judgment-brand thesis rather than by a single category.

---

# 9. How each thing is structured internally

## Digital products
One-time payment, instant access, lifetime updates. Every page runs the same shell: tagline → price → CTA → ✓ includes list → note → prose body (problem, what's inside, how to use it, who it's for) → cross-sell strip. One price, one action, one receipt.

## Subscriptions
Free tier for activation, monthly for flexibility, annual as the recommended plan, lifetime as founding-member status. Gating is on **capacity, not capability** — every MySocial tier gets full intelligence and MCP; the tiers differ by how much memory they hold.

## Services
Every service line is a **ladder that starts with a paid diagnosis**: Blueprint → Sprint → Custom Build → Embedded Retainer. Never a proposal for implementation before a paid diagnostic. All entry is application-gated through `/apply` — one form, intent-routed, personally reviewed, two-business-day reply, no automated sales sequence.

## Studio
Blueprint → build → launch, with commercial structure negotiable (fee, partnership, or custom for larger software). Evidence comes from MySocial data before the build, which is what separates it from a generic dev shop.

## Customer journeys the architecture is designed to produce

```text
Personal:   content → Elite Standard → paid sub → Private Elite Implementation
Creator:    content → MySocial free → $29 (or tier) → Intelligence → Team/Agency/VIP
B2B:        LinkedIn/referral → AI Systems Blueprint → Sprint → custom build/embedded
Established: creator follows → VIP Blueprint → digital or tech product → own distribution
```

## Channel assignment (portfolio, not per-site)

- **mysocial.io** — volume engine: free tools, calculators, benchmarks, programmatic platform content.
- **elitestandard.ai** — same motion in the standards/body/performance lane.
- **mustafaalfredji.com** — authority and AI-citation engine, *not* volume: bylined original studies, named frameworks on canonical URLs, receipts and teardowns, and the store. Everything cross-links down to the two SaaS domains.

Before writing content for this repo: if it's a tool, template utility, or head-term platform how-to, it belongs on MySocial instead.

## Proof assets carried across all pages
50K+ creators powered by MySocial · 31B+ monthly views across their channels · 24M+ quarterly views on own content · 2 technology companies founded · building creator businesses since age 15 (250 creators, 70M monthly views, $10K+/mo before turning 16) · brand work including Nike, Converse, McDonald's, L'Oréal, Domino's, TV4, Eton, NOCCO, Boohoo, Momondo · backed by named angels and Fast Track Capital.

---

# 10. Gaps and contradictions worth resolving

Found while reconciling the strategy corpus against what is actually shipped and actually billable.

**1. Nothing on mustafaalfredji.com is purchasable.** All six product pages carry `checkout.href: '#'`. Six finished pages, $564 of catalogue, zero payment links. This is the single largest gap between built and earning.

**2. MySocial has three live pricing stories.** The website sells $29/$199 (mobile IAP). Stripe holds a fully-priced $49/$99/$299/$799 web ladder that no buyer can see. The strategy doc specifies a third ladder ($20/$60/$299/$799/$2,000+). Whichever is correct, two of the three are now misinformation — the risk is a prospect reading one number and being billed another.

**3. `UNIGNORABLE` is a broken link.** It is sold at $199 in the homepage arsenal, offered again in the homepage doors section, and routed to from `/pattern` — but `/social-growth/products/unignorable` does not exist as a route. Three separate entry points lead to a 404.

**4. Elite Body Protocol has two homes.** It is built at `/elite-body` with a $99 checkout, while the homepage links `eliteBody` to `https://elitestandard.ai/body`. One product, two canonical URLs, and the price only exists on one of them.

**5. The Standards Reset is priced inconsistently.** The homepage and `/rebuild` sell it at $99; the Elite Standard strategy specifies "Elite Reset" at Free–$49. Different name, different price, same slot.

**6. The highest-ticket offers have no pages.** `/brand`, `/advisory` and `/speaking` are called for in the domain architecture and none exist. `/start` now ships as the link-in-bio founder storefront (four paths + priced products + Apply). Everything from $1,500 to $100,000+ still routes through a generic `/apply` with no page explaining what is being bought or what it costs. (`/private` is a deliberate exception — that decision was made and should stand.)

**7. Service prices are invisible site-wide.** `/ai`, `/ai/blueprint`, `/social-growth/blueprint` and `/social-growth/vip` describe deliverables but quote no number, so every enquiry arrives unqualified on budget.

**8. The creator product line post-dates the strategy.** Brand Doctrine, Short-Form System, the Threads Growth System, Hook Vault and Social Media Blueprint appear nowhere in the July 2026 ecosystem doc. The doc needs a section for them, or the storefront needs to be reconciled against it.

**9. Dormant Stripe products are still active.** Klipster AI Creator/Team plans and "Mysocial Ultra + 400 iMagic Credits" ($99/mo) remain active in live mode. Worth archiving to keep the catalogue honest.

**10. Elite Standard's billing rails are laid but empty.** RevenueCat has the three correct packages; no store prices are attached. Nothing can be charged yet.

---

## Source index

| Source | What it supplied |
|---|---|
| `src/features/products/**` | Product copy, prices, catalogue structure |
| `src/features/{home,social-growth,ai,rebuild,funnel,hooks}/**` | Positioning, service lines, funnel design |
| `~/dev/mysocial-website/src/features/pricing/locales/en.json` | Live MySocial pricing |
| Stripe (live mode) | Web tier prices, legacy products |
| RevenueCat (`mysocial`, `Elite`) | App offerings, packages, current-offering flags |
| `~/Downloads/mustafa_ecosystem_brand_monetisation_strategy_v2.md` | Ecosystem architecture (v2.0, July 2026, "strategic source of truth") |
| `~/Downloads/elite_standard_brand_monetisation_strategy.md` | Elite Standard ladder, Elite Body, future products |
| `~/Downloads/mustafa_personal_brand_monetisation_strategy.md` | Service ladders, complete price map, speaking |
