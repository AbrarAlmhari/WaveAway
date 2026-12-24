// Settings functionality
document.addEventListener("DOMContentLoaded", () => {
  const settingsBtn = document.getElementById("settings-btn");
  const settingsPanel = document.getElementById("settings-panel");
  const userNameInput = document.getElementById("user-name");
  const userAgeInput = document.getElementById("user-age");
  const userBirthdayInput = document.getElementById("user-birthday");
  const themeToggle = document.getElementById("theme-toggle");
  const saveSettingsBtn = document.getElementById("save-settings");
  const welcomeBanner = document.getElementById("welcome-banner");

  // Load saved settings
  loadSettings();

  // Toggle settings panel
  settingsBtn.addEventListener("click", () => {
    settingsPanel.classList.toggle("active");
  });

  // Close settings panel when clicking outside
  document.addEventListener("click", (event) => {
    if (!settingsPanel.contains(event.target) && 
        !settingsBtn.contains(event.target) && 
        settingsPanel.classList.contains("active")) {
      settingsPanel.classList.remove("active");
    }
  });

  // Save settings
  saveSettingsBtn.addEventListener("click", () => {
    saveSettings();
    settingsPanel.classList.remove("active");
  });

  // Toggle theme immediately while in settings
  themeToggle.addEventListener("change", () => {
    document.body.classList.toggle("light-mode", !themeToggle.checked);
  });

  function saveSettings() {
    const settings = {
      userName: userNameInput.value.trim(),
      userAge: userAgeInput.value.trim(),
      userBirthday: userBirthdayInput.value,
      darkMode: themeToggle.checked,
    };

    localStorage.setItem("waveaway-settings", JSON.stringify(settings));

    // Apply settings
    document.body.classList.toggle("light-mode", !settings.darkMode);

    // Update welcome banner with user name if provided
    updateWelcomeBanner(settings.userName);

    // Show confirmation
    const toast = document.createElement("div");
    toast.classList.add("settings-toast");
    toast.textContent = "Settings saved!";
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
          document.body.removeChild(toast);
        }, 300);
      }, 2000);
    }, 10);
  }

  function loadSettings() {
    const savedSettings = JSON.parse(
      localStorage.getItem("waveaway-settings") ||
        '{"userName":"","userAge":"","userBirthday":"","darkMode":true}'
    );

    // Set input values
    userNameInput.value = savedSettings.userName || "";
    userAgeInput.value = savedSettings.userAge || "";
    userBirthdayInput.value = savedSettings.userBirthday || "";
    themeToggle.checked = savedSettings.darkMode;

    // Apply theme
    document.body.classList.toggle("light-mode", !savedSettings.darkMode);

    // Update welcome banner with user name if provided
    updateWelcomeBanner(savedSettings.userName);
  }

  function updateWelcomeBanner(userName) {
    if (welcomeBanner) {
      if (userName) {
        welcomeBanner.innerHTML = `Welcome <span class="user-name">${userName}</span>! Let's WaveAway your stress!`;
      } else {
        welcomeBanner.textContent = "Welcome! Let's WaveAway your stress!";
      }
    }
  }
});