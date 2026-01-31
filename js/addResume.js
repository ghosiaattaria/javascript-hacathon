import { supabase } from './supabaseClient.js'

document.getElementById("saveResume").addEventListener("click", async () => {
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    alert("User not logged in")
    return
  }

 const resume = {
  user_id: user.id,
  title: document.getElementById("title").value,
  personal_info: {
    name: document.getElementById("fullName").value,
    email: document.getElementById("email").value
  },
  skills: document.getElementById("skills").value.split(",").map(s => s.trim()),
  summary: document.getElementById("summary").value,
  template: document.getElementById("template").value,

  // 👇 ADD THIS
 education: [],
experience: [],
projects: [],
languages: [],
image_url: ""
}


  const { error } = await supabase.from("resumes").insert([resume])

  if (error) {
    alert(error.message)
  } else {
    alert("Resume Saved!")
    window.location.href = "dashboard.html"
  }
})
