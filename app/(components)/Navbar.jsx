import { assets } from "@/assets/assets";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Navbar({ isDarkMode, setIsDarkMode }) {
  const [isScroll, setIsScroll] = useState(false);
  const sideMenuRef = useRef();

  const openMenu = () => {
    sideMenuRef.current.style.transform = "translateX(-16rem)";
  };

  const closeMenu = () => {
    sideMenuRef.current.style.transform = "translateX(16rem)";
  };

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (scrollY > 50) {
        setIsScroll(true);
      } else {
        setIsScroll(false);
      }
    });
  }, []);

  return (
    <>
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <Image src={assets.header_bg_color} alt="" className="w-full" />
      </div>
      <nav
        className={`w-full fixed px-5 lg:p-8 xl:px-[8%] py-4 flex items-center justify-between z-50 ${
          isScroll
            ? "bg-white/50  backdrop-blur-lg shadow-sm dark:bg-dark-normal "
            : ""
        }`}
      >
        <Link href="#top">
          <Image
            src={isDarkMode ? assets.logo_dark : assets.logo}
            className="w-28 cursor-pointer mr-14"
            alt="Logo"
          />
        </Link>
        <ul
          className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 ${
            isScroll
              ? ""
              : "bg-white/50 shadow-sm dark:bg-cus-blue dark:shadow-white/10 dark:border dark:border-white/50 dark:text-white"
          }`}
        >
          <li>
            <Link href="#top" className="font-ovo">
              Home
            </Link>
          </li>
          <li>
            <Link href="#about-me" className="font-ovo">
              About me
            </Link>
          </li>
          <li>
            <Link href="#services" className="font-ovo">
              Services
            </Link>
          </li>
          <li>
            <Link href="#work" className="font-ovo">
              My Work
            </Link>
          </li>
          <li>
            <Link href="#contact" className="font-ovo">
              Contact
            </Link>
          </li>
        </ul>
        <div className="flex items-center gap-4">
          <button
            className="cursor-pointer"
            onClick={() => {
              setIsDarkMode((prev) => !prev);
            }}
          >
            <Image
              src={isDarkMode ? assets.sun_icon : assets.moon_icon}
              alt="theme change button"
              className="w-6"
            />
          </button>
          <Link
            href="#"
            className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-ovo dark:text-white dark:border-white/50"
          >
            Contact
            <Image
              src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon}
              className="w-3"
              alt="Arrow icon"
            />
          </Link>
          <button
            className="block md:hidden ml-3 cursor-pointer"
            onClick={openMenu}
          >
            <Image
              src={isDarkMode ? assets.menu_white : assets.menu_black}
              alt="theme change button"
              className="w-6"
            />
          </button>
        </div>
        {/* MOBILE MENU */}
        <ul
          className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500 dark:bg-cus-blue dark:text-white"
          ref={sideMenuRef}
          onClick={closeMenu}
        >
          <div className="absolute top-6 right-6">
            <Image
              src={isDarkMode ? assets.close_white : assets.close_black}
              alt="close icon"
              className="w-5 cursor-pointer"
            />
          </div>
          <li>
            <Link href="#top" className="font-ovo" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link href="#about-me" className="font-ovo" onClick={closeMenu}>
              About me
            </Link>
          </li>
          <li>
            <Link href="#services" className="font-ovo" onClick={closeMenu}>
              Services
            </Link>
          </li>
          <li>
            <Link href="#work" className="font-ovo" onClick={closeMenu}>
              My Work
            </Link>
          </li>
          <li>
            <Link href="#contact" className="font-ovo" onClick={closeMenu}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
