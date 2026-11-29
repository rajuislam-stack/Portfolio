
export default function Hero() {
  return (
    <>
      <div className="flex flex-col md:flex-row gap-4 max-w-full mt-20" id="home">
        <div className="order-2 md:order-1">
          <div>👋 Hello, I'm</div>
          <h1>MD RAJU ISLAM</h1>

          <h2>Full-Stack Developer | React developer|</h2>

          <p>"Crafting scalable full-stack web apps with React, PHP & Tailwind — driven by a deep love for problem solving and clean architecture."</p>

          <div className="flex gap-2">
            <a href="mailto:lifeslow1234r@gmail.com" target="_blank">
             <i className="fa-regular fa-envelope"></i>
              Let's Connect
            </a> 

            <a href="#">
              <i className="fa-regular fa-circle-down"></i>
              Download CV
            </a>
          </div>

          <div className="flex gap-4">
             <a href="https://github.com/rajuislam-stack" target="_blank">
              <i className="fa-brands fa-github"></i>
             </a>

              <a href="https://web.facebook.com/profile.php?id=61597006561575" target="_blank">
              <i className="fa-brands fa-facebook-f"></i>
              </a>

             <a href="https://wa.me/8801755474787" target="_blank">
              <i className="fa-brands fa-whatsapp"></i>
             </a>
          </div>

        </div>

        <div className="order-1 md:order-2">
          <img src="./src/assets/my-img.jpg" alt="myImg" className="max-w-50 rounded-full"/>
        </div>
      </div>

      
      <div className="flex flex-col items-center w-full">
        <p>SCROLL TO EXPLORE</p>
        <i className="fa-solid fa-arrow-down"></i>
      </div>
   </>
  )
}
