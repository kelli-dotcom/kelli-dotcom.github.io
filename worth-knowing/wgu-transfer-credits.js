(function () {
      var progress = document.querySelector('.reading-progress');
      function updateProgress() {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? window.scrollY / max : 0;
        progress.style.width = Math.min(100, Math.max(0, ratio * 100)) + '%';
      }
      window.addEventListener('scroll', updateProgress, { passive: true });
      window.addEventListener('resize', updateProgress);
      updateProgress();

      var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
      var sections = links.map(function (link) { return document.querySelector(link.getAttribute('href')); });
      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            links.forEach(function (link) {
              link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
            });
          });
        }, { rootMargin: '-15% 0px -70% 0px' });
        sections.forEach(function (section) { if (section) observer.observe(section); });
      }
    }());
