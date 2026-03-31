document.addEventListener("DOMContentLoaded", () => {

  /* ================= DEFAULT USER ================= */
  if (!localStorage.getItem("users")) {
    let defaultUser = {
      "test@gmail.com": {
        name: "Test User",
        password: "1234"
      }
    };
    localStorage.setItem("users", JSON.stringify(defaultUser));
  }

  /* ================= LOGIN ================= */
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      let email = document.getElementById("loginEmail").value.trim().toLowerCase();
      let pass = document.getElementById("loginPassword").value;

      let users = JSON.parse(localStorage.getItem("users") || "{}");

      if (!users[email] || users[email].password !== pass) {
        document.getElementById("loginError").innerText =
          "Invalid email or password";
      } else {

        const user = {
          name: users[email].name,
          email: email
        };

        localStorage.setItem("loggedInUser", JSON.stringify(user));

        window.location.href = "landing.html";
      }
    });
  }

  /* ================= SIGNUP ================= */
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();

      let name = document.getElementById("signupName").value.trim();
      let email = document.getElementById("signupEmail").value.trim().toLowerCase();
      let pass = document.getElementById("signupPassword").value;
      let confirm = document.getElementById("signupConfirm").value;

      let users = JSON.parse(localStorage.getItem("users") || "{}");

      if (users[email]) {
        document.getElementById("signupError").innerText = "Email already exists";
        return;
      }

      if (pass !== confirm) {
        document.getElementById("signupError").innerText = "Passwords do not match";
        return;
      }

      users[email] = { name, password: pass };

      localStorage.setItem("users", JSON.stringify(users));

      localStorage.setItem("loggedInUser", JSON.stringify({ name, email }));

      window.location.href = "landing.html";
    });
  }

  /* ================= USER SESSION ================= */
  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (loggedUser) {
    const welcomeField = document.getElementById("welcomeUser");
    if (welcomeField) {
      let name = loggedUser.name;
      name = name.charAt(0).toUpperCase() + name.slice(1);
      welcomeField.innerText = name;
    }
  }

  /* ================= LOGOUT ================= */
  const logoutButton = document.getElementById("logoutBtn");

  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      localStorage.removeItem("loggedInUser");
      window.location.href = "index.html";
    });
  }

  /* ================= HOME PAGE ================= */
  if (document.getElementById("analyzeBtn")) {

    document.querySelectorAll(".toggle-group").forEach(group => {
      group.querySelectorAll("button").forEach(btn => {
        btn.onclick = () => {
          group.querySelectorAll("button")
            .forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
        };
      });
    });

    document.getElementById("analyzeBtn").onclick = () => {

      let screen = document.getElementById("screenTime").value;
      let night = document.querySelector("#nightUsage .active");
      let device = document.querySelector("#deviceType .active");
      let internet = document.querySelector("#internetUsage .active");

      if (!screen || !night || !device || !internet) {
        document.getElementById("formError").innerText =
          "Please fill all fields";
        return;
      }

      const data = {
        screenTime: Number(screen),
        nightUsage: night.dataset.value,
        device: device.dataset.value,
        internet: internet.dataset.value
      };

      localStorage.setItem("impactData", JSON.stringify(data));

      window.location.href = "results.html";
    };
  }

});