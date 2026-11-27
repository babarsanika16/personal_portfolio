import React from 'react'
import profileImg from '../assets/sanika.jpeg'

function Hero() {
  return (
    <div className="hero min-h-[85vh] bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse gap-8 px-6 py-12">
        <div className="avatar">
          <div className="w-64 md:w-80 rounded-2xl shadow-2xl ring-4 ring-primary ring-offset-base-100 ring-offset-4 overflow-hidden">
            <img
              src={profileImg}
              alt="Sanika"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="max-w-xl text-center lg:text-left">
          <span className="badge badge-primary badge-outline mb-2">Welcome to my Portfolio</span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Hi, I'm <span className="text-primary">Sanika</span>
          </h1>
          <p className="py-4 text-base md:text-lg opacity-80">
            ⚪"I turn ideas into impactful digital experiences"<br></br>
            ⚪My Goal: To become a skilled Full Stack Developer and build innovative digital solutions⭐<br></br>
            ⚪Creative Thinker | Aspiring full stack Developer | Lifelong Learner
          </p>
          <div className="flex gap-4 justify-center lg:justify-start">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero