import{Button} from "bootstrap";
import React from "react";


export function About(){
  return (
    <>
     <section class="about container" id="about">
    <h2 class="section-title">About</h2>
    <div class="row align-items-center">
      <div class="col-md-6">
        <div class="profile-img">
          <img src="/KEERTHU.jpg" alt="profile"/>
        </div>
      </div>
      <div class="col-md-6">
        <p>Hello! I’m Keerthana, a passionate Full Stack Developer specializing in creating dynamic, responsive web applications using React, Node.js, and Java. I love learning new technologies and improving performance with clean, efficient code.</p>
      </div>
    </div>
  </section>


 <section class="skills container" id="skills">
    <h2 class="section-title">Skills</h2>
    <div class="d-flex flex-wrap justify-content-center">
      <div class="skill-logo">HTML</div>
      <div class="skill-logo">CSS</div>
      <div class="skill-logo">JS</div>
      <div class="skill-logo">React</div>
      <div class="skill-logo">Node</div>
      <div class="skill-logo">Java</div>
    </div>
  </section>


<section class="contact container" id="contact">
    <h2 class="section-title">Contact</h2>
    <div class="row">
      <div class="col-md-6 contact-info">
        <p><strong>Mail:</strong> keerthana@gmail.com</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Address:</strong> Chennai, India</p>
        <p><strong>GitHub:</strong> github.com/keerthana</p>
        <p><strong>LinkedIn:</strong> linkedin.com/in/keerthana</p>
      </div>
      <div class="col-md-6">
        <form>
          <div class="mb-3">
            <input type="email" class="form-control" placeholder="Your Email"/>
          </div>
          <div class="mb-3">
            <textarea class="form-control" rows="4" placeholder="Your Message"></textarea>
          </div>
          <button class="btn btn-accent">Send</button>
        </form>
      </div>
    </div>
  </section>

  <footer>
    © 2025 Keerthana Santhi — All Rights Reserved
  </footer>

    </>
  );
};
