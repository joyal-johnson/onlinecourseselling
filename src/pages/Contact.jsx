import React from 'react'

function Contact() {
  return (
    <div className="container my-5">
      <h2>Contact Us</h2>
      <form className="col-md-6">
        <input className="form-control mb-3" placeholder="Your Name" />
        <input className="form-control mb-3" placeholder="Email" />
        <textarea className="form-control mb-3" placeholder="Message"></textarea>
        <button className="btn btn-primary">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
