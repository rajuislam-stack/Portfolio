import { useState } from "react";
import { projectsInfo } from "../data";
import { Icon } from "@iconify/react";



export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentProject = projectsInfo[currentIndex];

  const handlePrevious = ()=>{setCurrentIndex((index)=> index === 0 ? (projectsInfo.length - 1) : (index - 1) )}
 
  function handleNext(){
     setCurrentIndex((index)=> index === projectsInfo.length - 1 ? 0 : (index + 1));
  }


  return (
    <section className="flex w-full flex-col items-center gap-10  py-16  md:py-24 ;">
    
      <div className="section-head">
      <span className="eyebrow" id="works">My Projects</span>

      <h3 className="section-title">Featured Works & Practice Projects</h3>

      <p className="section-desc">A showcase of real-world applications built with clean architecture, modern frontend frameworks, and structured backend logic.</p>
      </div>
  

       <div className="project-stage ">
          
        {/* Background img */}

        <div className="absolute inset-0 z-0  bg-cover bg-no-repeat opacity-60"
        style={{backgroundImage:`url(${currentProject.projectImage})`}}/>
         

         {/*Gredient Overlay */}

        <div className={`absolute inset-0 z-10 transition-all duration-1000 ease-in-out `}
        style={{background:currentProject.overlayGradient}}/>
       

         {/*//left and right button*/}

        <div className="stage-nav ">
           <button onClick={handlePrevious} className="next-prev-btn">
             <Icon icon="mdi:chevron-left" className="text-4xl "></Icon>
           </button>   
         
            <button onClick={handleNext} className="next-prev-btn" >
             <Icon icon="mdi:chevron-right" className="text-4xl"></Icon>
            </button>
        </div>
         

         {/*main content section */}

        <div className="project-layout">
          
            <div className="flex flex-col gap-4 text-white/80 md:col-span-3">
              <h1 className="text-4xl">{currentProject.title}</h1>

               <ul className="flex justify-around w-fit gap-4" >
                 {currentProject.tech.map((t,i)=>{
                  return <li key={i} className="chip chip-glass">
                    {t}
                    </li>
                  
                  })}
               </ul>

               <p>{currentProject.subtitle}</p>

            </div>

            <div className="glass-dark flex flex-col justify-end gap-4 md:col-span-2">
                <h4 className="text-white">Key Features</h4>
                <ul>
                 {currentProject.features.map((f,i)=>{
                   return <li key={i} className="flex gap-2 items-center justify-start">
                   <span className="bullet bg-indigo-500"></span>
                   <span>{f}</span> <br/>
                   </li>
                 })}
                </ul>

                <div className="flex gap-4">
                   <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn"
                    >
                    <Icon icon="mdi:external-link"></Icon>
                    Live URL
                   </a>

                   <a 
                   href={currentProject.githubUrl}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="action-btn"
                   >
                    <Icon icon="mdi:github"></Icon>
                    Source Code
                    </a>
                </div>
            </div>

        </div>
        
       </div>
    

    </section>
  )
}
