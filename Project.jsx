import React from 'react'

function Project() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "Modern responsive portfolio built with React, Vite, Tailwind CSS and DaisyUI.",
      tags: ["React", "Tailwind CSS", "DaisyUI"],
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80",
      liveLink: "https://example.com", 
      codeLink: "https://github.com"  
    },
    {
      title: "Alumnilink",
      desc: "A web platform connecting college alumni and students for mentorship, career networking, and campus updates.",
      tags: ["Django", "JavaScript", "CSS", "HTML"],
      img: "https://sdmcollegehonnavar.com/wp-content/uploads/2026/03/pngegg-1024x1024.png",
      liveLink: "", 
      codeLink: "https://github.com/babarsanika16/alumnilink.git"
    },
    {
      title: "Task Management App",
      desc: "Productivity application featuring task tracking, filtering, and local persistence.",
      tags: ["React", "Hooks", "DaisyUI"],
      img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=500&q=80",
      liveLink: "https://example.com", // इथे Live Demo लिंक टाका
      codeLink: "https://github.com"    // इथे GitHub कोड लिंक टाका
    }
  ]

  return (
    <section id="projects" className="py-16 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
        <p className="text-base-content/70 mt-2">Some of the works and applications I've built</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj, idx) => (
          <div key={idx} className="card bg-base-100 shadow-lg border border-base-300 hover:shadow-2xl transition-all duration-300">
            <figure className="h-48 overflow-hidden">
              <img src={proj.img} alt={proj.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            </figure>
            <div className="card-body">
              <h3 className="card-title">{proj.title}</h3>
              <p className="text-sm text-base-content/80">{proj.desc}</p>
              <div className="card-actions justify-start mt-2">
                {proj.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="badge badge-secondary badge-sm">{tag}</span>
                ))}
              </div>
              <div className="card-actions justify-end mt-4">
                <a
                  href={proj.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline"
                >
                  Code
                </a>
                {proj.liveLink && proj.liveLink !== "" ? (
                  <a
                    href={proj.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    Live Demo
                  </a>
                ) : (
                  <button className="btn btn-sm btn-disabled opacity-50 cursor-not-allowed">
                    Coming Soon
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Project
