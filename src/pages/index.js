import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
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
    kind: translate({id: 'homepage.block.nano.kind', message: 'DEVICE RUNTIME'}),
    status: translate({id: 'homepage.block.nano.status', message: 'RELEASED · v2.1.0'}),
    description:
      translate({
        id: 'homepage.block.nano.description',
        message:
          'An event-driven Arduino framework for ESP32 devices, with sensing, actuation, scheduling, and telemetry in one cohesive runtime.',
      }),
    href: '/docs/nano/overview',
    className: styles.nanoCard,
  },
  {
    number: '02',
    name: 'miot CLI',
    kind: translate({id: 'homepage.block.cli.kind', message: 'DEVELOPER TOOLING'}),
    status: translate({id: 'homepage.block.cli.status', message: 'PREVIEW · v0.1.0'}),
    description:
      translate({
        id: 'homepage.block.cli.description',
        message:
          'The preview provides catalog browsing and limited, evidence-backed project scaffolding; broader Phase 1 work remains in progress.',
      }),
    href: 'https://github.com/modest-iot/modest-iot-cli/releases/tag/v0.1.0',
    className: styles.cliCard,
  },
  {
    number: '03',
    name: 'AI Agent Skills',
    kind: translate({id: 'homepage.block.skills.kind', message: 'DEVELOPER SUPPORT'}),
    status: translate({id: 'homepage.block.skills.status', message: 'PHASE 1 ROADMAP'}),
    description:
      translate({
        id: 'homepage.block.skills.description',
        message:
          'Versioned framework guidance planned for AI coding assistants, grounded in the same patterns and component catalog.',
      }),
    href: '/docs/ecosystem/roadmap',
    className: styles.skillsCard,
  },
  {
    number: '04',
    name: translate({
      id: 'homepage.block.edge.name',
      message: 'Edge · Mobile · Robot',
    }),
    kind: translate({id: 'homepage.block.edge.kind', message: 'NEXT ECOSYSTEM LAYERS'}),
    status: translate({id: 'homepage.block.edge.status', message: 'PHASES 2–3 ROADMAP'}),
    description:
      translate({
        id: 'homepage.block.edge.description',
        message:
          'Local edge services and a BLE companion are planned for Phase 2; deterministic robotics follows in Phase 3.',
      }),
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
      title={translate({
        id: 'homepage.meta.title',
        message: 'Local-first IoT, built with intent',
      })}
    >
      <main>
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowDot} />
                <Translate id="homepage.hero.eyebrow">The Modest IoT Ecosystem</Translate>
              </div>
              <h1>
                <Translate id="homepage.hero.titleStart">Make room for</Translate>
                <br />
                <span><Translate id="homepage.hero.titleEnd">better devices.</Translate></span>
              </h1>
              <p className={styles.heroText}>
                <Translate id="homepage.hero.description">
                  Thoughtful building blocks for connected things — from
                deterministic ESP32 firmware to tools that help you ship with
                  confidence. Local-first by design. Open source by default.
                </Translate>
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} to="/docs/nano/quick-start">
                  <Translate id="homepage.hero.primaryAction">Build your first device</Translate>{' '}
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link className={styles.textButton} to="/docs/intro">
                  <Translate id="homepage.hero.secondaryAction">Explore the ecosystem</Translate>{' '}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className={styles.heroMeta}>
                <span className={styles.statusIndicator} />
                <Translate id="homepage.hero.release">Nano Framework</Translate>{' '}
                <strong>v2.1.0</strong>{' '}
                <Translate id="homepage.hero.releaseStatus">is released</Translate>
              </div>
            </div>

            <div
              className={styles.heroVisual}
              role="img"
              aria-label={translate({
                id: 'homepage.diagram.ariaLabel',
                message:
                  'Diagram showing local device events flowing through the Modest IoT framework',
              })}
            >
              <NetworkMark />
              <div className={styles.visualLabel}>
                <span className={styles.visualLabelIndex}>
                  <Translate id="homepage.diagram.figure">FIG. 01</Translate>
                </span>
                <span><Translate id="homepage.diagram.localByDefault">LOCAL BY DEFAULT</Translate></span>
              </div>
              <div className={`${styles.node} ${styles.sensorNode}`}>
                <span className={styles.nodeSymbol}>◌</span>
                <span className={styles.nodeLabel}><Translate id="homepage.diagram.sense">SENSE</Translate></span>
                <span className={styles.nodeDetail}><Translate id="homepage.diagram.sensorEvent">sensor event</Translate></span>
              </div>
              <div className={`${styles.node} ${styles.engineNode}`}>
                <span className={styles.enginePulse} />
                <span className={styles.nodeLabel}><Translate id="homepage.diagram.nanoEngine">NANO ENGINE</Translate></span>
                <span className={styles.nodeDetail}><Translate id="homepage.diagram.eventCommand">event → command</Translate></span>
              </div>
              <div className={`${styles.node} ${styles.actuatorNode}`}>
                <span className={styles.nodeSymbol}>⌁</span>
                <span className={styles.nodeLabel}><Translate id="homepage.diagram.act">ACT</Translate></span>
                <span className={styles.nodeDetail}><Translate id="homepage.diagram.localResponse">local response</Translate></span>
              </div>
              <div className={styles.visualFootnote}>
                <span><Translate id="homepage.diagram.noCloudRoundTrip">NO CLOUD ROUND-TRIP</Translate></span>
                <span className={styles.footnoteLine} />
                <span><Translate id="homepage.diagram.yourDevice">YOUR DEVICE, YOUR RULES</Translate></span>
              </div>
            </div>
          </div>
          <div className={styles.heroBottom}>
            <div className="container">
              <span><Translate id="homepage.principle.hardware">01 — OPEN HARDWARE</Translate></span>
              <span><Translate id="homepage.principle.localFirst">02 — LOCAL-FIRST</Translate></span>
              <span><Translate id="homepage.principle.builtTogether">03 — BUILT TOGETHER</Translate></span>
            </div>
          </div>
        </section>

        <section className={styles.introSection}>
          <div className={`container ${styles.introGrid}`}>
            <p className={styles.sectionKicker}><Translate id="homepage.intro.kicker">A Connected Toolkit</Translate></p>
            <div>
              <h2><Translate id="homepage.intro.title">One ecosystem. Fewer loose ends.</Translate></h2>
              <p className={styles.introText}>
                <Translate id="homepage.intro.description">
                  Modest IoT brings firmware, edge services, developer tooling,
                  and practical guidance into one evolving stack. Each part is
                  designed to fit the others — without making the cloud a
                  requirement.
                </Translate>
              </p>
            </div>
          </div>
          <div className={`container ${styles.brandFamily}`}>
            <div className={styles.brandFamilyHeading}>
              <p className={styles.sectionKicker}><Translate id="homepage.family.kicker">The Modest IoT Family</Translate></p>
              <h2><Translate id="homepage.family.title">One identity. Purpose-built layers.</Translate></h2>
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
                <p className={styles.sectionKicker}><Translate id="homepage.blocks.kicker">The Building Blocks</Translate></p>
                <h2><Translate id="homepage.blocks.title">Gears, not islands.</Translate></h2>
              </div>
              <Link className={styles.smallLink} to="/docs/ecosystem/compatibility">
                <Translate id="homepage.blocks.statusLink">See ecosystem status</Translate>{' '}
                <span aria-hidden="true">↗</span>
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
              <Translate id="homepage.blocks.roadmapNote">
                Roadmap labels describe planned work, not available software.
              </Translate>{' '}
              <Link to="/docs/ecosystem/roadmap"><Translate id="homepage.blocks.roadmapLink">Read the current roadmap</Translate></Link>.
            </p>
          </div>
        </section>

        <section className={styles.startSection}>
          <div className={`container ${styles.startGrid}`}>
            <div>
              <p className={styles.sectionKicker}><Translate id="homepage.start.kicker">Start Small. Build Well.</Translate></p>
              <h2><Translate id="homepage.start.title">Your first device is closer than you think.</Translate></h2>
              <p className={styles.startText}>
                <Translate id="homepage.start.description">
                  Try a loop-less, event-driven ESP32 example in Wokwi, or take it
                  straight to a board. The quick start covers both paths and
                  points out what simulation can — and can’t — verify.
                </Translate>
              </p>
              <Link className={styles.primaryButtonDark} to="/docs/nano/quick-start">
                <Translate id="homepage.start.action">Open the quick start</Translate>{' '}
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className={styles.startAside}>
              <div className={styles.startStep}>
                <span>01</span>
                <div><strong><Translate id="homepage.start.step1">Choose your path</Translate></strong><small><Translate id="homepage.start.step1Detail">Wokwi simulation or ESP32 hardware</Translate></small></div>
              </div>
              <div className={styles.startStep}>
                <span>02</span>
                <div><strong><Translate id="homepage.start.step2">Install Nano Framework</Translate></strong><small><Translate id="homepage.start.step2Detail">Arduino Library Manager or PlatformIO</Translate></small></div>
              </div>
              <div className={styles.startStep}>
                <span>03</span>
                <div><strong><Translate id="homepage.start.step3">Watch events become action</Translate></strong><small><Translate id="homepage.start.step3Detail">Timer → event → command → LED</Translate></small></div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={`container ${styles.ctaInner}`}>
            <div>
              <p className={styles.sectionKicker}><Translate id="homepage.cta.kicker">Made in the Open</Translate></p>
              <h2><Translate id="homepage.cta.title">Build the connected world, a little more thoughtfully.</Translate></h2>
            </div>
            <Link
              className={styles.ctaButton}
              href="https://github.com/modest-iot/modest-iot-nano-framework"
            >
              <Translate id="homepage.cta.action">Explore Modest IoT Nano Framework on GitHub</Translate>{' '}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}