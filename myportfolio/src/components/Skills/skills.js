import{Button} from "bootstrap";
import React from "react";

export function Skills(){
    return(
        <>
        <section class="skills container" id="skills">
    <h2 class="section-title">Skills</h2>
    <div class="d-flex flex-wrap justify-content-center">
      <div class="d-flex flex-wrap justify-content-centCSS logo icon from www.flaticon.comer skill-list">
    <div class="skill-logo" data-tech="html" data-emoji="🔶">HTML</div>
    <div class="skill-logo" data-tech="css"  data-emoji="🎨">CSS</div>
    <div class="skill-logo" data-tech="js"   data-emoji="✳️">JS</div>
    <div class="skill-logo" data-tech="react"data-emoji="⚛️">React</div>
    <div class="skill-logo" data-tech="node" data-emoji="⬢">Node</div>
    <div class="skill-logo" data-tech="java" data-emoji="♨️">Java</div>
  </div>
  </div>
  </section>
        </>
    );
}