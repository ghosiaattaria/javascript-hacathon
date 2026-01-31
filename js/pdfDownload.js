function downloadPDF() {
  const element = document.getElementById("resumePreview")
  html2pdf().from(element).save("resume.pdf")
}
