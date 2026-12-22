(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function showAll() {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  function start() {
    document.documentElement.classList.add("js");

    if (reduce.matches) {
      showAll();
      return;
    }

    var nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px 18% 0px", threshold: 0.01 }
    );

    nodes.forEach(function (el) {
      observer.observe(el);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", function () {
      if (reduce.matches) showAll();
    });
  }
})();
