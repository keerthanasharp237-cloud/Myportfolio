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
          <img src="/image/keerthu.jpg" alt="profile"/>
        </div>
      </div>
      <div class="col-md-6">
        <p>Hello! I’m Keerthana, a passionate Full Stack Developer specializing in creating dynamic,responsive web applications using React, Node.js, and Java. I love learning new technologies and improving performance with clean, efficient code.</p>
      </div>
    </div>
 

   {/*-- Education Section --*/}
<div className="education-container">
  <div className="education-card">
    <h4 className="text-primary">Bachelor of Physics</h4>
    <p>Government Arts and Science College, Karur</p>
    <p>2022 - 2025</p>
    <span className="badge bg-primary">Percentage: 69.86%</span>
  </div>
  
  <div className="education-card">
    <h4 className="text-success">Higher Secondary</h4>
    <p>Government Girls Higher Secondary School, Karur</p>
    <p>2020 - 2022</p>
    <span className="badge bg-success">Percentage: 76%</span>
  </div>

  <div className="education-card">
    <h4 className="text-danger">High School</h4>
    <p>Government High School, Vangappalayam, Karur</p>
    <p>2015 - 2020</p>
    <span className="badge bg-danger">Percentage: 69%</span>
  </div>
</div>

 </section>


    </>
  );
};
