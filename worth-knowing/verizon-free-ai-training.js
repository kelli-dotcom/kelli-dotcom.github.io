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

      var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () { activate(tab); });
        tab.addEventListener('keydown', function (event) {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          var step = event.key === 'ArrowRight' ? 1 : -1;
          var next = tabs[(index + step + tabs.length) % tabs.length];
          activate(next); next.focus();
        });
      });
      function activate(selected) {
        tabs.forEach(function (tab) {
          var on = tab === selected;
          tab.setAttribute('aria-selected', on ? 'true' : 'false');
          tab.tabIndex = on ? 0 : -1;
          document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
        });
      }

      var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
      var sections = links.map(function (link) { return document.querySelector(link.getAttribute('href')); });
      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            links.forEach(function (link) { link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id); });
          });
        }, { rootMargin: '-15% 0px -70% 0px' });
        sections.forEach(function (section) { if (section) observer.observe(section); });
      }

    }());
