// app/page.tsx
import { ReactNode, CSSProperties } from "react";

/* CARD COMPONENT */
type CardProps = {
  title: string;
  desc: string;
};

function Card({ title, desc }: CardProps) {
  return (
    <div style={card}>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

/* STYLES */
const hero: CSSProperties = {
  background: "#0f172a",
  color: "#fff",
  padding: "100px 20px",
  textAlign: "center",
};

const heroTitle: CSSProperties = {
  fontSize: "42px",
  marginBottom: "20px",
};

const heroDesc: CSSProperties = {
  maxWidth: "600px",
  margin: "0 auto",
};

const section: CSSProperties = {
  padding: "60px 20px",
  textAlign: "center",
};

const sectionAlt: CSSProperties = {
  ...section,
  background: "#f1f5f9",
};

const grid: CSSProperties = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  flexWrap: "wrap",
  marginTop: "30px",
};

const card: CSSProperties = {
  width: "250px",
  padding: "20px",
  borderRadius: "10px",
  background: "#fff",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
};

const badge: CSSProperties = {
  display: "inline-block",
  margin: "5px",
  padding: "8px 12px",
  background: "#0ea5e9",
  color: "#fff",
  borderRadius: "6px",
};

const buttonPrimary: CSSProperties = {
  marginTop: "20px",
  padding: "10px 20px",
  background: "#0ea5e9",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const footer: CSSProperties = {
  padding: "20px",
  textAlign: "center",
  background: "#0f172a",
  color: "#fff",
};

/* MAIN PAGE */
export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif" }}>
      {/* HERO */}
      <section style={hero}>
        <h1 style={heroTitle}>Kubernetes Observability Stack</h1>
        <p style={heroDesc}>
          Monitor, visualize and troubleshoot your Kubernetes workloads with a
          unified observability platform.
        </p>
        <button style={buttonPrimary}>Get Started</button>
      </section>

      {/* FEATURES */}
      <section style={section}>
        <h2>Core Features</h2>
        <div style={grid}>
          <Card title="Metrics" desc="Monitor cluster performance using Prometheus." />
          <Card title="Logging" desc="Centralized logging with Loki & Fluent Bit." />
          <Card title="Tracing" desc="Distributed tracing with Tempo & OpenTelemetry." />
        </div>
      </section>

      {/* STACK */}
      <section style={sectionAlt}>
        <h2>Technology Stack</h2>
        <div>
          {["Kubernetes", "Prometheus", "Grafana", "Loki", "Tempo"].map(
            (item) => (
              <span key={item} style={badge}>
                {item}
              </span>
            )
          )}
        </div>
      </section>

      {/* CTA */}
      <section style={section}>
        <h2>Ready to deploy?</h2>
        <p>Launch your observability stack in minutes.</p>
        <button style={buttonPrimary}>Deploy Now</button>
      </section>

      {/* FOOTER */}
      <footer style={footer}>
        © 2026 Kubernetes Observability Stack Solutions
      </footer>
    </main>
  );
}