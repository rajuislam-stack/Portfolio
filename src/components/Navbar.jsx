import { useState } from "react";
import { navLinksData } from "../data";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function handleOpen(){
    setIsOpen(true);
  }
  
  function handleClose(){
    setIsOpen(false);
  }
 
  let display;

  if(isOpen){
   display = 'flex';
  }else{
    display = 'hidden';
  }
  
  function renderNavLink(isMobile = false){
    const navLinksDataElements = navLinksData.map((navLinksDataObj)=>{
   return (
     <li key={navLinksDataObj.id}>
       <a className="nav-link" href={navLinksDataObj.href} onClick={isMobile ? handleClose:null}>
         <i className={navLinksDataObj.faIcon}></i>{navLinksDataObj.label}
       </a>
   </li>)
 })
  
 return navLinksDataElements;
  }

 
  return (<>
  
   <header className="navbar-section">
      <a className="logo" href="#home">
        <img src="/raju_islam_logo.png" 
        alt="logo"
        className="w-14 h-14 rounded-full"
         />
      </a>

      <div>

        <nav className="hidden md:flex md:justify-center">
         <ul className="nav-pill">
           {renderNavLink(false)}
         </ul>
       </nav>

       <button className="Menubar flex md:hidden" 
         onClick={handleOpen}
       >
         <i className="fa-solid fa-bars"></i>
       </button>
      </div>

    </header>

     {/* //Modal section */}

     <div className={`fixed inset-0 z-50 ${display} justify-end drawer-overlay`}
     onClick={handleClose}
     >
        <nav className="drawer-panel"
        onClick={(e)=> e.stopPropagation()}
        >

         <ul className="grid grid-cols-1 self-start gap-4">
           {renderNavLink(true)}
         </ul>

         <button className="self-start" onClick={handleClose}>
           <i className="fa-regular fa-x"></i>
         </button>
       </nav>
     </div>

  </>)
}
