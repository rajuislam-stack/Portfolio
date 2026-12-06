import { servicesData } from "../data";
import { serviceHighlights } from "../data";
import ServiceCard from "./ServiceCard";
import ServiceHightLightCard from "./ServiceHightLightCard";

export default function Services() {
  return (
    <section id="services" className="section">
   
      <div className="section-head">
        <span className="eyebrow">What I Offer</span>
        <h1 className="section-title">Core Web Services</h1>
        <p className="section-desc">Turning ideas into clean, responsive, and functional web applications — from modern React frontends to full-stack PHP & Laravel solutions and bug fixing.</p>
      </div>


      
      <div className="relative grid w-full gap-4 md:grid-cols-1">
            <div className="timeline-line"/>
            
           {
            servicesData.map((servicesObj)=>{
              return  <ServiceCard servicesObj = {servicesObj} key={servicesObj.id}/>
            })
           }

      </div>


      {/* index.css service highlight cards added here; remove this comment after checking. */}
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {
            serviceHighlights.map((hightlightObj)=>{
              return <ServiceHightLightCard hightlightObj={hightlightObj} key={hightlightObj.id}/>
            })
           }
       </div>
      
    </section>
  )
}
