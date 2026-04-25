"use client";

import type { CSSProperties } from "react";

export default function Home() {
  return (
    <main style={pageStyle}>
      <div style={blob1}></div>
      <div style={blob2}></div>

      <div style={wrapper}>
        <div style={cardStyle}>
          <div style={badge}>Early access — London launch</div>

          <p style={brandStyle}>@JoinMola</p>

          <h1 style={titleStyle}>
            Dental care, without the hassle.
          </h1>

          <p style={subtitleStyle}>
            Join the waitlist to get early access when we launch.
          </p>

          {/* Features */}
          <div style={featureGrid}>
            <div style={featureItem}>
              <span style={icon}>📍</span>
              <div style={featureTextWrap}>
                <span style={featureTitle}>Any dentist</span>
                <span style={featureText}>
                  No extra cost, no restrictions
                </span>
              </div>
            </div>

            <div style={featureItem}>
              <span style={icon}>⚡</span>
              <div style={featureTextWrap}>
                <span style={featureTitle}>Book in seconds</span>
                <span style={featureText}>
                  No calls, no waiting
                </span>
              </div>
            </div>

            <div style={featureItem}>
              <span style={icon}>💳</span>
              <div style={featureTextWrap}>
                <span style={featureTitle}>Flexible payment</span>
                <span style={featureText}>
                  Pay now or spread the cost
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            action="https://formspree.io/f/xojybqnv"
            method="POST"
            style={formStyle}
          >
            <input
              type="text"
              name="name"
              placeholder="First name"
              required
              style={inputStyle}
              onFocus={focus}
              onBlur={blur}
            />

            <input
              type="email"
              name="email"
              placeholder="Email address"
              required
              style={inputStyle}
              onFocus={focus}
              onBlur={blur}
            />

            <input
              type="text"
              name="postcode"
              placeholder="Postcode (for launch area)"
              required
              style={inputStyle}
              onFocus={focus}
              onBlur={blur}
            />

            <input
              type="hidden"
              name="_redirect"
              value="https://joinmola.com/thanks"
            />

            <button style={buttonStyle}>Get early access</button>

            <p style={disclaimerStyle}>
              No spam. Only early access updates.
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}

/* ===== Interactions ===== */

const focus = (e: React.FocusEvent<HTMLInputElement>) => {
  e.target.style.border = "1px solid #4F3AA3";
  e.target.style.boxShadow = "0 0 0 3px rgba(79,58,163,0.15)";
};

const blur = (e: React.FocusEvent<HTMLInputElement>) => {
  e.target.style.border = "1px solid #DADDF0";
  e.target.style.boxShadow = "none";
};

/* ===== Styles ===== */

const pageStyle: CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  overflow: "hidden",
  background:
    "linear-gradient(160deg, #EEF0FF 0%, #E6E8FB 50%, #F7F8FF 100%)",
  padding: "20px",
};

const wrapper: CSSProperties = {
  width: "100%",
  maxWidth: "480px",
};

const blob1: CSSProperties = {
  position: "absolute",
  width: "500px",
  height: "500px",
  background: "radial-gradient(circle, #4F3AA3 0%, transparent 65%)",
  borderRadius: "50%",
  top: "-150px",
  left: "-150px",
  opacity: 0.35,
};

const blob2: CSSProperties = {
  position: "absolute",
  width: "450px",
  height: "450px",
  background: "radial-gradient(circle, #C0568A 0%, transparent 65%)",
  borderRadius: "50%",
  bottom: "-150px",
  right: "-150px",
  opacity: 0.3,
};

const cardStyle: CSSProperties = {
  position: "relative",
  background: "rgba(255,255,255,0.95)",
  backdropFilter: "blur(8px)",
  padding: "32px",
  borderRadius: "20px",
  boxShadow: "0 25px 80px rgba(31, 42, 122, 0.15)",
  width: "100%",
  textAlign: "center",
  zIndex: 2,
};

const badge: CSSProperties = {
  display: "inline-block",
  fontSize: "12px",
  fontWeight: 600,
  color: "#4F3AA3",
  background: "rgba(79,58,163,0.1)",
  padding: "6px 10px",
  borderRadius: "999px",
  marginBottom: "12px",
};

const brandStyle: CSSProperties = {
  fontWeight: 500,
  color: "#1F2A7A",
  marginBottom: "10px",
};

const titleStyle: CSSProperties = {
  fontSize: "28px",
  color: "#1F2A7A",
  marginBottom: "8px",
  fontWeight: 600,
  letterSpacing: "-0.4px",
  lineHeight: "1.3",
};

const subtitleStyle: CSSProperties = {
  color: "#3F4570",
  marginBottom: "18px",
  fontSize: "15px",
  fontWeight: 500,
};

const featureGrid: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  marginBottom: "20px",
  textAlign: "left",
};

const featureItem: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  background: "rgba(79, 58, 163, 0.06)",
  padding: "12px 14px",
  borderRadius: "10px",
  border: "1px solid rgba(79,58,163,0.08)",
};

const icon: CSSProperties = {
  width: "28px",
  height: "28px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "18px",
  flexShrink: 0,
};

const featureTextWrap: CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const featureTitle: CSSProperties = {
  fontWeight: 600,
  fontSize: "14px",
  color: "#1F2A7A",
};

const featureText: CSSProperties = {
  fontSize: "13px",
  color: "#6B6F8D",
  marginTop: "2px",
};

const formStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const inputStyle: CSSProperties = {
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #DADDF0",
  fontSize: "14px",
  outline: "none",
  background: "#FAFBFF",
  transition: "all 0.2s ease",
  color: "#1F2A7A",
};

const buttonStyle: CSSProperties = {
  marginTop: "10px",
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg, #4F3AA3, #C0568A)",
  color: "white",
  fontSize: "16px",
  fontWeight: 600,
  cursor: "pointer",
};

const disclaimerStyle: CSSProperties = {
  fontSize: "12px",
  color: "#8A8FA8",
  marginTop: "6px",
};
