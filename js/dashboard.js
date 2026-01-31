import { supabase } from './supabaseClient.js'

const container = document.getElementById("resumeContainer")

async function loadResumes() {
  // Logged-in user
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (!user) return alert("Login first!")

  // Fetch resumes linked to this user
  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", user.id)

  if (error) {
    console.error(error)
    container.innerHTML = "<p>Could not load resumes</p>"
    return
  }

  if (data.length === 0) {
    container.innerHTML = "<p>No resumes found</p>"
    return
  }

  // Render each resume
  container.innerHTML = ""
  data.forEach(resume => {
    container.innerHTML += `
      <div class="card">
        <h3>${resume.title}</h3>
        <button onclick="viewResume('${resume.id}')">View</button>
        <button onclick="editResume('${resume.id}')">Edit</button>
        <button onclick="deleteResume('${resume.id}')">Delete</button>
      </div>
    `
  })
}

window.viewResume = id => window.location.href = `preview.html?id=${id}`
window.editResume = id => window.location.href = `edit-resume.html?id=${id}`
window.deleteResume = async id => {
  await supabase.from("resumes").delete().eq("id", id)
  loadResumes()
}

loadResumes()

