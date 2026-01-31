import  supabase  from "./config.js";

document.getElementById("loginBtn").onclick = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
    

  });

  if (error) {
    alert(error.message);
  } else {
    window.location.href = "add-resume.html";
  }
};