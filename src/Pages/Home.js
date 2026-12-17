
import AnimatedHeading from "../Components/AnimatedHeading";
import MatrixBackground from "../Components/MatrixBackground";

import {
  SiApachekafka,
  SiPostgresql,
  SiPython,
  SiRust,
  SiSolana,
  SiTypescript,
} from "react-icons/si";

import { FaAws } from "react-icons/fa6";

import "../styles/Home.css";

const Icon = ({ d }) => (
  <svg className="pf-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

const ARROW = "M7 17L17 7 M9 7h8v8";

// =========================================
// PROFESSIONAL EXPERIENCE
// =========================================

const work = [
  {
    title: "🔗 Multichain Indexer",
    copy: "Implemented the Solana indexer and integrated Solana RPC retrieval into Twine's shared multichain indexing architecture. Built configurable batch syncing, historical backfill, checkpoint-based recovery, and retry handling.",
    stack: ["Rust", "Tokio", "PostgreSQL", "Docker"],
    kind: "indexer",
    steps: ["EVM", "SOL", "L2", "INDEX", "SQL"],
    href: "https://github.com/twinexyz/custom-twine-indexer",
  },
  {
    title: "🔐 CEX Onboarding Bridge",
    copy: "Built an AWS Nitro Enclave address-generation and signing service, a vsock client, and xpub-based Ethereum and Twine L2 deposit address derivation.",
    stack: ["Rust", "AWS", "Nitro Enclaves", "HD Wallets"],
    kind: "bridge",
    steps: ["DEPOSIT", "ENCLAVE", "VSOCK", "HD WALLET", "ADDRESS"],
    href: "https://github.com/twinexyz/cex-bridge",
  },
  {
    title: "🚰 Multichain Faucet",
    copy: "Built a faucet for distributing native, ERC-20, and SPL test tokens across Ethereum Sepolia, Solana, and Twine.",
    stack: ["Rust", "TypeScript", "Solidity", "Solana"],
    kind: "faucet",
    steps: ["REQUEST", "LOCK", "CHAIN", "TX", "FINAL"],
    href: "https://github.com/twinexyz/faucet",
  },
  {
    title: "📦 Twine TypeScript SDK",
    copy: "Implemented Base L1 and Solana support, depositAndCall, and latest-settled-batch retrieval. Also contributed to deposit and withdrawal flows.",
    stack: ["TypeScript", "Solana"],
    kind: "sdk",
    steps: ["CLIENT", "PROVIDER", "DEPOSIT", "SETTLEMENT", "SDK"],
    href: "https://github.com/twinexyz/twine-sdk-ts",
  },
];

// =========================================
// PERSONAL PROJECTS
// =========================================

const projects = [
  {
    title: "🧠 Fyralis",
    copy: "A company intelligence platform that turns enterprise data into traceable organizational context through data ingestion, normalization, entity resolution, and event-driven workflows.",
    stack: ["Python", "PostgreSQL", "Kafka", "AWS"],
    kind: "fyralis",
    steps: ["SOURCES", "INGEST", "ENTITY", "GRAPH", "AGENT"],
    href: "https://github.com/Fyralisinc/fyralisv1",
  },
];

// =========================================
// TECHNOLOGY ICONS
// =========================================

const TECH_ICONS = {
  Rust: SiRust,
  Python: SiPython,
  TypeScript: SiTypescript,
  PostgreSQL: SiPostgresql,
  Kafka: SiApachekafka,
  AWS: FaAws,
  Solana: SiSolana,
};

// =========================================
// TECHNOLOGY TAGS
// =========================================

const Tags = ({ items }) => (
  <ul className="pf-tags">
    {items.map((item) => {
      const TechIcon = TECH_ICONS[item];

      return (
        <li key={item}>
          {TechIcon && <TechIcon aria-hidden="true" />}
          {item}
        </li>
      );
    })}
  </ul>
);

// =========================================
// PROJECT / EXPERIENCE ROW
// =========================================

const Row = ({ item }) => (
  <article className="pf-row">
    <div
      className="pf-visual project-study__cover is-visible"
      aria-hidden="true"
    >
      <div className={`project-visual project-visual--${item.kind}`}>
        <div className="visual-rail" />

        {item.steps.map((step, i) => (
          <span
            className="visual-node"
            key={step}
            style={{ "--i": i }}
          >
            <i />
            {step}
          </span>
        ))}
      </div>
    </div>

    <div className="pf-row-content">
      <h3>{item.title}</h3>

      <Tags items={item.stack} />

      <p>{item.copy}</p>

      {item.href && (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="pf-project-link"
          aria-label={`View ${item.title} GitHub repository`}
        >
          View GitHub Repository <Icon d={ARROW} />
        </a>
      )}
    </div>
  </article>
);

// =========================================
// HOME PAGE
// =========================================

function Home() {
  return (
    <main id="main" className="pf">
      <MatrixBackground />

      {/* HERO SECTION */}

      <section className="pf-hero" id="about">
        <div className="pf-hero-content">
          <div className="pf-hero-intro" id="top">
            <span className="pf-hero-eyebrow">
              ⚡ SOFTWARE ENGINEER · BACKEND SYSTEMS
            </span>

            <AnimatedHeading text="Prajwal" />

            <p className="pf-role">
              Systems-minded Backend Engineer
            </p>

            <p className="pf-hero-description">
              🛠️ I enjoy building backend systems, exploring distributed
              architectures, and turning complex ideas into working
              software.
            </p>

            <div className="pf-hero-bottom">
              <span className="pf-availability">
                <span className="pf-availability-dot" />
                OPEN TO OPPORTUNITIES
              </span>
            </div>
          </div>
        </div>

        <div className="pf-hero-portrait" />
      </section>

      {/* PROFESSIONAL EXPERIENCE */}

      <section id="experience" className="pf-section">
        <div className="pf-section-heading">
          <span className="pf-section-label">
            ⚙️ 01 / EXPERIENCE
          </span>

          <h2>Professional experience</h2>
        </div>

        <div className="pf-job">
          <h3>🏢 Cedro Labs Corporation</h3>

          <p className="pf-job-meta">
            Junior Backend Engineer · Part-time · Mar 2022 – Nov 2025
          </p>

          <p>
            Built Rust/Axum backend services and developer infrastructure
            for Twine, a multichain blockchain platform. Contributions
            included Solana indexing, enclave-based address generation
            and signing, multichain token distribution, and SDK
            integrations.
          </p>
        </div>

        <div className="pf-work-list">
          {work.map((item) => (
            <Row item={item} key={item.title} />
          ))}
        </div>
      </section>

      {/* PERSONAL PROJECTS */}

      <section id="projects" className="pf-section">
        <div className="pf-section-heading">
          <span className="pf-section-label">
            🚀 02 / PERSONAL WORK
          </span>

          <h2>Projects</h2>
        </div>

        {projects.map((item) => (
          <Row item={item} key={item.title} />
        ))}
      </section>

      {/* FOOTER */}

      <footer className="pf-footer">
        <p>⚡ Built with curiosity, code, and persistence.</p>
        <span>© Prajwal Adhikari</span>
      </footer>
    </main>
  );
}

export default Home;
