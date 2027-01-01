# User Stories for the Modest IoT Website

This document records the needs the website serves for ecosystem visitors and Nano Framework developers. Stories use a persona–need–outcome statement and acceptance criteria; Given/When/Then is used where a behavior can be verified. Status describes coverage by this website, not the release state of an ecosystem product.

## Statuses

- **Implemented** — the current website provides the described experience.
- **Planned** — the experience is intended but is not yet provided.

## Visitor stories

### WS01: Discover the Modest IoT ecosystem

- **As a** person exploring local-first IoT, **I want** to understand the purpose of Modest IoT and its building blocks, **so that** I can identify where to begin.
- **Acceptance criteria:**
  - **Given** a first-time visitor opens the site, **when** they review the homepage or introduction, **then** they can distinguish the released Nano Framework and `miot` CLI preview from products still labeled as roadmap work.
  - **Given** a visitor wants to continue, **when** they follow the getting-started links, **then** they can reach the Nano overview and quick start.
- **Status:** Implemented. See `src/pages/index.js`, `content/intro.md`, and `content/nano/overview.md`.

### WS02: Understand product status and direction

- **As an** ecosystem evaluator, **I want** to see what is released and what is planned, **so that** I can set accurate expectations before adopting or following a product.
- **Acceptance criteria:**
  - **Given** a visitor opens ecosystem status, **when** they review the product table, **then** released and roadmap products have explicit maturity labels.
  - **Given** a visitor reads the roadmap, **when** phase windows are shown, **then** they are described as directional rather than guaranteed release dates.
  - **Given** a visitor checks the machine-readable snapshot, **when** they compare it with the status page, **then** both communicate release and roadmap status rather than unverified compatibility claims.
- **Status:** Implemented. See `content/ecosystem/compatibility.md`, `content/ecosystem/roadmap.md`, and `static/compatibility.json`.

### WS03: Try the Nano Framework's first example

- **As an** IoT developer evaluating Nano, **I want** clear simulation and hardware paths for a first example, **so that** I can verify the basic development experience on a route available to me.
- **Acceptance criteria:**
  - **Given** a developer chooses simulation or hardware, **when** they follow the quick start, **then** the required setup and steps for that route are stated.
  - **Given** the example is running, **when** the developer observes its output, **then** the guide describes the expected behavior and what that behavior does not prove.
- **Status:** Implemented. See `content/nano/quick-start.md`.

### WS04: Find authoritative Nano Framework guidance

- **As a** Nano Framework user, **I want** to know which repository contains canonical technical details, **so that** I can follow current API, example, and release instructions.
- **Acceptance criteria:**
  - **Given** a visitor needs detailed Nano guidance, **when** they use this website's links, **then** they can reach the upstream framework repository and relevant guides.
  - **Given** this website includes contextual Nano guidance, **when** upstream material is authoritative, **then** the site identifies that boundary rather than presenting duplicated details as a competing source.
- **Status:** Implemented. See `content/intro.md`, `content/nano/quick-start.md`, and `content/nano/overview.md`.

### WS05: Read the site in English or Spanish

- **As a** visitor who prefers English or Spanish, **I want** to select a site language and read available localized content, **so that** I can explore the Modest IoT ecosystem in my preferred language.
- **Acceptance criteria:**
  - **Given** a visitor opens the site, **when** they use the language selector, **then** they can switch between English and Spanish and reach the corresponding locale routes.
  - **Given** a visitor selects Spanish, **when** they browse the homepage, documentation, journal, or search, **then** the available Spanish copy and shared UI are localized while product-related terms remain unchanged.
- **Status:** Implemented. See `docusaurus.config.js`, `i18n/es/code.json`, and the Spanish docs and blog content under `i18n/es/`.