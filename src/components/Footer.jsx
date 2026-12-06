import { connectLinksData } from "../data";
import { Icon } from '@iconify/react';

export default function Footer() {
  let currentDate = new Date();
  let currentYear = currentDate.getFullYear();

const connectLinksElement =  connectLinksData.map((connectLinksObj)=>{
   return <a key={connectLinksObj.id} 
             className="btn-icon"
             href={connectLinksObj.url}
             target="_blank"
             rel="noopener noreferrer"
            >

            <span>
            <i className={connectLinksObj.faIcon}></i>
            </span> 
     </a>
})

  return (
    <div className="footer">
       
        <div className="flex flex-col justify-center items-center gap-2 md:items-start">
          <h2>Md Raju Islam</h2>
          <p>Full-Stack Web & Frontend Developer • PHP, Laravel & React</p>
        </div>

        <p> &copy; {currentYear} Made with <i className="fa-solid fa-code text-blue-800"></i> by Raju Islam</p>

        <div className="flex gap-2">
           {connectLinksElement}

           <a href="https://leetcode.com/u/mdrajuislam_programmer/" target="_blank" rel="noopener noreferrer" className="btn-icon">
            <Icon icon="simple-icons:leetcode" className="w-5 h-5"/>
           </a>

           <a href="https://www.youtube.com/@lifeslowR" target="_blank" rel="noopener noreferrer" className="btn-icon">
             <i className="fa-brands fa-youtube"></i>
           </a>
        </div>
    </div>
  )
}
