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
       <a href={navLinksDataObj.href} onClick={isMobile ? handleClose:null}>
         <i className={navLinksDataObj.faIcon}></i>{navLinksDataObj.label}
       </a>
   </li>)
 })
  
 return navLinksDataElements;
  }

 
  return (<>
   <header className="flex justify-between gap-4  fixed top-0 left-0 right-0 bg-gray-100 z-50 p-2 shadow-md">
      <div className="logo">
        <img src="./src/assets/Logo.jpg" 
        alt="logo"
        className="w-10 h-10 rounded-full"
         />
      </div>

      <div>

        <nav className="hidden  md:flex md:justify-center bg-blue-300 ">
         <ul className="flex gap-4">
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
   
     
     <div className={`fixed z-50  inset-0  ${display} justify-end  bg-red-500/20 `}
     onClick={handleClose}
     >
        <nav className="w-[60%] h-screen bg-red-500/50 flex justify-between"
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
