// app/page.tsx
export default function HomePage() {
    const year = new Date().getFullYear();

    return (
        <>
            <header>
                <div className="nav">
                    <div className="nav-left">
                        <div className="avatar">S</div>
                        <div className="nav-title">
                            <div className="nav-title-main">Stephen Romano</div>
                            <div className="nav-title-sub">
                                Engineering Leader &amp; Systems Architect
                            </div>
                        </div>
                    </div>
                    <div className="nav-links">
                        <a href="#about">About</a>
                        <a href="#work">Selected Work</a>
                        <a href="#experience">Experience</a>
                        <a href="#contact">Contact</a>
                        <div className="nav-pill">
                            Open to: <span>Architecture &amp; AI Platform Leadership</span>
                        </div>
                    </div>
                </div>
            </header>

            <main>
                <div className="shell">
                    {/* Hero */}
                    <section className="hero" id="top">
                        <div className="hero-left">
                            <div className="eyebrow">
                                <div className="eyebrow-dot" />
                                <div>
                                    High-performance systems. Real-time insight. Responsible AI.
                                </div>
                            </div>
                            <h1 className="hero-title">
                                Engineering
                                <span> high-performance platforms </span>
                                for trading, analytics, and AI-driven products.
                            </h1>
                            <p className="hero-subtitle">
                                I’m Stephen, a senior engineering leader and systems architect
                                with 20+ years of experience building{" "}
                                <strong>
                                    distributed platforms, real-time analytics engines, and
                                    AI-driven applications
                                </strong>{" "}
                                across fintech, trading, healthcare, and ad-tech.
                            </p>
                            <div className="hero-actions">
                                <a href="#contact" className="btn-primary">
                                    Get in touch
                                    <span>→</span>
                                </a>
                                <a href="#experience" className="btn-ghost">
                                    View experience
                                </a>
                            </div>
                            <div className="hero-meta">
                                <div className="hero-meta-pill">
                                    Based in the US • Remote-first
                                </div>
                                <div className="hero-meta-pill">
                                    Java 25 • Rust • Kafka • Kubernetes • AWS
                                </div>
                            </div>
                        </div>
                        <div className="hero-right">
                            <div className="hero-card">
                                <div className="hero-card-top">
                                    <div>
                                        <div className="hero-card-title">Signal, not noise.</div>
                                        <div className="hero-card-tag">
                                            Wavelet analytics • Trading systems • AI platforms
                                        </div>
                                    </div>
                                </div>
                                <div className="hero-chip-row">
                                    <div className="chip chip-strong">VectorWave (Java 25)</div>
                                    <div className="chip">WaveletRS (Rust HPC)</div>
                                    <div className="chip">MotiveWave strategy suite</div>
                                    <div className="chip">Real-time streaming &amp; eventing</div>
                                </div>
                                <div className="hero-card-grid">
                                    <div className="hero-stat">
                                        <div className="hero-stat-label">Experience</div>
                                        <div className="hero-stat-value">20+ years</div>
                                        <div className="hero-stat-sub">
                                            Principal → VP Engineering → Founder
                                        </div>
                                    </div>
                                    <div className="hero-stat">
                                        <div className="hero-stat-label">Domain</div>
                                        <div className="hero-stat-value">
                                            Trading, AI, Analytics
                                        </div>
                                        <div className="hero-stat-sub">
                                            OMS-adjacent &amp; real-time data
                                        </div>
                                    </div>
                                    <div className="hero-stat">
                                        <div className="hero-stat-label">Scale</div>
                                        <div className="hero-stat-value">Billions+ events/day</div>
                                        <div className="hero-stat-sub">
                                            WebFlix &amp; data platforms
                                        </div>
                                    </div>
                                    <div className="hero-stat">
                                        <div className="hero-stat-label">Leadership</div>
                                        <div className="hero-stat-value">
                                            Hands-on &amp; strategic
                                        </div>
                                        <div className="hero-stat-sub">
                                            Teams, vendors, roadmaps
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* About */}
                    <section id="about">
                        <div className="section-header">
                            <div className="section-title">About</div>
                            <div className="section-sub">
                                Engineering better decisions from better data.
                            </div>
                        </div>
                        <div className="grid-2">
                            <div className="card">
                                <div className="card-body">
                                    <p>
                                        I design and lead the delivery of{" "}
                                        <strong>
                                            high-performance, cloud-native systems
                                        </strong>{" "}
                                        where correctness, latency, and observability matter. My
                                        work spans:
                                    </p>
                                    <ul>
                                        <li>Real-time trading and analytics engines</li>
                                        <li>AI-driven content and data platforms</li>
                                        <li>Large-scale data pipelines and event-driven architectures</li>
                                        <li>Engineering org and SDLC transformation</li>
                                    </ul>
                                    <p>
                                        I’m comfortable moving between{" "}
                                        <strong>hands-on architecture and coding</strong> (Java,
                                        Rust, Python, Kafka, Kubernetes, AWS) and{" "}
                                        <strong>executive-level decision-making</strong> on
                                        roadmaps, risk, and vendor strategy.
                                    </p>
                                </div>
                            </div>
                            <div className="card-soft">
                                <div className="card-body">
                                    <p>
                                        <strong>Focus areas</strong>
                                    </p>
                                    <ul>
                                        <li>Java 25 &amp; Rust performance engineering</li>
                                        <li>Wavelet-based analytics and feature extraction</li>
                                        <li>
                                            Orderflow, ICT, and multi-scale market structure modeling
                                        </li>
                                        <li>
                                            AI/ML-driven signal processing and custom wavelet
                                            coefficients
                                        </li>
                                        <li>Distributed systems, streaming, and observability</li>
                                    </ul>
                                    <p>
                                        I enjoy working where{" "}
                                        <strong>math, systems, and product</strong> intersect —
                                        translating complex requirements into architectures that are
                                        robust, evolvable, and performant.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Selected Work */}
                    <section id="work">
                        <div className="section-header">
                            <div className="section-title">Selected Work</div>
                            <div className="section-sub">
                                A few representative projects across platforms, analytics, and
                                trading.
                            </div>
                        </div>
                        <div className="stack">
                            {/* WebFlix */}
                            <div className="card">
                                <div className="card-header">
                                    <div>
                                        <div className="card-title">
                                            WebFlix – AI-powered creator &amp; publisher platform
                                        </div>
                                        <div className="card-meta">
                                            Co-Founder &amp; Head of Engineering • Audience Network
                                        </div>
                                    </div>
                                    <div className="card-meta">
                                        Cloud-native • Real-time • ML at scale
                                    </div>
                                </div>
                                <div className="card-body">
                                    Architected and led the build of WebFlix, a platform
                                    democratizing content distribution for publishers and
                                    creators. Designed a cloud-first, event-driven SaaS that:
                                    <ul>
                                        <li>
                                            Encoded and processed thousands of minutes of video daily
                                        </li>
                                        <li>
                                            Served millions of minutes of video and collected billions
                                            of analytics events per day
                                        </li>
                                        <li>
                                            Integrated fine-tuned LLMs and deep learning models for
                                            automated classification and enrichment
                                        </li>
                                        <li>
                                            Delivered strong observability, security, and elastic
                                            scale from day one
                                        </li>
                                    </ul>
                                    <div className="tag-row">
                                        <span className="tag tag-accent">Microservices</span>
                                        <span className="tag">Real-time streaming</span>
                                        <span className="tag">LLMs &amp; ML pipelines</span>
                                        <span className="tag">Multi-tenant SaaS</span>
                                    </div>
                                </div>
                            </div>

                            {/* VectorWave */}
                            <div className="card">
                                <div className="card-header">
                                    <div>
                                        <div className="card-title">
                                            VectorWave – Java 25 wavelet &amp; real-time analytics
                                            engine
                                        </div>
                                        <div className="card-meta">
                                            Creator • Open-source / research-driven
                                        </div>
                                    </div>
                                    <div className="card-meta">High-performance • AI-augmented</div>
                                </div>
                                <div className="card-body">
                                    VectorWave is a <strong>Java 25</strong> engine for real-time
                                    wavelet-based analytics and signal processing, designed for
                                    trading and high-frequency analytical workloads. It includes:
                                    <ul>
                                        <li>
                                            SIMD-accelerated numerical pipelines via the
                                            Panama/Vector API
                                        </li>
                                        <li>
                                            Multi-threaded decomposition for ultra-low-latency
                                            transforms
                                        </li>
                                        <li>
                                            AI/ML-based generation of{" "}
                                            <strong>custom wavelet coefficients</strong> tuned to
                                            specific market regimes
                                        </li>
                                        <li>
                                            GC-conscious designs and deterministic execution paths
                                            appropriate for OMS-adjacent systems
                                        </li>
                                    </ul>
                                    <div className="tag-row">
                                        <span className="tag tag-accent">Java 25</span>
                                        <span className="tag">SIMD &amp; vectorization</span>
                                        <span className="tag">Custom wavelets</span>
                                        <span className="tag">Real-time analytics</span>
                                    </div>
                                </div>
                            </div>

                            {/* WaveletRS */}
                            <div className="card">
                                <div className="card-header">
                                    <div>
                                        <div className="card-title">
                                            WaveletRS – Rust high-performance wavelet analytics
                                            library
                                        </div>
                                        <div className="card-meta">Creator • HPC analytics</div>
                                    </div>
                                    <div className="card-meta">Rust • SIMD • low-latency</div>
                                </div>
                                <div className="card-body">
                                    WaveletRS is a Rust-based{" "}
                                    <strong>HPC wavelet analytics library</strong> designed for
                                    low-latency, high-throughput quantitative workflows:
                                    <ul>
                                        <li>
                                            Implements CWT, DWT, MODWT and experimental ML-guided
                                            wavelet families
                                        </li>
                                        <li>
                                            Uses SIMD and parallel execution for sub-millisecond
                                            throughput
                                        </li>
                                        <li>
                                            Supports AI/ML-enhanced coefficient modeling for adaptive,
                                            regime-aware transforms
                                        </li>
                                        <li>
                                            Targets high-frequency analysis pipelines for trading and
                                            anomaly detection
                                        </li>
                                    </ul>
                                    <div className="tag-row">
                                        <span className="tag tag-accent">Rust</span>
                                        <span className="tag">HPC</span>
                                        <span className="tag">Wavelet analytics</span>
                                        <span className="tag">ML-guided transforms</span>
                                    </div>
                                </div>
                            </div>

                            {/* MotiveWave */}
                            <div className="card">
                                <div className="card-header">
                                    <div>
                                        <div className="card-title">
                                            MotiveWave – Wavelet, orderflow &amp; ICT strategy suite
                                        </div>
                                        <div className="card-meta">
                                            Designer • Trading analytics
                                        </div>
                                    </div>
                                    <div className="card-meta">
                                        Real-time indicators &amp; strategies
                                    </div>
                                </div>
                                <div className="card-body">
                                    Built a suite of MotiveWave studies and strategies that
                                    combine:
                                    <ul>
                                        <li>
                                            Wavelet-based trend detection, denoising, and volatility
                                            modeling
                                        </li>
                                        <li>
                                            Orderflow analytics (delta, imbalances,
                                            absorption/exhaustion signatures)
                                        </li>
                                        <li>
                                            ICT-inspired market structure tools (FVGs, liquidity
                                            sweeps, displacement, regime shifts)
                                        </li>
                                        <li>
                                            Deterministic, low-latency pipelines suitable for both
                                            discretionary and automated trading workflows
                                        </li>
                                    </ul>
                                    <div className="tag-row">
                                        <span className="tag tag-accent">MotiveWave</span>
                                        <span className="tag">Orderflow</span>
                                        <span className="tag">ICT concepts</span>
                                        <span className="tag">Strategy design</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Experience */}
                    <section id="experience">
                        <div className="section-header">
                            <div className="section-title">Experience Highlights</div>
                            <div className="section-sub">
                                From hands-on architecture to VP-level leadership.
                            </div>
                        </div>
                        <div className="grid-2">
                            <div className="card-soft">
                                <div className="experience-list">
                                    <div className="experience-item">
                                        <div className="experience-top">
                                            <div>
                                                <div className="experience-role">
                                                    Engineering Leadership &amp; Equity Holder
                                                </div>
                                                <div className="experience-org">Novum Path</div>
                                            </div>
                                            <div className="experience-time">2025 – Present</div>
                                        </div>
                                        <div className="experience-desc">
                                            Modernizing ad and creator-economy platforms; leading
                                            architecture, data, and AI-driven analytics initiatives
                                            with a focus on secure, scalable distributed systems.
                                        </div>
                                    </div>

                                    <div className="experience-item">
                                        <div className="experience-top">
                                            <div>
                                                <div className="experience-role">
                                                    Co-Founder &amp; Head of Engineering
                                                </div>
                                                <div className="experience-org">
                                                    Audience Network / WebFlix
                                                </div>
                                            </div>
                                            <div className="experience-time">2023 – 2025</div>
                                        </div>
                                        <div className="experience-desc">
                                            Led engineering for an AI-powered content distribution
                                            platform from concept through acquisition: architecture,
                                            teams, budget, data strategy, and ML integration.
                                        </div>
                                    </div>

                                    <div className="experience-item">
                                        <div className="experience-top">
                                            <div>
                                                <div className="experience-role">
                                                    Principal Consultant
                                                </div>
                                                <div className="experience-org">Prophetizo, LLC</div>
                                            </div>
                                            <div className="experience-time">2020 – Present</div>
                                        </div>
                                        <div className="experience-desc">
                                            Consulting across fintech, healthcare, and ad-tech on
                                            distributed systems, cloud modernization, AI/ML platforms,
                                            and streaming data architectures.
                                        </div>
                                    </div>

                                    <div className="experience-item">
                                        <div className="experience-top">
                                            <div>
                                                <div className="experience-role">
                                                    VP, Engineering
                                                </div>
                                                <div className="experience-org">Jvion, Inc.</div>
                                            </div>
                                            <div className="experience-time">2020 – 2022</div>
                                        </div>
                                        <div className="experience-desc">
                                            Led teams building AI-based healthcare risk platforms;
                                            transitioned from batch to streaming, established platform
                                            engineering and DevOps practices.
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="card-soft">
                                <div className="experience-list">
                                    <div className="experience-item">
                                        <div className="experience-top">
                                            <div>
                                                <div className="experience-role">
                                                    Manager / Associate Director
                                                </div>
                                                <div className="experience-org">
                                                    Ernst &amp; Young – Americas Tax Technology
                                                </div>
                                            </div>
                                            <div className="experience-time">2018 – 2020</div>
                                        </div>
                                        <div className="experience-desc">
                                            Managed software platforms responsible for significant
                                            revenue; scaled engineering from a small team to a 60+
                                            person product-oriented organization.
                                        </div>
                                    </div>

                                    <div className="experience-item">
                                        <div className="experience-top">
                                            <div>
                                                <div className="experience-role">
                                                    Principal Software Engineer, Data Science
                                                </div>
                                                <div className="experience-org">Ticketmaster</div>
                                            </div>
                                            <div className="experience-time">2016 – 2018</div>
                                        </div>
                                        <div className="experience-desc">
                                            Led real-time canonicalization and ML pipelines for core
                                            enterprise data, bridging operational and analytical
                                            workloads.
                                        </div>
                                    </div>

                                    <div className="experience-item">
                                        <div className="experience-top">
                                            <div>
                                                <div className="experience-role">
                                                    Principal Software Engineer
                                                </div>
                                                <div className="experience-org">Cardlytics</div>
                                            </div>
                                            <div className="experience-time">2015 – 2016</div>
                                        </div>
                                        <div className="experience-desc">
                                            Drove application architecture in a fintech environment,
                                            moving systems from batch to event-driven, horizontally
                                            scalable designs.
                                        </div>
                                    </div>

                                    <div className="experience-item">
                                        <div className="experience-top">
                                            <div>
                                                <div className="experience-role">
                                                    Earlier engineering roles
                                                </div>
                                                <div className="experience-org">
                                                    NDN/Inform, NCR, SciEnergy, Avanade &amp; others
                                                </div>
                                            </div>
                                            <div className="experience-time">2003 – 2015</div>
                                        </div>
                                        <div className="experience-desc">
                                            Built high-availability ingestion and delivery systems,
                                            IoT analytics tools, and enterprise platforms across
                                            multiple industries.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Contact */}
                    <section id="contact">
                        <div className="section-header">
                            <div className="section-title">Contact &amp; Engagements</div>
                            <div className="section-sub">
                                Open to senior architecture, AI platform, and trading systems
                                leadership roles.
                            </div>
                        </div>
                        <div className="contact">
                            <div>
                                <p>
                                    If you’d like to talk about{" "}
                                    <strong>next-generation trading platforms</strong>,{" "}
                                    <strong>AI-driven analytics</strong>, or{" "}
                                    <strong>modernizing complex systems</strong>, I’d be happy to
                                    connect.
                                </p>
                                <p>I’m available for:</p>
                                <ul>
                                    <li>Senior engineering / architecture leadership roles</li>
                                    <li>Advisory and architecture reviews</li>
                                    <li>
                                        Short-term consulting on real-time systems and AI platforms
                                    </li>
                                </ul>
                            </div>
                            <div className="contact-links">
                                <div>
                                    <div className="contact-label">Email</div>
                                    <a
                                        className="contact-link"
                                        href="mailto:thestephenromano@gmail.com"
                                    >
                                        <span>thestephenromano@gmail.com</span>
                                    </a>
                                </div>
                                <div>
                                    <div className="contact-label">LinkedIn</div>
                                    <a
                                        className="contact-link"
                                        href="https://www.linkedin.com/in/thestephenromano/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <span>linkedin.com/in/stephenromano</span>
                                    </a>
                                </div>
                                {/* Optional GitHub / portfolio link */}
                                {/* <div>
                  <div className="contact-label">GitHub / Code</div>
                  <a
                    className="contact-link"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>github.com/your-handle</span>
                  </a>
                </div> */}
                            </div>
                        </div>
                    </section>

                    <footer>
                        &copy; <span>{year}</span> Stephen Romano. All rights reserved.
                    </footer>
                </div>
            </main>
        </>
    );
}
