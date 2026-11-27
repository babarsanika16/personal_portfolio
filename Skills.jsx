import React from 'react'

function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "DaisyUI"]
    },
    {
      category: "Tools & Workflow",
      skills: ["Git & GitHub", "Vite", "VS Code", "npm / pnpm", "Responsive Design"]
    },
    {
      category: "Concepts",
      skills: ["Component Lifecycle", "Hooks (useState, useEffect)", "State Management", "REST APIs"]
    }
  ]

  return (
    <section id="skills" className="py-16 px-4 md:px-8 bg-base-200">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">Skills & Technologies</h2>
          <p className="text-base-content/70 mt-2">Tools and technologies I use to build projects</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((group, index) => (
            <div key={index} className="card bg-base-100 shadow-md border border-base-300">
              <div className="card-body">
                <h3 className="card-title text-xl text-primary">{group.category}</h3>
                <div className="flex flex-wrap gap-2 mt-4">
                  {group.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="badge badge-outline badge-lg p-3 hover:badge-primary transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills