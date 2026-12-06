import { aboutInfo } from "../data";
import { statsData } from "../data";
import { coreStrengths } from "../data";

export default function About() {
  return (
    <div className="section" id="about">
      {/* index.css About section styles added here; remove this comment after checking. */}

      <div className="section-head">
        <span className="eyebrow">About Me</span>

        <h1 className="section-title">Crafting Digital Excellence</h1>

        <p className="section-desc">A full-stack developer and problem solver dedicated to building exceptional user experiences and clean code architecture.</p>
      </div>


      {/* index.css About cards and metrics added here; remove this comment after checking. */}
      <div className="grid w-full gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
              <div className="card">
                  <h1 className="text-xl sm:text-2xl">Hello! I'm Raju Islam</h1>

                  <p>
                    I'm a passionate <strong className="text-brand">Full-Stack Developer</strong> based in Bangladesh, focused on crafting modern, high-performance web applications. <br /> <br />

                    With expertise in <strong className="text-flame">React, Tailwind CSS, PHP, and JavaScript</strong>, I specialize in building scalable, user-centric interfaces. My dedication to problem-solving and clean code enables me to deliver efficient digital solutions. <br /><br />

                    Currently pursuing my higher secondary studies, I balance rigorous academic life with intensive software development , constantly pushing the boundaries of what's possible in modern web development.

                  </p>

              </div>

              <div className="grid grid-cols-2 gap-3">
                  {aboutInfo.map((aboutInfoObj)=>(
                     <div className="info-tile" key={aboutInfoObj.id}>
                         <p className="info-label">{aboutInfoObj.label}</p>
                         <h3 className="text-sm sm:text-base">{aboutInfoObj.value}</h3>
                     </div>
                  ))}
              </div>

          </div>

          <div className="flex flex-col gap-4">
             <div className="grid grid-cols-2 gap-3">
                 {statsData.map((statsDataObj)=>(
                    <div className="card text-center" key={statsDataObj.id}>
                        <span className="icon-box mx-auto">
                          <i className={statsDataObj.icon}></i>
                        </span>
                        <h1 className="metric-label mt-2">{statsDataObj.label}</h1>
                        <p className="metric">{statsDataObj.value}</p>
                    </div>
                 ))}
             </div>

             <div className="flex flex-col gap-2">
               {coreStrengths.map((coreStrengthsObj)=>(
                  <div className="card flex gap-3" key={coreStrengthsObj.id}>
                     <div className="icon-box">
                      <i className={coreStrengthsObj.icon}></i>
                     </div>
                     
                     <div>
                      <h1 className="text-lg">{coreStrengthsObj.title}</h1>

                      <p>{coreStrengthsObj.description}</p>
                     </div>
                 </div>
               ))}

             </div>
          </div>
      </div>


    </div>
  )
}
