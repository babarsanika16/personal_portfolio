import React from 'react'

function Contact() {
  return (
    <section id="contact" className="py-16 px-4 md:px-8 bg-base-200">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">Get In Touch</h2>
          <p className="text-base-content/70 mt-2">Feel free to reach out for opportunities or questions</p>
        </div>

        <div className="card bg-base-100 shadow-xl border border-base-300">
          <form className="card-body gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Your Name</span>
              </label>
              <input type="text" placeholder="sanika babar" className="input input-bordered w-full" required />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Your Email</span>
              </label>
              <input type="email" placeholder="sanoo@example.com" className="input input-bordered w-full" required />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Message</span>
              </label>
              <textarea placeholder="Write your message here..." className="textarea textarea-bordered w-full h-32" required></textarea>
            </div>

            <div className="card-actions justify-end mt-4">
              <button type="submit" className="btn btn-primary btn-block">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact