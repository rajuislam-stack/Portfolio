import { contactInfoData } from "../data";
import { servicesOfferedData } from "../data";
import { connectLinksData } from "../data";


export default function Contact() {
 
const contactInfoElement = contactInfoData.map((contactInfoObj)=>{
   return <a key={contactInfoObj.id} 
            href={contactInfoObj.href}
            className="grid grid-cols-2 gap-2 border-2 bg-fuchsia-100 m-2"
            >

           <span className="w-8 bg-violet-100">
            <i className={contactInfoObj.faIcon}></i>
            </span>

           <div>
               <p>{contactInfoObj.label}</p>
                <br />
               <p>{contactInfoObj.value}</p>
           </div>
    </a>
})


const servicesOfferedElement =  servicesOfferedData.map((servicesOfferedObj)=>{
   return <div key={servicesOfferedObj.id} 
            className="flex flex-col gap-2 bg-red-200"
            >

           <span className="w-8 bg-mauve-400">
            <i className={servicesOfferedObj.faIcon}></i>
            </span> <br />

               <p>{servicesOfferedObj.title}</p>
                <br />
               <p>{servicesOfferedObj.subtitle}</p>
     </div>
})

const connectLinksElement =  connectLinksData.map((connectLinksObj)=>{
   return <a key={connectLinksObj.id} 
             className="flex gap-2 justify-around items-center bg-red-100"
             href={connectLinksObj.url}
             target="_blank"
            >

            <span className="w-8 bg-mauve-200">
            <i className={connectLinksObj.faIcon}></i>
            </span> 

            <span>{connectLinksObj.label}</span>
     </a>
})

  return (
    <div className="flex flex-col items-center">
      <span id="contact">Get In Touch</span>
      <h1>Let's Work Together</h1>
      <p>Ready to bring structured ideas and clean interfaces to life? Let's discuss your project, bug fixes, or collaboration needs and build something dependable together. I'm always open to new projects, freelance work, and learning opportunities.</p>

      <div className="flex flex-col md:flex-row gap-2 ">
          <form className="w-full bg-blue-100 m-2">
               <h2>Send Message</h2>
               <label>
                  Your name <br />
                  <input type="text" placeholder="Enter your full name" />
               </label> <br />

               <label>
                  Email address <br />
                  <input type="email" placeholder="Enter your email address" />
               </label> <br />

               <label>
                  Subject <br />
                  <input type="text" placeholder="Project discussion, bug fixing, collaboration, etc." />
               </label> <br />

               <label>
                  Message <br />
                  <textarea className="border-2 " placeholder="Tell me about your project scope, timeline, and requirements...">
                  </textarea>
               </label> <br />

               <input type="submit" value="Send Message" />
          </form>
          
          <div className="w-full m-2 ">
             <div>
               <h2>Contact Information</h2>
              {contactInfoElement}
             </div>

             <div className="flex flex-col gap-2">
               <h2>Services Offered</h2>
               {servicesOfferedElement}
             </div>

             <div>
               <h2>Connect With Me</h2>
                <div className="grid grid-cols-2 gap-2">
                  {connectLinksElement}
                </div>
             </div>

             <div className="grid grid-cols-3 items-center gap-2 m-2 bg-blue-100">
                <span >
                  <i className="fa-solid fa-circle-dot animate-pulse text-emerald-400" ></i>
                </span>
                 
                 <div>
                  <p>Available for Projects</p>
                  <p>Ready to start new builds and collaborations</p>
                 </div>

                 <span>
                  <i class="fa-solid fa-arrow-right"></i>
                 </span>
             </div>
          </div>
      </div>
    </div>
  )
}
