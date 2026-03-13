import{Button} from "bootstrap";
import React from "react";

export function Contact(){
    return(
        <>
        <section class="contact container" id="contact">
    <h2 class="section-title">Contact</h2>
    <div class="row">
      <div class="col-md-6 contact-info">
        <p><strong>Mail:</strong> keerthanasharp@gmail.com</p>
        <p><strong>Phone:</strong> +91 93843 16794</p>
        <p><strong>Address:</strong> Vennaimalai ,karur,TamilNadu ,India</p>
        <p><strong>GitHub:</strong><a href="https://github.com/keerthanasharp237-cloud">github.com/keerthana</a></p>
        <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/keerthana237">https://www.linkedin.com/in/keerthana237</a></p>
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
        </>
    );
}