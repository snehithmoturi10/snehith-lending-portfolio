import React from "react";
import "./index.css";

function App() {
  return (
    <div>

      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="nav-logo">Snehith Moturi</div>
        <div className="nav-links">
          <a href="#profile">Profile</a>
          <a href="#case-studies">Case Studies</a>
          <a href="#approach">Approach</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="hero">
        <h1>Enterprise Lending Transformation</h1>
        <p>
          Driving Credit Risk Modernization, API-Led Architecture,
          and Scalable Lending Platforms for Global Banking Institutions.
        </p>
      </header>

      {/* KPI STRIP */}
      <section className="metrics">
        <div>
          <h2>9+</h2>
          <p>Years Experience</p>
        </div>
        <div>
          <h2>60%</h2>
          <p>Operational Efficiency Gain</p>
        </div>
        <div>
          <h2>30%</h2>
          <p>Error Reduction</p>
        </div>
        <div>
          <h2>25%</h2>
          <p>Compliance Improvement</p>
        </div>
      </section>

      {/* PROFILE */}
      <section id="profile" className="section">
        <h2>Executive Profile</h2>
        <p>
          Senior Business Analyst with 9+ years of experience delivering
          enterprise-scale lending and credit transformation initiatives.
          Specialized in modernizing legacy credit ecosystems into scalable,
          API-enabled, regulatory-aligned platforms.
        </p>
      </section>

      {/* CASE STUDIES */}
      <section id="case-studies" className="section">
        <h2>Transformation Case Studies</h2>

        <div className="case-card">
          <h3>Wealth Lending Platform Modernization</h3>
          <p>Redesigned fragmented credit approval workflows to enable real-time decisioning.</p>
          <div className="impact">Impact: 25% efficiency improvement</div>
        </div>

        <div className="case-card">
          <h3>API-Led Facility Automation</h3>
          <p>Architected automated facility creation across CRM, LOS and core banking.</p>
          <div className="impact">Impact: 30% error reduction | 60% efficiency gain</div>
        </div>

        <div className="case-card">
          <h3>Risk Rating Automation Framework</h3>
          <p>Centralized automated risk grading aligned with regulatory frameworks.</p>
          <div className="impact">Impact: 25% compliance improvement</div>
        </div>

      </section>

      {/* DELIVERY APPROACH */}
      <section id="approach" className="section">
        <h2>Delivery Philosophy</h2>
        <ul>
          <li>Problem Structuring & Stakeholder Alignment</li>
          <li>Current-State Diagnostic (Process + Data + Architecture)</li>
          <li>Target-State Design</li>
          <li>API & Data Governance</li>
          <li>Controlled Implementation & Validation</li>
          <li>Impact Measurement</li>
        </ul>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <h3>Let’s Connect</h3>
        <p>snehith.moturi10@gmail.com</p>
        <p>© 2026 Snehith Moturi</p>
      </footer>

    </div>
  );
}

export default App;
