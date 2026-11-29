import { connectLinksData } from "../data";

export default function Footer() {
  let currentDate = new Date();
  let currentYear = currentDate.getFullYear();

const connectLinksElement =  connectLinksData.map((connectLinksObj)=>{
   return <a key={connectLinksObj.id} 
             className="bg-red-100"
             href={connectLinksObj.url}
             target="_blank"
            >

            <span className="w-8 bg-purple-100">
            <i className={connectLinksObj.faIcon}></i>
            </span> 
     </a>
})

  return (
    <div className="bg-black/10 w-full flex flex-col gap-2 items-center justify-start md:flex-row md:justify-around ">
        <div className="flex flex-col justify-center items-start">
          <h2>Md Raju Islam</h2>
          <p>Full-Stack Web & Frontend Developer • PHP, Laravel & React</p>
        </div>

        <p> © {currentYear} Made with <i className="fa-solid fa-code text-cyan-900"></i> by Raju Islam</p>

        <div className="flex gap-2">
           {connectLinksElement}
           <a href="https://www.youtube.com/@lifeslowR" target="_blank">
             <i className="fa-brands fa-youtube"></i>
           </a>
        </div>
    </div>
  )
}
