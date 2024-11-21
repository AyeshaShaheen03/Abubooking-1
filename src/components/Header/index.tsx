"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";
import LocaleSelection from "../locale-selection";
import { Button } from "@/components/Button";
import "./header.css";

const Header = ({ locale }) => {
  // Navbar toggle
  const [navbarOpen, setNavbarOpen] = useState(false);
  const navbarToggleHandler = () => {
    setNavbarOpen(!navbarOpen);
  };

  // Sticky Navbar
  const [sticky, setSticky] = useState(false);
  const handleStickyNavbar = () => {
    if (window.scrollY >= 80) {
      setSticky(true);
    } else {
      setSticky(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar);
    return () => window.removeEventListener("scroll", handleStickyNavbar); // Clean up the listener
  }, []);

   // submenu handler
   const [openIndex, setOpenIndex] = useState(-1);
   const handleSubmenu = (index) => {
     if (openIndex === index) {
       setOpenIndex(-1);
     } else {
       setOpenIndex(index);
     }
   };
 
  const pathname = usePathname();
  const menuItems = menuData();

  return (
    <>
      <header
        className={`header left-0 top-0 z-40 flex w-full items-center ${
          sticky
            ? " z-[9999] bg-white !bg-opacity-80 shadow-sticky backdrop-blur-sm transition "
            : "absolute bg-transparent !bg-opacity-80 shadow-[0_4px_10px_rgba(0,0,0,0.1)]"
        } ${locale === "ar" ? "rtl" : ""}`}
      >
        <div className="p-0 container w-full">
          <div className="flex justify-end mb-1 mt-5">
            {/* <LocaleSelection /> */}
          </div>
          <div className="relative -mx-4 flex items-start">
            <div className="flex items-center w-100 h-100 header-logo max-w-full xl:mr-12" >
              <Link
                href="/"
                className="header-logo flex items-center h-11 ml-5 lg:ml-0 mb-1"
              >
                {/* Light mode */}
                <Image
    style={{ maxWidth: "800px", height: "auto" }}
    src="/images/favicon.png"
    alt="logo"
    width={250}
    height={75}
    className=""
  />
                {/* Dark mode */}
                {/* <Image
                  src="/images/favicon.png"
                  alt="logo"
                  width={50}
                  height={50}
                  className="hidden dark:block"
                /> */}
                {/* <div
                  className="flex flex-col ml-2 logo-text justify-center"
                  style={{
                    width: "250px",
                    height: "80px",
                  }}
                >
                  <div>
                    <p className="text-lg font-medium text-[#00451C]">Abubooking</p>
                  </div>
                </div> */}
              </Link>
            </div>
            <div className="flex w-full h-auto items-center justify-between px-0">
              <div className="flex justify-between px-0 h-auto">
                <button
                  onClick={navbarToggleHandler}
                  id="navbarToggler"
                  aria-label="Mobile Menu"
                  className="absolute lg:static rtl:left-4 rtl:right-auto right-4 top-1/2 block translate-y-[-50%] rounded-lg px-3 py-[6px] ring-primary focus:ring-2 lg:hidden"
                >
                  <span
                    className={`relative my-1.5 block h-0.5 w-[30px] bg-black transition-all duration-300  ${
                      navbarOpen ? " top-[7px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`relative my-1.5 block h-0.5 w-[30px] bg-black transition-all duration-300  ${
                      navbarOpen ? "opacity-0 " : ""
                    }`}
                  />
                  <span
                    className={`relative my-1.5 block h-0.5 w-[30px] bg-black transition-all duration-300  ${
                      navbarOpen ? " top-[-8px] -rotate-45" : ""
                    }`}
                  />
                </button>
                <nav
                  id="navbarCollapse"
                  className={`navbar lg:ml-14 right-4 rtl:left-4 rtl:right-auto mt-0 pt-0 absolute z-30 w-[250px] rounded border-[.5px] border-body-color/50 bg-white px-6 py-4 duration-300 dark:border-body-color/20  lg:visible lg:static lg:w-auto lg:border-none lg:!bg-transparent lg:p-0 lg:opacity-100 ${
                    navbarOpen
                      ? "visibility top-full opacity-100"
                      : "invisible top-[120%] opacity-0"
                  }`}
                >
                  <ul className="block navbar-ul lg:flex space-x-0 lg:space-x-2">
                    {menuItems.map((menuItem, index) => (
                      <li key={index} className="group relative">
                        {menuItem.path && (
                          <Link
                            href={menuItem.path}
                            className={`flex py-2 h-14 text-center items-center justify-center text-sm lg:mr-0 lg:inline-flex lg:px-0 lg:py-3 ${
                              pathname === menuItem.path
                                ? "text-dark "
                                : "text-[#00451C] hover:text-red-700   lg:w-[100px] lg:h-[50px]"
                            }`}
                          >
                            {menuItem.title}
                          </Link>
                        )}
                      </li>
                    ))}
                    {/* Add Buttons inside the toggler menu */}
                    <div className="flex flex-col lg:hidden mt-4">
                      <Button href="/login" variant="outline" className="mb-2 text-[#00451C]">
                        Log in
                      </Button>
                      <Button href="#">Download</Button>
                    </div>
                  </ul>
                </nav>
              </div>
              <div className="hidden lg:flex lg:gap-4">
                <Button href="/login" variant="outline" className="text-[#00451C]">
                  Log in
                </Button>
                <Button href="#">Download</Button>
              </div>
              {/* <div>
                <ThemeToggler />
              </div> */}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
