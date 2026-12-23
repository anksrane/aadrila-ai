import { TestLogo } from "../../assets";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoCloseCircleSharp } from "react-icons/io5";
import Anchor from "../ui/Anchor";
import { NavLink } from 'react-router-dom';
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Industries", to: "/industries" },
  { label: "Products", to: "/products" },
  { label: "Blog", to: "/blog" },
  { label: "Contact Us", to: "/contact" },
];

function Header() {
  const [width, setWidth] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() =>{
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  },[])

  const hamClick = ()=>{
    setOpen(prev => !prev);
  }
  return (
    <>
      <div className='w-full flex justify-center mt-3 fixed z-50 
        bg-white supports-backdrop-blur:bg-white/95
          dark:bg-slate-900/10
          backdrop-blur
      '>
        <div className='relative w-full max-w-[1440px] flex justify-between items-center lg:py-4 lg:px-6 px-2 py-2'>
          {/* left Logo */}
          <NavLink to="/"><img src={TestLogo} alt="Logo" className='img-fluid md:max-w-[100%] max-w-[100px]' /></NavLink>

          {/* hamburger */}
          <button className="p-0 md:hidden" onClick={hamClick}><RxHamburgerMenu strokeWidth={1} className="text-primary text-3xl font-black" /></button>

          {/* Menus */}
          {width < 768 ? (
            <div className={`fixed top-[-15px] inset-0 w-full h-screen bg-slate-50/10 border z-[999] 
                    ${!open ? "hidden" : "block"}`}
                    onClick={hamClick}
              >
              {/* Menus */}
              <div className="ms-auto bg-slate-300 w-full max-w-[320px]"
                onClick={(e) => e.stopPropagation()}
                >
                <div className="flex justify-end p-2 pt-6"><button onClick={hamClick}><IoCloseCircleSharp strokeWidth={1} className="text-primary text-3xl"/></button></div>
                <div className="flex text-text-dark flex-col pb-2">
                  {navLinks.map((link)=>(
                    <NavLink key={link.to} to={link.to} className={({ isActive }) =>
                        `font-manrope font-regular text-[16px] p-2 border-b
                      ${isActive ? "text-primary font-semibold" : "text-text-dark"}`}
                      onClick={hamClick}
                      >{link.label}</NavLink>
                  ))}
                  <NavLink to="/" className="p-2 font-manrope font-semibold" onClick={hamClick}>Get a Demo</NavLink>
                </div>
              </div>
            </div>
          ):(
            <>
              <div className="hidden md:flex gap-4 text-text-dark p-2">
                {navLinks.map((link)=>(
                  <NavLink key={link.to} to={link.to} className={({ isActive }) =>
                    `font-manrope font-regular text-[16px]
                    ${isActive ? "text-primary" : "text-text-dark"}`}
                    onClick={hamClick}
                    >{link.label}</NavLink>
                ))}
              </div>

              {/* Right Links */}
              <Anchor to="/" className="hidden md:inline-flex" onClick={hamClick}>Get a Demo</Anchor>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default Header