//login form
document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault(); 
  // Get user input
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  // Simulate username/password check
  if (username === "user" && password === "1234") {
      // Redirect to dashboard.html
      window.location.href = './dashboard.html';
  } else {
      alert("Invalid username or password. Try again.");
  }
});