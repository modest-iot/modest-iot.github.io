import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const umbrellaBrandLogo = {
  name: 'Modest IoT',
  src: '/assets/images/modest-iot-umbrella-brand-logo.png',
};

const ecosystemLogos = [
  {
    name: 'Modest IoT Nano Framework',
    src: '/assets/images/modest-iot-nano-framework-logo.png',
  },
  {
    name: 'Modest IoT Edge Framework',
    src: '/assets/images/modest-iot-edge-framework-logo.png',
  },
  {
    name: 'Modest IoT CLI',
    src: '/assets/images/modest-iot-cli-logo.png',
  },
  {
    name: 'Modest IoT AI Skills',
    src: '/assets/images/modest-iot-ai-skills-logo.png',
  },
  {
    name: 'Modest IoT Robot Framework',
    src: '/assets/images/modest-iot-robot-framework-logo.png',
  },
];

const buildingBlocks = [
  {
    number: '01',
    name: 'Nano Framework',
    kind: 'DEVICE RUNTIME',
    status: 'RELEASED · v2.1.0',
    description:
      'An event-driven Arduino framework for ESP32 devices, with sensing, actuation, scheduling, and telemetry in one cohesive runtime.',
    href: '/docs/nano/overview',
    className: styles.nanoCard,
  },
  {
    number: '02',
    name: 'miot CLI',
    kind: 'DEVELOPER TOOLING',
    status: 'PHASE 1 ROADMAP',
    description:
      'Planned scaffolding and verification tools to help developers start with the right board, components, and project structure.',
    href: '/docs/ecosystem/roadmap',
    className: styles.cliCard,
  },
  {
    number: '03',
    name: 'AI Agent Skills',
    kind: 'DEVELOPER SUPPORT',
    status: 'PHASE 1 ROADMAP',
    description:
      'Versioned framework guidance planned for AI coding assistants, grounded in the same patterns and component catalog.',
    href: '/docs/ecosystem/roadmap',
    className: styles.skillsCard,
  },
  {
    number: '04',
    name: 'Edge · Mobile · Robot',
    kind: 'NEXT ECOSYSTEM LAYERS',
    status: 'PHASES 2–3 ROADMAP',
    description:
      'Local edge services and a BLE companion are planned for Phase 2; deterministic robotics follows in Phase 3.',
    href: '/docs/ecosystem/compatibility',
    className: styles.edgeCard,
  },
];

function NetworkMark() {
  return (
    <svg
      aria-hidden="true"
      className={styles.networkMark}
      viewBox="0 0 560 440"
      fill="none"
    >
      <path d="M94 118h164l70 82h134M94 322h164l70-82h134M258 118v204" />
      <path d="M328 200v40" />
      <circle cx="94" cy="118" r="8" />
      <circle cx="94" cy="322" r="8" />
      <circle cx="258" cy="118" r="8" />
      <circle cx="258" cy="322" r="8" />
      <circle cx="328" cy="220" r="12" />
      <circle cx="462" cy="200" r="8" />
      <circle cx="462" cy="240" r="8" />
    </svg>
  );
}

export default function Home() {
  return (
    <Layout
      title="Local-first IoT, built with intent"
      description="A practical, local-first IoT ecosystem for building thoughtful ESP32 devices."
    >
      <main>
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowDot} />
                The Modest IoT Ecosystem
              </div>
              <h1>
                Make room for
                <br />
                <span>better devices.</span>
              </h1>
              <p className={styles.heroText}>
                Thoughtful building blocks for connected things — from
                deterministic ESP32 firmware to tools that help you ship with
                confidence. Local-first by design. Open source by default.
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} to="/docs/nano/quick-start">
                  Build your first device <span aria-hidden="true">↗</span>
                </Link>
                <Link className={styles.textButton} to="/docs/intro">
                  Explore the ecosystem <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className={styles.heroMeta}>
                <span className={styles.statusIndicator} />
                Nano Framework <strong>v2.1.0</strong> is released
              </div>
            </div>

            <div
              className={styles.heroVisual}
              role="img"
              aria-label="Diagram showing local device events flowing through the Modest IoT framework"
            >
              <NetworkMark />
              <div className={styles.visualLabel}>
                <span className={styles.visualLabelIndex}>FIG. 01</span>
                <span>LOCAL BY DEFAULT</span>
              </div>
              <div className={`${styles.node} ${styles.sensorNode}`}>
                <span className={styles.nodeSymbol}>◌</span>
                <span className={styles.nodeLabel}>SENSE</span>
                <span className={styles.nodeDetail}>sensor event</span>
              </div>
              <div className={`${styles.node} ${styles.engineNode}`}>
                <span className={styles.enginePulse} />
                <span className={styles.nodeLabel}>NANO ENGINE</span>
                <span className={styles.nodeDetail}>event → command</span>
              </div>
              <div className={`${styles.node} ${styles.actuatorNode}`}>
                <span className={styles.nodeSymbol}>⌁</span>
                <span className={styles.nodeLabel}>ACT</span>
                <span className={styles.nodeDetail}>local response</span>
              </div>
              <div className={styles.visualFootnote}>
                <span>NO CLOUD ROUND-TRIP</span>
                <span className={styles.footnoteLine} />
                <span>YOUR DEVICE, YOUR RULES</span>
              </div>
            </div>
          </div>
          <div className={styles.heroBottom}>
            <div className="container">
              <span>01 — OPEN HARDWARE</span>
              <span>02 — LOCAL-FIRST</span>
              <span>03 — BUILT TOGETHER</span>
            </div>
          </div>
        </section>

        <section className={styles.introSection}>
          <div className={`container ${styles.introGrid}`}>
            <p className={styles.sectionKicker}>A Connected Toolkit</p>
            <div>
              <h2>One ecosystem. Fewer loose ends.</h2>
              <p className={styles.introText}>
                Modest IoT brings firmware, edge services, developer tooling,
                and practical guidance into one evolving stack. Each part is
                designed to fit the others — without making the cloud a
                requirement.
              </p>
            </div>
          </div>
          <div className={`container ${styles.brandFamily}`}>
            <div className={styles.brandFamilyHeading}>
              <p className={styles.sectionKicker}>The Modest IoT Family</p>
              <h2>One identity. Purpose-built layers.</h2>
            </div>
            <div className={styles.brandLogoParent}>
              <div className={styles.brandLogoCard}>
                <img
                  src={umbrellaBrandLogo.src}
                  alt={umbrellaBrandLogo.name}
                  loading="lazy"
                />
              </div>
            </div>
            <div className={styles.brandLogoGrid}>
              {ecosystemLogos.map((logo) => (
                <div className={styles.brandLogoCard} key={logo.name}>
                  <img src={logo.src} alt={logo.name} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.blocksSection}>
          <div className="container">
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.sectionKicker}>The Building Blocks</p>
                <h2>Gears, not islands.</h2>
              </div>
              <Link className={styles.smallLink} to="/docs/ecosystem/compatibility">
                See ecosystem status <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className={styles.blockGrid}>
              {buildingBlocks.map((block) => (
                <Link
                  className={`${styles.blockCard} ${block.className}`}
                  key={block.number}
                  to={block.href}
                >
                  <div className={styles.cardTopline}>
                    <span>{block.number} / {block.kind}</span>
                    <span className={styles.cardArrow} aria-hidden="true">↗</span>
                  </div>
                  <h3>{block.name}</h3>
                  <p>{block.description}</p>
                  <span className={styles.cardStatus}>{block.status}</span>
                </Link>
              ))}
            </div>
            <p className={styles.roadmapNote}>
              Roadmap labels describe planned work, not available software.{' '}
              <Link to="/docs/ecosystem/roadmap">Read the current roadmap</Link>.
            </p>
          </div>
        </section>

        <section className={styles.startSection}>
          <div className={`container ${styles.startGrid}`}>
            <div>
              <p className={styles.sectionKicker}>Start Small. Build Well.</p>
              <h2>Your first device is closer than you think.</h2>
              <p className={styles.startText}>
                Try a loop-less, event-driven ESP32 example in Wokwi, or take it
                straight to a board. The quick start covers both paths and
                points out what simulation can — and can’t — verify.
              </p>
              <Link className={styles.primaryButtonDark} to="/docs/nano/quick-start">
                Open the quick start <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className={styles.startAside}>
              <div className={styles.startStep}>
                <span>01</span>
                <div><strong>Choose your path</strong><small>Wokwi simulation or ESP32 hardware</small></div>
              </div>
              <div className={styles.startStep}>
                <span>02</span>
                <div><strong>Install Nano Framework</strong><small>Arduino Library Manager or PlatformIO</small></div>
              </div>
              <div className={styles.startStep}>
                <span>03</span>
                <div><strong>Watch events become action</strong><small>Timer → event → command → LED</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={`container ${styles.ctaInner}`}>
            <div>
              <p className={styles.sectionKicker}>Made in the Open</p>
              <h2>Build the connected world, a little more thoughtfully.</h2>
            </div>
            <Link
              className={styles.ctaButton}
              href="https://github.com/modest-iot/modest-iot-nano-framework"
            >
              Explore Modest IoT Nano Framework on GitHub <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}