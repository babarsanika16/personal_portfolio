import React from 'react'

function About() {
  return (
    <section id="about" className="py-16 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
        <p className="text-base-content/70 mt-2">Get to know more about me and my journey</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold"> Hii! i'm sanika babar, a Passionate computer science student and Aspiring full stack devloper from maharashtra,india</h3>
          <p className="text-base-content/80 leading-relaxed">
            I love building modern web applications that provide real value to users. I focus on writing clean, scalable code and delivering seamless user experiences.
          </p>
          <p className="text-base-content/80 leading-relaxed">
            I am currently pursuing my Bachelor's degree in Computer Science and improving my development skills through hands-on projects and practical training.
            Always curious and eager to learn new technologies, solve problems, and collaborate with creative minds.
          </p>
        </div>

        <div className="stats stats-vertical sm:stats-horizontal shadow bg-base-100 border border-base-300">
          <div className="stat">
            <div className="stat-title">Completed</div>
            <div className="stat-value text-primary">10+</div>
            <div className="stat-desc">Projects & Apps</div>
          </div>
          <div className="stat">
            <div className="stat-title">Dedication</div>
            <div className="stat-value text-secondary">100%</div>
            <div className="stat-desc">Clean & Tested Code</div>
          </div>
          <div className="stat">
            <div className="stat-title">Experience</div>
            <div className="stat-value text-accent">Fresher</div>
            <div className="stat-desc">Quick Learner</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
