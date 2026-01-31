import  supabase  from "./config.js";

document.getElementById("signupBtn").onclick = async () => {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name,
      avatar_url: "https://via.placeholder.com/50" 
      } }
  });

  if (error) {
    alert(error.message);
  } else {
    alert("Signup successful!");
    window.location.href = "login.html";
  }
};