async function getCsrfToken() {
  const response = await fetch("api/csrf.php", { credentials: "same-origin" });
  const data = await response.json();
  if (!response.ok || !data.csrf_token) throw new Error("Could not start a secure session. Check your PHP server.");
  return data.csrf_token;
}

document.addEventListener("DOMContentLoaded", () => {
  const login = document.getElementById("loginForm");
  if (login) login.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = login.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const csrf = await getCsrfToken();
      const response = await fetch("api/auth/login.php", {
        method: "POST", credentials: "same-origin",
        headers: {"Content-Type":"application/json","X-CSRF-Token":csrf},
        body: JSON.stringify({
          email: login.elements.email.value,
          password: login.elements.password.value
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Sign in failed.");
      window.location.href = "index.html";
    } catch (error) {
      alert(error.message);
    } finally {
      button.disabled = false;
    }
  });

  const register = document.getElementById("registerForm");
  if (register) register.addEventListener("submit", async (event) => {
    event.preventDefault();
    const password = register.elements.password.value;
    if (password !== register.elements.confirm_password.value) {
      alert("Passwords do not match.");
      return;
    }
    const button = register.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const csrf = await getCsrfToken();
      const response = await fetch("api/auth/register.php", {
        method: "POST", credentials: "same-origin",
        headers: {"Content-Type":"application/json","X-CSRF-Token":csrf},
        body: JSON.stringify({
          name: register.elements.name.value,
          email: register.elements.email.value,
          password
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Account creation failed.");
      alert("Account created successfully. Please sign in.");
      window.location.href = "login.html";
    } catch (error) {
      alert(error.message);
    } finally {
      button.disabled = false;
    }
  });
});
