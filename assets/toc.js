/* Builds a nested table of contents from the post's headings and
   highlights the section currently in view. Runs on every post page. */
(function () {
  "use strict";

  function slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  var content = document.querySelector(".post-content");
  var tocNav = document.getElementById("post-toc");
  if (!content || !tocNav) return;

  var headings = content.querySelectorAll("h2, h3, h4");
  if (headings.length === 0) {
    var aside = document.querySelector(".post-toc");
    if (aside) aside.style.display = "none";
    return;
  }

  var used = {};
  var root = document.createElement("ul");
  var currentH2 = null;
  var currentH3 = null;

  headings.forEach(function (h) {
    var text = h.textContent.trim();
    if (!text) return;

    var base = slugify(text) || "section";
    var id = base;
    if (used[base] === undefined) {
      used[base] = 1;
    } else {
      used[base] += 1;
      id = base + "-" + (used[base] - 1);
    }
    h.id = h.id || id;

    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "#" + h.id;
    a.textContent = text;
    li.appendChild(a);

    if (h.tagName === "H2") {
      currentH2 = li;
      currentH3 = null;
      root.appendChild(li);
    } else if (h.tagName === "H3") {
      var h3List = currentH2 ? currentH2.querySelector("ul") : null;
      if (!h3List) {
        h3List = document.createElement("ul");
        (currentH2 || root).appendChild(h3List);
      }
      currentH3 = li;
      h3List.appendChild(li);
    } else if (h.tagName === "H4") {
      var h4List = currentH3 ? currentH3.querySelector("ul") : null;
      if (!h4List) {
        h4List = document.createElement("ul");
        if (currentH3) currentH3.appendChild(h4List);
        else if (currentH2) currentH2.appendChild(h4List);
        else root.appendChild(h4List);
      }
      h4List.appendChild(li);
    }
  });

  tocNav.appendChild(root);

  var links = tocNav.querySelectorAll("a");
  var ids = Array.prototype.map.call(links, function (a) {
    return a.getAttribute("href").slice(1);
  });

  /* Explicit jump: guarantees the click scrolls even where default anchor
     navigation is intercepted, and keeps the scrollspy in sync. */
  links.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var target = document.getElementById(this.getAttribute("href").slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      links.forEach(function (l) { l.classList.remove("active"); });
      this.classList.add("active");
    });
  });

  /* Scrollspy: light up the entry for the section near the top of the viewport */


  function onScroll() {
    var current = null;
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.getBoundingClientRect().top <= 90) current = links[i];
    }
    links.forEach(function (l) { l.classList.remove("active"); });
    if (current) current.classList.add("active");
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
