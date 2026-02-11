// Initialize Supabase
const supabase = supabase.createClient(
  'YOUR_SUPABASE_URL',       // replace with your Supabase URL
  'YOUR_PUBLIC_ANON_KEY'     // replace with your anon key
);

// -------- REGISTER FORM --------
/*
document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;

  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password
  });

  if (error) {
    alert('Error: ' + error.message);
  } else {
    alert('Registration successful! Check your email to confirm.');
    e.target.reset();
  }
});
*/
// -------- LOGIN FORM --------
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    alert('Error: ' + error.message);
  } else {
    alert('Login successful!');
    // Redirect to dashboard page
    window.location.href = '../home-page/index.html';
  }
});
