(function () {
  "use strict";

  // Copy code buttons
  function showCopied(btn) {
    btn.textContent = "Copied";
    setTimeout(function () {
      btn.textContent = "Copy";
    }, 1500);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  var copyButtons = document.querySelectorAll(".copy-btn");
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var block = btn.closest(".code-block");
      if (!block) return;
      var codeEl = block.querySelector("pre");
      if (!codeEl) return;
      var text = codeEl.innerText || codeEl.textContent || "";

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            showCopied(btn);
          },
          function () {
            if (fallbackCopy(text)) showCopied(btn);
          }
        );
      } else if (fallbackCopy(text)) {
        showCopied(btn);
      }
    });
  });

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
