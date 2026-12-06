import { Icon } from "@iconify/react"


export default function ServiceCard({servicesObj}) {
  return (
    <div className="card card-hover relative z-10 flex flex-col gap-4 max-w-[90%] w-full ml-4 md:ml-8  md:w-[60%]">
    
      <h3>{servicesObj.title}</h3>

      <div className="flex gap-4">

         <div className="flex justify-center items-center gap-2">
          <Icon icon="lucide:code"/> 
          <span>{servicesObj.role}</span>
         </div>
        
          <div className="flex justify-center items-center gap-2">
            <Icon icon="lucide:check-circle"/> 
            <span>{servicesObj.badge}</span>
          </div>
      </div>
  
     <p>{servicesObj.summary}</p>

      <div>
        <h5 className="flex items-center gap-2">
        <Icon icon="lucide:briefcase-business"/> 
        Available For
        </h5>
         
         <ul className="flex flex-col gap-4">
           {servicesObj.deliverables.map((text,i)=>{
            return(<li key={i} className="flex items-center gap-4">
               <span className="bullet"></span>
                <span>{text}</span>
            </li>)
         })}
         </ul>
      </div>


      <div>
        <h3 className=" flex justify-start items-center">
          <Icon icon="lucide:code-2"/>
          Technologies Used
        </h3>
      
        <ul className="flex flex-wrap gap-4">
          {servicesObj.technologies.map((tech,i)=>{
            return(<li key={i} className="chip">
                  {tech}
            </li>)
          })}
        </ul>

      </div>




    </div>
  )
}
