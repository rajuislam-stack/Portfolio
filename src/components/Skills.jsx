import { Icon } from '@iconify/react';
import { skillsData } from '../data';
import { highlightsData } from '../data';

export default function Skills() {
  return (
    <div className="section">
      
      <div className="section-head">
       <div className="eyebrow" id='stack'>Technical Skills & Tools</div>

       <h3 className="section-title">Modern Web Technologies &amp; Active Learning Stack</h3>

       <p className="section-desc">A practical toolkit built through daily coding practice—combining strong frontend styling with robust PHP backend fundamentals and ongoing database integration.</p>
      </div>


       
        <div className="grid grid-cols-3 w-full  md:flex md:flex-wrap gap-4 sm:gap-6">
          {skillsData.map((skillsObj)=>(
             <div className="skill-tile max-w-40 w-full" key={skillsObj.id}>
                <Icon icon={skillsObj.icon} className='w-13 h-13' />
                <p>{skillsObj.name}</p>
             </div>
          ))}
       </div>


      
       <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
         {highlightsData.map((highlightsObj)=>(
            <div className="card card-hover" key={highlightsObj.id}>
              <h3 className="metric">{highlightsObj.metric}</h3>
              <h4 className="metric-label">{highlightsObj.title}</h4>
              <p>{highlightsObj.description}</p>
            </div>
         ))}
       </div>
  
    </div>
  )
}
