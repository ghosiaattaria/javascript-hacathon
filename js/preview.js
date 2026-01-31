import { supabase } from './supabaseClient.js'

const params = new URLSearchParams(window.location.search)
const id = params.get("id")

async function loadResume() {
  const { data } = await supabase.from("resumes").select("*").eq("id", id).single()

  document.getElementById("resumePreview").innerHTML = `
    <h1>${data.personal_info.name}</h1>
    <p>${data.personal_info.email}</p>
    <h3>Skills</h3>
    <p>${data.skills.join(", ")}</p>
    <h3>Summary</h3>
    <p>${data.summary}</p>
  `
}

loadResume()
