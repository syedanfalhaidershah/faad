// src/app/page.tsx
import React from "react";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Navigation with Pic and Name */}
      <nav
        style={{
          width: "100%",
          backgroundColor: "#1d4ed8", // blue
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          color: "white",
          fontSize: 22,
          fontWeight: 700,
          marginBottom: 24,
        }}
      >
        <img
          src="/anfal.jpg"
          alt="Anfal Haider"
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid white",
          }}
        />
        <span>Anfal Haider</span>
      </nav>

      {/* Introduction */}
      <section style={{ maxWidth: 700, padding: "0 16px", textAlign: "center" }}>
        <p style={{ fontSize: 18, lineHeight: 1.7, color: "#0f172a" }}>
          Mera naam <strong style={{ color: "#dc2626" }}>Anfal Haider</strong> hai.  
          Main ek <span style={{ color: "#16a34a", fontWeight: 600 }}>AI ka student</span> hoon.  
          Mujhe technology, coding, aur machine learning mein bohot zyada interest hai.  
          Main naye tools aur frameworks seekhna pasand karta hoon aur future mein AI projects aur 
          innovations pe kaam karne ka irada rakhta hoon.  
          Yeh simple website meri pehchan aur introduction ke liye banayi gayi hai.
        </p>
      </section>
    </main>
  );
}
