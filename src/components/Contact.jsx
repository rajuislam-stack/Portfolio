import { useRef, useState } from "react";
import { formFields } from "../data";
import { contactInfoData } from "../data";
import { servicesOfferedData } from "../data";
import { connectLinksData } from "../data";
import { motion } from "framer-motion";


export default function Contact() {
  const [result, setResult] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  let ref = useRef(null);

  async function handleSubmit(e){
     e.preventDefault();
     setResult("Sending...");
     setIsSubmitting(true);

     const formData = new FormData(e.target);
     formData.append("access_key",import.meta.env.VITE_WEB3FORMS_KEY);

     try{
      const response = await fetch("https://api.web3forms.com/submit",{
        method: "POST",
        body: formData,
      })
      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully!");
        e.target.reset(); 
      } else {
        setResult("Something went wrong. Please try again.");
      }
      
     }
     catch(error){
        setResult("Network error. Check your connection.");
     }
      finally{
        setIsSubmitting(false);

      clearTimeout(ref.current);
      ref.current =  setTimeout(() => {
          setResult('');
        }, 8000);
      }
  }



const formFieldsElement = formFields.map((formFieldsObj)=>{
   return <div key={formFieldsObj.id}>
            <p className="field-label">{formFieldsObj.label}</p>
            <div className="input-wrap">
               <span className="input-icon"><i className={formFieldsObj.icon}></i></span>
               <input className="input-field" type={formFieldsObj.type} name={formFieldsObj.name} placeholder={formFieldsObj.placeholder} required/>
            </div>
   </div>
})


 
const contactInfoElement = contactInfoData.map((contactInfoObj)=>{
   return <a key={contactInfoObj.id} 
            href={contactInfoObj.href}
            className="contact-row"
            >

           <span className="icon-box">
            <i className={contactInfoObj.faIcon}></i>
            </span>

           <div>
               <p className="info-label">{contactInfoObj.label}</p>
                <br />
               <p className="text-sm font-semibold">{contactInfoObj.value}</p>
           </div>
    </a>
})


const servicesOfferedElement =  servicesOfferedData.map((servicesOfferedObj)=>{
   return <div key={servicesOfferedObj.id} 
            className="card flex flex-col gap-2"
            >

           <span className="icon-box icon-box-flame">
            <i className={servicesOfferedObj.faIcon}></i>
            </span> <br />

               <p className="font-semibold">{servicesOfferedObj.title}</p>
                <br />
               <p className="text-sm text-muted">{servicesOfferedObj.subtitle}</p>
     </div>
})

const connectLinksElement =  connectLinksData.map((connectLinksObj)=>{
   return <a key={connectLinksObj.id} 
             className="action-btn justify-center"
             href={connectLinksObj.url}
             target="_blank"
             rel="noopener noreferrer"
            >

            <span>
            <i className={connectLinksObj.faIcon}></i>
            </span> 

            <span>{connectLinksObj.label}</span>
     </a>
})

  return (
    <div className="section">
     
      <div className="section-head">
      <span className="eyebrow" id="contact">Get In Touch</span>
      <h1 className="section-title">Let's Work Together</h1>
      <p className="section-desc">Ready to bring structured ideas and clean interfaces to life? Let's discuss your project, bug fixes, or collaboration needs and build something dependable together. I'm always open to new projects, freelance work, and learning opportunities.</p>
      </div>

     
      <div className="grid w-full gap-6 lg:grid-cols-2">
          <div className="w-full">
            <form className="card flex w-full flex-col gap-4" onSubmit={handleSubmit}>
               <h2>
                  <i className="fa-regular fa-paper-plane mr-2"></i>
                   Send Message
               </h2>
               
               { formFieldsElement}
               
               <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending...": "Send Message"}
               </button>

               {result && <p className="text-sm m-2 text-red-200">{result}</p>}
          </form>
          </div>
          
          <div className="flex w-full flex-col gap-6">
             <div>
               <h2>Contact Information</h2>
              {contactInfoElement}
             </div>

             <div className="flex flex-col gap-4">
               <h2>Services Offered</h2>
               <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                 {servicesOfferedElement}
               </div>
             </div>

             <div>
               <h2>Connect With Me</h2>
                <div className="grid grid-cols-2 gap-2">
                  {connectLinksElement}
                </div>
             </div>

             <div className="status-bar">
                <span >
                  <i className="fa-solid fa-circle-dot animate-pulse text-emerald-400" ></i>
                </span>
                 
                 <div>
                  <p>Available for Projects</p>
                  <p>Ready to start new builds and collaborations</p>
                 </div>

                 <span>
                  <motion.i 
                  className="fa-solid fa-arrow-right text-green-400"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  initial={{ x: 0 }}
                  >
                  </motion.i>
                 </span>
             </div>
          </div>
      </div>
    </div>
  )
}
