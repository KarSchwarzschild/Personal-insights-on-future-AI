---
layout: default
title: Engineering Notebook
tagline: Silicon, Systems & Edge Intelligence
---

<!-- 1. POSTS SECTION (Top, Prominent & High Visual Impact) -->
<section style="margin-bottom: 3rem; padding: 1.5rem; background: rgba(255, 255, 255, 0.03); border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.1);">
  <h1 style="font-size: 2.2rem; margin-top: 0; margin-bottom: 1.2rem; border-bottom: 2px solid #5c6bc0; padding-bottom: 0.5rem; font-weight: 700;">
    Posts
  </h1>
  <ul style="list-style: none; padding-left: 0; margin: 0;">
    {% for post in site.posts %}
      <li style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <span style="display: block; font-size: 0.9rem; opacity: 0.6; margin-bottom: 0.2rem;">
          {{ post.date | date: "%b %-d, %Y" }}
        </span>
        <h2 style="font-size: 1.5rem; margin: 0;">
          <a href="{{ post.url | relative_url }}" style="text-decoration: none; font-weight: 600;">
            {{ post.title | escape }}
          </a>
        </h2>
      </li>
    {% endfor %}
  </ul>
  <div style="margin-top: 1rem;">
    <a href="{{ "/feed.xml" | relative_url }}" style="font-size: 0.85rem; opacity: 0.7;">subscribe via RSS</a>
  </div>
</section>

<!-- 2. ENGLISH SECTION (Muted Cool Blue Container, Smaller Font) -->
<section style="font-size: 0.88rem; line-height: 1.5; padding: 1.2rem 1.5rem; background-color: rgba(92, 107, 192, 0.08); border-left: 3px solid #5c6bc0; border-radius: 0 6px 6px 0; margin-bottom: 1.5rem;">
  <blockquote style="font-size: 0.85rem; margin: 0 0 1rem 0; font-style: italic; opacity: 0.85;">
    "As you can see, the noise of daily operations treats me kindly enough—allowing me, despite the heavy gunfire of system constraints and hardware limits, this quiet walk through the land of ideas."
    <br><span style="font-style: normal; display: block; margin-top: 0.3rem;">— Adapted from Karl Schwarzschild to Albert Einstein (1915)</span>
  </blockquote>

  <p style="margin-bottom: 0.8rem;">
    Welcome to my engineering notebook. I write at the intersection of physical hardware and silicon intelligence—where <strong>Computer Architecture</strong>, <strong>Edge AI</strong>, and <strong>Resilient Systems Design</strong> converge.
  </p>
  <p style="margin-bottom: 1rem;">
    This space serves as a living record of my explorations into hardware-software co-design, deterministic execution, and low-level optimization. Here, strict constraints aren't bottlenecks; they are the exact boundary conditions that force elegant engineering.
  </p>

  <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.5px;">Core Focus Areas</h4>
  <ul style="padding-left: 1.2rem; margin: 0;">
    <li><strong>Computer Architecture & Hardware:</strong> Memory hierarchies, bus communication, low-latency execution, and microarchitectural trade-offs.</li>
    <li><strong>Edge AI & Embedded Inferenz:</strong> Deploying lean, hardware-aware machine learning models directly onto resource-constrained silicon.</li>
    <li><strong>Backend Architecture & AI Agents:</strong> State-machine control loops, low-overhead agentic workflows, and high-concurrency systems design.</li>
  </ul>
</section>

<!-- 3. DEUTSCH SECTION (Warm Slate/Emerald Container, Smaller Font) -->
<section lang="de" style="font-size: 0.88rem; line-height: 1.5; padding: 1.2rem 1.5rem; background-color: rgba(102, 187, 106, 0.08); border-left: 3px solid #66bb6a; border-radius: 0 6px 6px 0;">
  <h3 style="font-size: 1rem; margin-top: 0; margin-bottom: 0.8rem; color: #a5d6a7;">Deutsch</h3>
  <blockquote style="font-size: 0.85rem; margin: 0 0 1rem 0; font-style: italic; opacity: 0.85;">
    "Wie Sie sehen, meint es der Alltag freundlich mit mir, indem er mir trotz heftigen Geschützfeuers harter Systemgrenzen und Hardware-Beschränkungen diesen Spaziergang im Ideenlande erlaubt."
    <br><span style="font-style: normal; display: block; margin-top: 0.3rem;">— Frei nach Karl Schwarzschild an Albert Einstein (1915)</span>
  </blockquote>

  <p style="margin-bottom: 0.8rem;">
    Willkommen in meinem Ingenieurs-Notizbuch. Ich schreibe an der Schnittstelle von physischer Hardware und Silizium-Intelligenz—wo <strong>Computerarchitektur</strong>, <strong>Edge AI</strong> und <strong>belastbares Systemdesign</strong> aufeinandertreffen.
  </p>
  <p style="margin-bottom: 1rem;">
    Diese Seite dient als fortlaufende Dokumentation meiner Arbeit an Hardware-Software-Co-Design, deterministischer Ausführung und hardwarenaher Optimierung. Strenge Beschränkungen sind hier keine Hindernisse, sondern genau die Randbedingungen, die zu eleganter Technik führen.
  </p>

  <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.5px;">Schwerpunkte</h4>
  <ul style="padding-left: 1.2rem; margin: 0;">
    <li><strong>Computerarchitektur & Hardware:</strong> Speicherhierarchien, Bus-Kommunikation, latenzarme Ausführung und mikroarchitektonische Kompromisse.</li>
    <li><strong>Edge AI & Eingebettete Inferenz:</strong> Schlanke, hardwarenahe KI-Modelle direkt auf ressourcenbeschränkter Hardware—ohne Cloud-Abhängigkeiten.</li>
    <li><strong>Backend-Architektur & KI-Agenten:</strong> Deterministische Zustandsautomaten, schlanke Agenten-Workflows und hochparallele verteilte Systeme.</li>
  </ul>
</section>