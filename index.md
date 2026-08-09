---
layout: default
title: Engineering Notebook
---

<style>

  /* Override Jekyll Minima's native layout constraints */
  .wrapper {
    max-width: 100% !important;
    padding-right: 40px !important;
    padding-left: 40px !important;
  }
  
  main.page-content {
    padding: 0 !important;
  }

  /* Bold "Engineering Notebook" masthead for the sidebar */
  .notebook-title {
    font-size: 2rem;
    font-weight: 900;
    letter-spacing: -0.5px;
    color: #fff;
    line-height: 1.15;
    margin: 4px 0 18px;
    padding-bottom: 14px;
    border-bottom: 2px solid #5c6bc0;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  }

  /* Global Reset for Dashboard Layout */
  body, html {
    margin: 0; padding: 0;
    height: 100vh;
    overflow: hidden; /* Prevents global page scroll */
    background-color: #1e1e1e;
  }

  /* 2-Column Layout Container: 30% Left, 70% Right
     Height leaves room for the site header so nothing gets clipped */
  .blog-container {
    display: grid;
    grid-template-columns: 3fr 7fr;
    gap: 32px;
    height: calc(100vh - 64px);
    padding: 20px;
    box-sizing: border-box;
    max-width: 1400px;
    margin: 0 auto;
  }

  /* Independent Scrollable Columns */
  .left-sidebar, .right-content {
    height: 100%;
    overflow-y: auto;
    padding-right: 12px;
    padding-bottom: 40px; /* Breathing room at bottom */
  }

  /* Custom Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: rgba(0,0,0,0.1); }
  ::-webkit-scrollbar-thumb { background: #555; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: #888; }

  /* Shared Card Styling */
  .card-box {
    background-color: #2b2b2b;
    border-radius: 8px;
    padding: 14px; /* More compact */
    margin-bottom: 16px;
    border: 1px solid rgba(255, 255, 255, 0.05);
  }

  /* Folder System (Accordion) */
  .year-folder {
    margin-bottom: 8px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }
  .year-folder summary {
    font-size: 0.85rem;
    font-weight: 600;
    color: #e0e0e0;
    cursor: pointer;
    padding: 6px 0;
    list-style-type: none; /* Hide default arrow */
    display: flex;
    justify-content: space-between;
  }
  .year-folder summary::after { content: '+'; color: #8c9eff; }
  .year-folder[open] summary::after { content: '-'; }
  
  .folder-content {
    max-height: 160px; /* Limits to ~5 items before scrolling */
    overflow-y: auto;
    padding: 8px 0 8px 12px;
  }

  /* Compact Index Items */
  .index-item { margin-bottom: 8px; }
  .index-title {
    display: block;
    font-size: 0.82rem; /* Compact font */
    color: #ccc;
    text-decoration: none;
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .index-title:hover { color: #8c9eff; }

  /* Left Sidebar: Category Tags */
  .cat-btn {
    display: inline-block;
    background: #3a3a3a;
    color: #ccc;
    padding: 3px 8px;
    border-radius: 4px;
    font-size: 0.75rem; /* Compact font */
    margin: 4px 4px 0 0;
    text-decoration: none;
    cursor: pointer;
    border: 1px solid transparent;
  }
  .cat-btn:hover, .cat-btn.active-tag { 
    background: rgba(92,107,192,0.2); 
    color: #8c9eff; 
    border-color: #5c6bc0;
  }

  /* Right Column: Search Box (compact, not full-width) */
  .search-box {
    width: 100%;
    max-width: 320px;
    background: #2b2b2b;
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #fff;
    padding: 8px 14px;
    border-radius: 8px;
    font-size: 0.85rem;
    margin-bottom: 20px;
    outline: none;
    box-sizing: border-box;
  }
  .search-box:focus { border-color: #5c6bc0; }

  /* Right Column: Center Posts */
  .post-card {
    background-color: #2b2b2b;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    transition: opacity 0.2s ease;
  }
  .post-title {
    font-size: 1.4rem; /* Slightly reduced for compactness */
    margin: 8px 0;
    line-height: 1.2;
  }
  .post-title a { color: #e0e0e0; text-decoration: none; }
  .post-title a:hover { color: #8c9eff; }

  /* 3-Line Preview Constraint */
  .post-preview {
    font-size: 0.88rem; /* Smaller preview font */
    color: #9e9e9e;
    line-height: 1.5;
    margin-bottom: 12px;
    display: -webkit-box;
    -webkit-line-clamp: 3; /* Forces exactly 3 lines */
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Right Column: Bottom Intro */
  .intro-section { margin-top: 40px; padding-top: 24px; border-top: 1px solid rgba(255, 255, 255, 0.1); }
  .quote-box {
    font-size: 0.8rem; line-height: 1.5; color: #b0b0b0;
    border-left: 3px solid #5c6bc0; padding-left: 14px; margin-bottom: 12px;
  }
  .bio-text { font-size: 0.85rem; color: #cccccc; line-height: 1.5; }

  @media (max-width: 900px) {
    body, html { overflow: auto; height: auto; }
    .blog-container { grid-template-columns: 1fr; height: auto; overflow: visible; }
    .left-sidebar, .right-content { overflow-y: visible; height: auto; }
  }
</style>

<div class="blog-container">

  <!-- LEFT COLUMN: Post Index & Categories -->
  <aside class="left-sidebar">
    
    <h1 class="notebook-title">Engineering Notebook</h1>

    <!-- Folder System Grouped by Year -->
    <div class="card-box">
      <div style="font-weight: bold; margin-bottom: 12px; font-size: 0.85rem; color: #8c9eff;">📁 Archives</div>
      {% assign postsByYear = site.posts | group_by_exp: "post", "post.date | date: '%Y'" %}
      
      {% for year in postsByYear %}
        <!-- Open the first folder by default -->
        <details class="year-folder" {% if forloop.first %}open{% endif %}>
          <summary>{{ year.name }}</summary>
          <div class="folder-content">
            <ul style="list-style: none; padding: 0; margin: 0;">
              {% for post in year.items %}
                <li class="index-item">
                  <a href="{{ post.url | relative_url }}" class="index-title" title="{{ post.title | escape }}">{{ post.title | escape }}</a>
                </li>
              {% endfor %}
            </ul>
          </div>
        </details>
      {% endfor %}
    </div>

    <!-- Interactive Categories -->
    <div class="card-box">
      <div style="font-weight: bold; margin-bottom: 10px; font-size: 0.85rem; color: #8c9eff;"># Filter by Tag</div>
      <div id="category-filters">
        {% assign all_categories = "" %}
        {% for post in site.posts %}
          {% for category in post.categories %}
            {% assign all_categories = all_categories | append: category | append: "|" %}
          {% endfor %}
        {% endfor %}
        
        {% assign unique_categories = all_categories | split: "|" | uniq | sort %}
        
        {% for category in unique_categories %}
          {% if category != "" %}
            <button class="cat-btn" data-filter="{{ category | downcase }}">{{ category }}</button>
          {% endif %}
        {% endfor %}
      </div>
    </div>
  </aside>

  <!-- RIGHT COLUMN: Search, Posts Feed & Bottom Bio -->
  <main class="right-content" id="scroll-target">
    
    <!-- Search Box -->
    <input type="text" id="search-input" class="search-box" placeholder="Search keywords...">
    
    <!-- Posts Feed -->
    <div class="main-feed" id="post-feed">
      {% for post in site.posts %}
        <!-- Data attributes injected for JS filtering -->
        <article class="post-card" 
                 data-title="{{ post.title | downcase | escape }}" 
                 data-tags="{{ post.categories | join: ',' | downcase }}">
          <div style="display: flex; gap: 6px; margin-bottom: 8px;">
            {% for cat in post.categories %}
              <span style="font-size: 0.7rem; color: #8c9eff; background: rgba(92,107,192,0.1); padding: 2px 6px; border-radius: 4px;">{{ cat }}</span>
            {% endfor %}
          </div>
          <h2 class="post-title">
            <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
          </h2>
          <!-- 3 Line Preview -->
          <div class="post-preview">
            {{ post.excerpt | strip_html }}
          </div>
          <div style="font-size: 0.75rem; color: #757575;">
            📅 {{ post.date | date: "%b %-d, %Y" }}
          </div>
        </article>
      {% endfor %}
    </div>

    <!-- Empty State Message (Hidden by default) -->
    <div id="no-results" style="display: none; text-align: center; color: #757575; padding: 40px 0;">
      No posts match your search or filter criteria.
    </div>

    <!-- Condensed Intro -->
    <div class="intro-section">
      <div style="font-weight: bold; margin-bottom: 12px; font-size: 1rem; color: #e0e0e0;">About the Author</div>
      <div class="quote-box">
        “As you can see, the noise of daily anxiety treats me kindly enough—allowing me, despite the heavy gunfire of system constraints and hardware limits, this quiet walk through the land of ideas.”
        <div style="font-size: 0.7rem; margin-top: 6px; opacity: 0.7;">— Schwarzschild to Einstein (1915)</div>
      </div>
      <p class="bio-text">
        Welcome to my notebook. I write at the intersection of physical hardware and silicon intelligence—focusing on <strong>Computer Architecture</strong>, <strong>Edge AI</strong>, and <strong>Resilient Systems Design</strong>.
      </p>

      <hr style="border: 0; border-top: 1px dashed #333; margin: 20px 0;">

      <div class="quote-box" style="border-left-color: #66bb6a;" lang="de">
        “Wie Sie sehen, meint es der Alltag freundlich mit mir, indem er mir trotz heftigen Geschützfeuers harter Systemgrenzen und Hardware-Beschränkungen diesen Spaziergang im Ideenlande erlaubt.”
      </div>
      <p class="bio-text" style="font-size: 0.8rem; color: #a0a0a0;" lang="de">
        Willkommen in meinem Notizbuch. Ich schreibe an der Schnittstelle von physischer Hardware und Siliziumintelligenz – mit Schwerpunkt auf <strong>Computerarchitektur</strong>, <strong>Edge-KI</strong> und <strong>Resilientem Systemdesign</strong>.
      </p>
    </div>
  </main>
</div>

<!-- Lightweight Client-Side Search & Filter Logic -->
<script>
  document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById('search-input');
    const filterButtons = document.querySelectorAll('.cat-btn');
    const posts = document.querySelectorAll('.post-card');
    const noResultsMsg = document.getElementById('no-results');
    
    let activeFilter = "";

    function filterPosts() {
      const query = searchInput.value.toLowerCase().trim();
      let visibleCount = 0;

      posts.forEach(post => {
        const title = post.getAttribute('data-title');
        const tags = post.getAttribute('data-tags');
        
        const matchesSearch = query === "" || title.includes(query) || tags.includes(query);
        const matchesTag = activeFilter === "" || tags.includes(activeFilter);

        if (matchesSearch && matchesTag) {
          post.style.display = 'block';
          visibleCount++;
        } else {
          post.style.display = 'none';
        }
      });

      noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    // Search Input Event
    searchInput.addEventListener('input', filterPosts);

    // Tag Click Events
    filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const selectedTag = e.target.getAttribute('data-filter');
        
        if (activeFilter === selectedTag) {
          activeFilter = "";
          e.target.classList.remove('active-tag');
        } else {
          activeFilter = selectedTag;
          filterButtons.forEach(b => b.classList.remove('active-tag'));
          e.target.classList.add('active-tag');
        }
        
        // Auto-scroll to top of posts feed when filtering
        document.getElementById('scroll-target').scrollTo({ top: 0, behavior: 'smooth' });
        filterPosts();
      });
    });
  });
</script>