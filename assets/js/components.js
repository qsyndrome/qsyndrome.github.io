(function () {
  "use strict";

  var DATA = window.SITE_DATA || {};
  var SITE_BRAND = DATA.brand || "qsyndrome";
  var FOOTER_COPY = DATA.footerCopy || "\u00A9 2026 qsyndrome";
  var NAV_ITEMS = DATA.nav || [
    { href: "/", label: "Home" },
    { href: "/series/", label: "Series" },
    { href: "/about/", label: "About" },
  ];
  var SERIES_LIST = DATA.series || [];
  var POSTS_LIST = DATA.posts || [];

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getPostSlug(el) {
    var attr = el.getAttribute("slug");
    if (attr) return attr;
    var m = (window.location.pathname || "").match(/\/posts\/([^/]+)\/?/);
    return m ? m[1] : "";
  }

  function getSeriesSlug(el) {
    var attr = el.getAttribute("slug");
    if (attr) return attr;
    var m = (window.location.pathname || "").match(/\/series\/([^/]+)\/?/);
    return m ? m[1] : "";
  }

  function findPost(slug) {
    for (var i = 0; i < POSTS_LIST.length; i++) {
      if (POSTS_LIST[i].slug === slug) return POSTS_LIST[i];
    }
    return null;
  }

  function findSeries(slug) {
    if (!slug) return null;
    for (var i = 0; i < SERIES_LIST.length; i++) {
      if (SERIES_LIST[i].slug === slug) return SERIES_LIST[i];
    }
    return null;
  }

  function getSeriesPosts(seriesSlug) {
    var items = POSTS_LIST.filter(function (post) {
      return post.series === seriesSlug;
    }).slice();
    items.reverse();
    items.sort(function (a, b) {
      var ao = typeof a.seriesOrder === "number" ? a.seriesOrder : 0;
      var bo = typeof b.seriesOrder === "number" ? b.seriesOrder : 0;
      return ao - bo;
    });
    return items;
  }

  function mountOrbits() {
    if (!document.body || document.querySelector(".bg-orbits")) return;
    var wrap = document.createElement("div");
    wrap.className = "bg-orbits";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" preserveAspectRatio="xMaxYMax slice" fill="none">\n' +
      '  <g transform="rotate(-12 1240 940)">\n' +
      '    <ellipse cx="1240" cy="940" rx="195" ry="172" stroke="var(--orbit-stroke-faint)" stroke-width="1" stroke-dasharray="4 6" vector-effect="non-scaling-stroke"/>\n' +
      '    <ellipse cx="1240" cy="940" rx="300" ry="264" stroke="var(--orbit-stroke)" stroke-width="1.1" vector-effect="non-scaling-stroke"/>\n' +
      '    <ellipse cx="1240" cy="940" rx="477" ry="420" stroke="var(--orbit-stroke)" stroke-width="1.1" vector-effect="non-scaling-stroke"/>\n' +
      '    <ellipse cx="1240" cy="940" rx="762" ry="670" stroke="var(--orbit-stroke)" stroke-width="1.1" vector-effect="non-scaling-stroke"/>\n' +
      '    <ellipse cx="1240" cy="940" rx="1338" ry="1177" stroke="var(--orbit-stroke)" stroke-width="1.1" vector-effect="non-scaling-stroke"/>\n' +
      "  </g>\n" +
      '  <ellipse cx="1240" cy="940" rx="1540" ry="1290" transform="rotate(-7 1240 940)" stroke="var(--orbit-stroke-faint)" stroke-width="1" stroke-dasharray="6 8" vector-effect="non-scaling-stroke"/>\n' +
      "</svg>";
    document.body.insertBefore(wrap, document.body.firstChild);
  }

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      mountOrbits();
      if (this.dataset.rendered) return;
      this.dataset.rendered = "true";

      var activeOverride = this.getAttribute("active");
      var path = window.location.pathname || "/";

      var navLinksHtml = NAV_ITEMS.map(function (item) {
        var isActive = activeOverride
          ? activeOverride === item.href
          : item.href === "/"
            ? path === "/" || path === "/index.html"
            : path === item.href || path.indexOf(item.href) === 0;
        var cls = isActive ? "nav-link is-active" : "nav-link";
        var ariaCurrent = isActive ? ' aria-current="page"' : "";
        return '<a href="' + escapeHtml(item.href) + '" class="' + cls + '"' + ariaCurrent + ">" + escapeHtml(item.label) + "</a>";
      }).join("\n        ");

      this.innerHTML =
        '<header class="site-header">\n' +
        '  <div class="container header-inner">\n' +
        '    <a class="site-brand" href="/">' + escapeHtml(SITE_BRAND) + "</a>\n" +
        '    <nav class="site-nav" aria-label="Primary">\n' +
        '      <div class="nav-group">\n' +
        "        " + navLinksHtml + "\n" +
        '        <span class="nav-divider" aria-hidden="true"></span>\n' +
        '        <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Toggle color theme" title="Toggle light/dark theme">\n' +
        '          <span class="theme-icon-light" aria-hidden="true">&#9788;</span>\n' +
        '          <span class="theme-icon-dark" aria-hidden="true">&#9790;</span>\n' +
        "        </button>\n" +
        "      </div>\n" +
        "    </nav>\n" +
        "  </div>\n" +
        "</header>";

      var toggleBtn = this.querySelector("#theme-toggle");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
          var current = document.documentElement.getAttribute("data-theme") || "light";
          var next = current === "dark" ? "light" : "dark";
          document.documentElement.setAttribute("data-theme", next);
          try {
            localStorage.setItem("theme", next);
          } catch (e) {
            // Ignore storage errors in private browsing
          }
        });
      }
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      if (this.dataset.rendered) return;
      this.dataset.rendered = "true";

      this.innerHTML =
        '<footer class="site-footer">\n' +
        '  <div class="container footer-inner">\n' +
        '    <span class="footer-copy">' + escapeHtml(FOOTER_COPY) + "</span>\n" +
        "  </div>\n" +
        "</footer>";
    }
  }

  class PostList extends HTMLElement {
    connectedCallback() {
      if (this.dataset.rendered) return;
      this.dataset.rendered = "true";

      var rows = POSTS_LIST.map(function (post) {
        return (
          '  <li class="post-row">\n' +
          '    <time class="post-row-date" datetime="' + escapeHtml(post.date) + '">' + escapeHtml(post.date) + "</time>\n" +
          '    <div class="post-row-main">\n' +
          '      <a class="post-row-title" href="/posts/' + escapeHtml(post.slug) + '/">' + escapeHtml(post.title) + "</a>\n" +
          '      <p class="post-row-summary">' + escapeHtml(post.summary) + "</p>\n" +
          "    </div>\n" +
          "  </li>"
        );
      }).join("\n");

      this.innerHTML = '<ul class="post-list">\n' + rows + "\n</ul>";
    }
  }

  class SeriesList extends HTMLElement {
    connectedCallback() {
      if (this.dataset.rendered) return;
      this.dataset.rendered = "true";

      var items = SERIES_LIST.map(function (series) {
        var count = getSeriesPosts(series.slug).length;
        var countLabel = count === 1 ? "1 part" : count + " parts";
        return (
          '  <section class="hub-item">\n' +
          '    <div class="hub-head">\n' +
          '      <h2><a href="/series/' + escapeHtml(series.slug) + '/">' + escapeHtml(series.title) + "</a></h2>\n" +
          '      <span class="hub-count">' + escapeHtml(countLabel) + "</span>\n" +
          "    </div>\n" +
          '    <p class="hub-desc">' + escapeHtml(series.description) + "</p>\n" +
          "  </section>"
        );
      }).join("\n");

      this.innerHTML = '<div class="hub-list">\n' + items + "\n</div>";
    }
  }

  class SeriesPosts extends HTMLElement {
    connectedCallback() {
      if (this.dataset.rendered) return;
      this.dataset.rendered = "true";

      var seriesSlug = getSeriesSlug(this);
      var posts = getSeriesPosts(seriesSlug);
      if (!posts.length) {
        this.innerHTML = '<p class="empty-state">No notes in this series yet.</p>';
        return;
      }

      var rows = posts.map(function (post, idx) {
        return (
          '  <li class="post-row">\n' +
          '    <span class="series-index">Part ' + (idx + 1) + "</span>\n" +
          '    <div class="post-row-main">\n' +
          '      <a class="post-row-title" href="/posts/' + escapeHtml(post.slug) + '/">' + escapeHtml(post.title) + "</a>\n" +
          '      <span class="post-row-meta">' + escapeHtml(post.date) + "</span>\n" +
          '      <p class="post-row-summary">' + escapeHtml(post.summary) + "</p>\n" +
          "    </div>\n" +
          "  </li>"
        );
      }).join("\n");

      this.innerHTML = '<ol class="series-post-list">\n' + rows + "\n</ol>";
    }
  }

  class PostBreadcrumb extends HTMLElement {
    connectedCallback() {
      if (this.dataset.rendered) return;
      this.dataset.rendered = "true";

      var post = findPost(getPostSlug(this));
      var series = post ? findSeries(post.series) : null;

      if (post && series) {
        this.innerHTML =
          '<nav class="breadcrumb" aria-label="Breadcrumb">\n' +
          '  <a href="/">Home</a>\n' +
          '  <span aria-hidden="true">/</span>\n' +
          '  <a href="/series/">Series</a>\n' +
          '  <span aria-hidden="true">/</span>\n' +
          '  <a href="/series/' + escapeHtml(series.slug) + '/">' + escapeHtml(series.title) + "</a>\n" +
          '  <span aria-hidden="true">/</span>\n' +
          "  <span>" + escapeHtml(post.title) + "</span>\n" +
          "</nav>";
      } else {
        this.innerHTML =
          '<nav class="breadcrumb" aria-label="Breadcrumb">\n' +
          '  <a href="/">Home</a>\n' +
          "</nav>";
      }
    }
  }

  class PostSeriesBox extends HTMLElement {
    connectedCallback() {
      if (this.dataset.rendered) return;
      this.dataset.rendered = "true";

      var post = findPost(getPostSlug(this));
      var series = post ? findSeries(post.series) : null;

      if (!series) {
        this.hidden = true;
        this.innerHTML = "";
        return;
      }

      this.hidden = false;
      this.innerHTML =
        '<aside class="series-box" aria-label="Series navigation">\n' +
        '  <div class="series-box-head">\n' +
        '    Series: <a href="/series/' + escapeHtml(series.slug) + '/">' + escapeHtml(series.title) + "</a>\n" +
        "  </div>\n" +
        "</aside>";
    }
  }

  class PostNav extends HTMLElement {
    connectedCallback() {
      if (this.dataset.rendered) return;
      this.dataset.rendered = "true";

      var slug = getPostSlug(this);
      var idx = -1;
      for (var i = 0; i < POSTS_LIST.length; i++) {
        if (POSTS_LIST[i].slug === slug) {
          idx = i;
          break;
        }
      }

      var older = idx >= 0 && idx + 1 < POSTS_LIST.length ? POSTS_LIST[idx + 1] : null;
      var newer = idx > 0 ? POSTS_LIST[idx - 1] : null;

      var olderHtml = older
        ? '    <span class="post-nav-label">Older</span>\n' +
          '    <a href="/posts/' + escapeHtml(older.slug) + '/">&larr; ' + escapeHtml(older.title) + "</a>\n"
        : "";
      var newerHtml = newer
        ? '    <span class="post-nav-label">Newer</span>\n' +
          '    <a href="/posts/' + escapeHtml(newer.slug) + '/">' + escapeHtml(newer.title) + " &rarr;</a>\n"
        : "";

      this.innerHTML =
        '<nav class="post-nav" aria-label="Post navigation">\n' +
        '  <div class="post-nav-slot">\n' +
        olderHtml +
        "  </div>\n" +
        '  <div class="post-nav-slot post-nav-right">\n' +
        newerHtml +
        "  </div>\n" +
        "</nav>";
    }
  }

  var registry = {
    "site-header": SiteHeader,
    "site-footer": SiteFooter,
    "post-list": PostList,
    "series-list": SeriesList,
    "series-posts": SeriesPosts,
    "post-breadcrumb": PostBreadcrumb,
    "post-series-box": PostSeriesBox,
    "post-nav": PostNav,
  };

  Object.keys(registry).forEach(function (tag) {
    if (!customElements.get(tag)) {
      customElements.define(tag, registry[tag]);
    }
  });
})();
