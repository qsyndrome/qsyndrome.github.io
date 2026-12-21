(function () {
  "use strict";

  // Theme toggle
  var toggleBtn = document.getElementById("theme-toggle");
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

  // Copy code buttons
  var copyButtons = document.querySelectorAll(".copy-btn");
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var block = btn.closest(".code-block");
      if (!block) return;
      var codeEl = block.querySelector("pre");
      if (!codeEl) return;
      var text = codeEl.innerText;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied";
          setTimeout(function () {
            btn.textContent = "Copy";
          }, 1500);
        });
      }
    });
  });

  // Tag filters on topic / archive pages
  var filterButtons = document.querySelectorAll("[data-tag-filter]");
  var listContainer = document.querySelector("[data-filterable-list]");
  if (filterButtons.length && listContainer) {
    var items = listContainer.querySelectorAll("[data-tags]");
    var yearGroups = listContainer.querySelectorAll("[data-year-group]");
    var emptyNotice = document.querySelector("[data-filter-empty]");

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var selected = btn.getAttribute("data-tag-filter");
        filterButtons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });

        var visibleCount = 0;
        items.forEach(function (item) {
          var raw = item.getAttribute("data-tags") || "";
          var tags = raw ? raw.split(",") : [];
          var match = selected === "all" || tags.indexOf(selected) !== -1;
          item.classList.toggle("is-hidden", !match);
          if (match) visibleCount += 1;
        });

        yearGroups.forEach(function (group) {
          var hasVisible = group.querySelector("[data-tags]:not(.is-hidden)") !== null;
          group.classList.toggle("is-hidden", !hasVisible);
        });

        if (emptyNotice) {
          emptyNotice.classList.toggle("is-hidden", visibleCount > 0);
        }
      });
    });
  }

  // Active section tracking for desktop TOC
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll(".toc-sidebar .toc-list a")
  );
  if (tocLinks.length && "IntersectionObserver" in window) {
    var headings = tocLinks
      .map(function (link) {
        var id = link.getAttribute("href").slice(1);
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (headings.length) {
      var setActive = function (id) {
        tocLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
        });
      };

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
            }
          });
        },
        { rootMargin: "0px 0px -72% 0px", threshold: 0.1 }
      );

      headings.forEach(function (h) {
        observer.observe(h);
      });
    }
  }
})();
