(function () {
      var toast = document.querySelector('.toast');
      var timer;

      function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(timer);
        timer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
      }

      document.querySelectorAll('.copy-email').forEach(function (button) {
        button.addEventListener('click', function () {
          var email = button.getAttribute('data-email');
          if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(email).then(function () {
              showToast('Email copied');
            }).catch(function () {
              showToast(email);
            });
          } else {
            var text = document.createElement('textarea');
            text.value = email;
            text.setAttribute('readonly', '');
            text.style.position = 'fixed';
            text.style.opacity = '0';
            document.body.appendChild(text);
            text.select();
            try {
              document.execCommand('copy');
              showToast('Email copied');
            } catch (error) {
              showToast(email);
            }
            document.body.removeChild(text);
          }
        });
      });
    }());

    // Feather theme picker — top bar only, 15 flagships + Auto, preview only
    (function () {
      var THEMES = {
        "sandstone":     { mode:"light" },
        "paper-light":   { mode:"light" },
        "midday-sunlit": { mode:"light" },
        "morning-rose":  { mode:"light" },
        "forest":        { mode:"dark" },
        "obsidian":      { mode:"dark" },
        "golden-hour":   { mode:"dark" },
        "calm-lavender": { mode:"dark" },
        "tokyo-night":   { mode:"dark" },
        "catppuccin":    { mode:"dark" },
        "dracula":       { mode:"dark" },
        "nord":          { mode:"dark" },
        "espresso":      { mode:"dark" },
        "rosewood":      { mode:"dark" },
        "heaven":        { mode:"light" }
      };
      var root = document.documentElement;
      var selectNav = document.getElementById("theme-select-nav");
      var currentChoice = "sandstone";
      function autoTheme(){ var h = new Date().getHours(); return (h >= 21 || h < 7) ? "forest" : "sandstone"; }
      function applyTheme(name){
        if (!THEMES[name]) name = "sandstone";
        root.setAttribute("data-theme", name);
        root.style.colorScheme = THEMES[name].mode;
      }
      function choose(choice){
        currentChoice = choice;
        if (selectNav && selectNav.value !== choice) selectNav.value = choice;
        applyTheme(choice === "auto" ? autoTheme() : choice);
      }
      if (selectNav) selectNav.addEventListener("change", function(){ choose(selectNav.value); });
      applyTheme("sandstone");
      setInterval(function(){ if (currentChoice === "auto") applyTheme(autoTheme()); }, 60000);
    })();
