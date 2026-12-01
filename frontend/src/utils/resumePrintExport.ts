export interface PrintableResume {
  fullName: string;
  email: string;
  education: string;
  skills: string[];
  projects: string[];
  experience: string;
}

export function exportResumeToPrint(resume: PrintableResume): void {
  const win = window.open("", "_blank", "width=850,height=1000");
  if (!win) return;

  const skillsList = resume.skills.join(" • ");
  const projectsHtml = resume.projects.map((p) => `<li>${p}</li>`).join("");

  win.document.write(`
    <html>
      <head>
        <title>${resume.fullName} - Resume</title>
        <style>
          body { font-family: Arial, sans-serif; color: #111827; padding: 32px; line-height: 1.5; }
          h1 { margin-bottom: 4px; }
          h2 { border-bottom: 1px solid #d1d5db; padding-bottom: 4px; margin-top: 20px; font-size: 16px; }
        </style>
      </head>
      <body>
        <h1>${resume.fullName}</h1>
        <div>${resume.email}</div>
        <h2>Education</h2>
        <p>${resume.education}</p>
        <h2>Technical Skills</h2>
        <p>${skillsList}</p>
        <h2>Projects</h2>
        <ul>${projectsHtml}</ul>
        <h2>Experience</h2>
        <p>${resume.experience}</p>
      </body>
    </html>
  `);
  win.document.close();
  win.focus();
  win.print();
}
