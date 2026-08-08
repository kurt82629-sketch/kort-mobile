// ==========================================
// KORT MOBILE ADMIN LOGIN
// ==========================================

// IMPORTANT:
// Ilagay dito ang iyong Supabase Project URL
// at Publishable Key.
//
// HUWAG ilagay dito ang Supabase Secret Key.

const SUPABASE_URL = "https://xlihtpeidpszmxyroowx.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_1ksP8oYJuFQKFm2SRApVqg_Jhb8FMfM";


// Create Supabase client
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);


// Login form
const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const message = document.getElementById("message");


// Handle login
loginForm.addEventListener("submit", async function (event) {

  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  message.textContent = "";
  loginButton.disabled = true;
  loginButton.textContent = "Logging in...";

  try {

    const { data, error } =
      await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
      });

    if (error) {
      throw error;
    }

    if (!data.session) {
      throw new Error("Login session was not created.");
    }

    message.textContent = "Login successful. Opening admin dashboard...";

    // Temporary:
    // We will create admin-dashboard.html next.
    window.location.href = "admin-dashboard.html";

  } catch (error) {

    console.error("Login error:", error);

    message.textContent =
      "Login failed: " + error.message;

    loginButton.disabled = false;
    loginButton.textContent = "Login →";
  }

});
