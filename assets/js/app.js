
document.addEventListener("DOMContentLoaded", async () => {

  // Display current date
  const label = document.getElementById("todayLabel");

  if (label) {
    label.textContent = new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  // Mobile sidebar toggle
  const toggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");

  if (toggle && sidebar) {
    toggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  // WORKING LOGOUT FUNCTION
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async (event) => {
      event.preventDefault();

      if (!confirm("Are you sure you want to logout?")) {
        return;
      }

      logoutBtn.style.pointerEvents = "none";
      logoutBtn.style.opacity = "0.5";

      try {
        // Get CSRF security token
        const csrfResponse = await fetch("api/csrf.php", {
          credentials: "same-origin"
        });

        const csrfData = await csrfResponse.json();

        if (!csrfResponse.ok || !csrfData.csrf_token) {
          throw new Error("Could not get security token.");
        }

        // Send logout request
        const response = await fetch("api/auth/logout.php", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "X-CSRF-Token": csrfData.csrf_token
          }
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Logout failed.");
        }

        // Redirect to login page
        window.location.replace("login.html");

      } catch (error) {
        alert(error.message);

        logoutBtn.style.pointerEvents = "";
        logoutBtn.style.opacity = "";
      }
    });
  }

  // Check current page
  const page = window.location.pathname.split("/").pop();

  if (page === "") {
    window.location.replace("login.html");
    return;
  }

  // Protect dashboard and other private pages
  if (page !== "login.html" && page !== "register.html") {
    try {
      const response = await fetch("api/auth/me.php", {
        credentials: "same-origin"
      });

      if (!response.ok) {
        window.location.replace("login.html");
      }

    } catch (error) {
      console.error("Session check failed:", error);
      window.location.replace("login.html");
    }
  }

  // Recheck authentication when returning to a cached page
  window.addEventListener("pageshow", async (event) => {
    if (event.persisted) {
      try {
        const response = await fetch("api/auth/me.php", {
          credentials: "same-origin",
          cache: "no-store"
        });

        if (!response.ok) {
          window.location.replace("login.html");
        }
      } catch (error) {
        window.location.replace("login.html");
      }
    }
  });

});
