import heroImg from '../assets/raju-studio.jpg';
import {motion} from 'framer-motion';


export default function Hero() {
  return (
    <>
     
      <div className="hero" id="home">
        <div className="order-2 flex flex-col gap-4 md:order-1">
          <div className="chip">👋 Hello, I'm</div>
          <h1 className="hero-title text-gradient">MD RAJU ISLAM</h1>

          <h2 className="hero-role">Full-Stack PHP & Laravel Developer</h2>

          <p>"Crafting scalable full-stack web apps with React, PHP & Tailwind — driven by a deep love for problem solving and clean architecture."</p>

          <div className="flex gap-2">
            <a className="btn btn-primary" href="mailto:lifeslow1234r@gmail.com" >
             <i className="fa-regular fa-envelope"></i>
              Let's Connect
            </a> 

            <a className="btn btn-secondary" href='/Md_Raju_Islam_CV.pdf' target="_blank" rel="noopener noreferrer">
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
              View CV
            </a>
          </div>

          <div className="flex gap-4">
             <a className="btn-icon" href="https://github.com/rajuislam-stack" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github"></i>
             </a>

              <a className="btn-icon" href="https://web.facebook.com/profile.php?id=61597006561575" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-facebook-f"></i>
              </a>

             <a className="btn-icon" href="https://wa.me/8801755474787" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-whatsapp"></i>
             </a>
          </div>

        </div>

        <div className="order-1 md:order-2 shrink-0">
          <img src={heroImg} alt="myImg" className="hero-photo"/>
        </div>
      </div>

      
    
      <div className="scroll-hint">
        <p>SCROLL TO EXPLORE</p>
        <motion.i 
          className="fa-solid fa-arrow-down"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          initial={{ y: 0 }}
        >
        </motion.i>
      </div>
   </>
  )
}
