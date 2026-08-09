---
layout: default
title: Engineering Notebook
---

<style>
  /* 3-Column Layout Container */
  .blog-container {
    display: grid;
    grid-template-columns: 220px 1fr 280px;
    gap: 20px;
    margin-top: 10px;
  }

  /* Shared Card Styling */
  .card-box {
    background-color: #2b2b2b;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 16px;
    border: 1px solid rgba(255, 255, 255, 0.05);
  }

  /* Left Sidebar Styling */
  .left-sidebar .nav-item {
    display: block;
    padding: 8px 12px;
    color: #b0b0b0;
    text-decoration: none;
    border-radius: 4px;
    font-size: 0.9rem;
    margin-bottom: 4px;
  }
  .left-sidebar .nav-item:hover, .left-sidebar .nav-item.active {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }

  .cat-btn {
    display: inline-block;
    background: #3a3a3a;
    color: #ccc;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 0.8rem;
    margin: 3px;
    text-decoration: none;
  }
  .cat-btn:hover { background: #5c6bc0; color: #fff; }

  /* Center Posts Styling */
  .post-card {
    background-color: #2b2b2b;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 16px;
    border: 1px solid rgba(255, 255, 255, 0.05);
  }
  .post-title {
    font-size: 1.3rem;
    margin: 8px 0;
  }
  .post-title a {
    color: #e0e0e0;
    text-decoration: none;
  }
  .post-title a:hover { color: #8c9eff; }

  /* Right Sidebar (Condensed Intro & Quotes) */
  .quote-box {
    font-size: 0.82rem;
    line-height: 1.45;
    color: #b0b0b0;
    border-left: 2px solid #5c6bc0;
    padding-left: 10px;
    margin-bottom: 12px;
  }
  .bio-text {
    font-size: 0.85rem;
    color: #cccccc;
    line-height: 1.4;
  }

  /* Responsive Fallback */
  @media (max-width: 900px) {
    .blog-container {
      grid-template-columns: 1fr;
    }
  }
</style>

<div class="blog-container">

  <!-- LEFT COLUMN: Categories & Navigation Index -->
  <aside class="left-sidebar">
    <div class="card-box">
      <div style="font-weight: bold; margin-bottom: 12px; color: #8c9eff;">Navigation</div>
      <a href="/" class="nav-item active">🏠 Home</a>
      <a href="/archive" class="nav-item">📁 Archives</a>
      <a href="/about" class="nav-item">👤 About Me</a>
    </div>

    <div class="card-box">
      <div style="font-weight: bold; margin-bottom: 10px; font-size: 0.9rem; color: #8c9eff;"># Categories</div>
      <div>
        <a href="#arch" class="cat-btn">Architecture</a>
        <a href="#edge-ai" class="cat-btn">Edge AI</a>
        <a href="#systems" class="cat-btn">Systems</a>
        <a href="#hardware" class="cat-btn">Hardware</a>
        <a href="#agents" class="cat-btn">AI Agents</a>
      </div>
    </div>
  </aside>

  <!-- CENTER COLUMN: Primary Posts Feed -->
  <main class="main-feed">
    {% for post in site.posts %}
      <article class="post-card">
        <div style="display: flex; gap: 6px;">
          <span class="cat-btn" style="background: rgba(92,107,192,0.2); color: #8c9eff;">{{ post.categories | first | default: "Engineering" }}</span>
        </div>
        <h2 class="post-title">
          <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
        </h2>
        <p style="font-size: 0.88rem; color: #9e9e9e; margin-bottom: 10px;">
          {{ post.excerpt | strip_html | truncate: 120 }}
        </p>
        <div style="font-size: 0.78rem; color: #757575;">
          📅 {{ post.date | date: "%b %-d, %Y" }}
        </div>
      </article>
    {% endfor %}
  </main>

  <!-- RIGHT COLUMN: Condensed Intro & Quote -->
  <aside class="right-sidebar">
    <div class="card-box">
      <div style="font-weight: bold; margin-bottom: 8px; font-size: 0.95rem;">About / Intro</div>
      
      <!-- English Short Quote & Bio -->
      <div class="quote-box">
        “"As you can see, the noise of daily anxiety treats me kindly enough—allowing me, despite the heavy gunfire of system constraints and hardware limits, this quiet walk through the land of ideas."”
        <div style="font-size: 0.75rem; margin-top: 4px; opacity: 0.7;">— Schwarzschild to Einstein (1915)</div>
      </div>
      
      <p class="bio-text">
        Welcome to my notebook. I write at the intersection of physical hardware and silicon intelligence—focusing on <strong>Computer Architecture</strong>, <strong>Edge AI</strong>, and <strong>Resilient Systems Design</strong>.
      </p>

      <hr style="border: 0; border-top: 1px solid #444; margin: 12px 0;">

      <!-- Condensed German Quote & Bio -->
      <div class="quote-box" style="border-color: #66bb6a;" lang="de">
        “"Wie Sie sehen, meint es der Alltag freundlich mit mir, indem er mir trotz heftigen Geschützfeuers harter Systemgrenzen und Hardware-Beschränkungen diesen Spaziergang im Ideenlande erlaubt."”
      </div>
      <p class="bio-text" style="font-size: 0.8rem; color: #a0a0a0;" lang="de">
        Arbeit an Hardware-Software-Co-Design, deterministischer Ausführung und hardwarenaher Optimierung.
      </p>
    </div>
  </aside>

</div>