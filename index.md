---
layout: default
title: Engineering Notebook
---

<style>
  /* 2-Column Layout Container: 30% Left, 70% Right */
  .blog-container {
    display: grid;
    grid-template-columns: 3fr 7fr;
    gap: 32px;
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

  /* Left Sidebar: Post Index */
  .index-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .index-item {
    margin-bottom: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }
  .index-item:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }
  .index-title {
    display: block;
    font-size: 0.95rem;
    color: #e0e0e0;
    text-decoration: none;
    font-weight: 500;
    margin-bottom: 4px;
    line-height: 1.3;
  }
  .index-title:hover { color: #8c9eff; }
  .index-date {
    font-size: 0.75rem;
    color: #757575;
  }

  /* Left Sidebar: Category Tags */
  .cat-btn {
    display: inline-block;
    background: #3a3a3a;
    color: #ccc;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 0.8rem;
    margin: 4px 4px 0 0;
    text-decoration: none;
  }
  .cat-btn:hover { background: #5c6bc0; color: #fff; }

  /* Right Column: Center Posts */
  .post-card {
    background-color: #2b2b2b;
    border-radius: 8px;
    padding: 28px; /* Increased padding for larger presence */
    margin-bottom: 24px;
    border: 1px solid rgba(255, 255, 255, 0.05);
  }
  .post-title {
    font-size: 1.8rem; /* Larger Title */
    margin: 12px 0;
    line-height: 1.2;
  }
  .post-title a {
    color: #e0e0e0;
    text-decoration: none;
  }
  .post-title a:hover { color: #8c9eff; }

  /* Right Column: Bottom Intro */
  .intro-section {
    margin-top: 48px;
    padding-top: 32px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }
  .quote-box {
    font-size: 0.85rem;
    line-height: 1.5;
    color: #b0b0b0;
    border-left: 3px solid #5c6bc0;
    padding-left: 14px;
    margin-bottom: 12px;
  }
  .bio-text {
    font-size: 0.9rem;
    color: #cccccc;
    line-height: 1.5;
  }

  /* Responsive Fallback */
  @media (max-width: 900px) {
    .blog-container {
      grid-template-columns: 1fr;
    }
  }
</style>

<div class="blog-container">

  <!-- LEFT COLUMN (30%): Post Index & Categories -->
  <aside class="left-sidebar">
    
    <!-- Dynamic Post Index -->
    <div class="card-box">
      <div style="font-weight: bold; margin-bottom: 16px; color: #8c9eff; border-bottom: 1px solid #444; padding-bottom: 8px;">📝 Post Index</div>
      <ul class="index-list">
        {% for post in site.posts %}
          <li class="index-item">
            <a href="{{ post.url | relative_url }}" class="index-title">{{ post.title | escape }}</a>
            <span class="index-date">📅 {{ post.date | date: "%b %-d, %Y" }}</span>
          </li>
        {% endfor %}
      </ul>
    </div>

    <!-- Dynamic Categories -->
    <div class="card-box">
      <div style="font-weight: bold; margin-bottom: 12px; font-size: 0.9rem; color: #8c9eff;"># Categories</div>
      <div>
        {% for category in site.categories %}
          <a href="/category/{{ category | first | slugify }}" class="cat-btn">{{ category | first }}</a>
        {% endfor %}
      </div>
    </div>
  </aside>

  <!-- RIGHT COLUMN (70%): Primary Posts Feed & Bottom Bio -->
  <main class="right-content">
    
    <!-- Posts Feed -->
    <div class="main-feed">
      {% for post in site.posts %}
        <article class="post-card">
          <div style="display: flex; gap: 6px;">
            {% for cat in post.categories %}
              <span class="cat-btn" style="background: rgba(92,107,192,0.2); color: #8c9eff; margin: 0;">{{ cat }}</span>
            {% endfor %}
          </div>
          <h2 class="post-title">
            <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
          </h2>
          <p style="font-size: 0.95rem; color: #9e9e9e; margin-bottom: 16px; line-height: 1.6;">
            {{ post.excerpt | strip_html | truncate: 250 }}
          </p>
          <div style="font-size: 0.85rem; color: #757575;">
            📅 {{ post.date | date: "%b %-d, %Y" }}
          </div>
        </article>
      {% endfor %}
    </div>

    <!-- Condensed Intro (Placed at the bottom of the feed) -->
    <div class="intro-section">
      <div style="font-weight: bold; margin-bottom: 16px; font-size: 1.1rem; color: #e0e0e0;">About the Author</div>
      
      <!-- English -->
      <div class="quote-box">
        “As you can see, the noise of daily anxiety treats me kindly enough—allowing me, despite the heavy gunfire of system constraints and hardware limits, this quiet walk through the land of ideas.”
        <div style="font-size: 0.75rem; margin-top: 6px; opacity: 0.7;">— Schwarzschild to Einstein (1915)</div>
      </div>
      <p class="bio-text">
        Welcome to my notebook. I write at the intersection of physical hardware and silicon intelligence—focusing on <strong>Computer Architecture</strong>, <strong>Edge AI</strong>, and <strong>Resilient Systems Design</strong>.
      </p>

      <hr style="border: 0; border-top: 1px dashed #444; margin: 24px 0;">

      <!-- Deutsch -->
      <div class="quote-box" style="border-left-color: #66bb6a;" lang="de">
        “Wie Sie sehen, meint es der Alltag freundlich mit mir, indem er mir trotz heftigen Geschützfeuers harter Systemgrenzen und Hardware-Beschränkungen diesen Spaziergang im Ideenlande erlaubt.”
      </div>
      <p class="bio-text" style="font-size: 0.85rem; color: #a0a0a0;" lang="de">
        Arbeit an Hardware-Software-Co-Design, deterministischer Ausführung und hardwarenaher Optimierung.
      </p>
    </div>

  </main>
</div>