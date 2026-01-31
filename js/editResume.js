import { supabase } from './supabaseClient.js'

const params = new URLSearchParams(window.location.search)
const resumeId = params.get("id")

// 🔹 Step 1: Load old data
async function loadResume() {
  const { data } = await supabase.from("resumes").select("*").eq("id", resumeId).single()

  document.getElementById("title").value = data.title
  document.getElementById("fullName").value = data.personal_info.name
  document.getElementById("email").value = data.personal_info.email
  document.getElementById("skills").value = data.skills.join(", ")
  document.getElementById("summary").value = data.summary
}

loadResume()

// 🔹 Step 2: Update data
document.getElementById("updateResume").addEventListener("click", async () => {
  const updatedData = {
    title: document.getElementById("title").value,
    personal_info: {
      name: document.getElementById("fullName").value,
      email: document.getElementById("email").value
    },
    skills: document.getElementById("skills").value.split(","),
    summary: document.getElementById("summary").value
  }

  await supabase.from("resumes").update(updatedData).eq("id", resumeId)

  alert("Resume Updated!")
  window.location.href = "dashboard.html"
})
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
