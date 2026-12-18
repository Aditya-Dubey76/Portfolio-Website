import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";

const RESUME_URL = "/Aditya_Dubey_Resume.pdf";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    if (!toggle) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setToggle(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [toggle]);

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-4 sm:py-5 fixed top-0 z-20 bg-primary/90 backdrop-blur-sm pt-[max(1rem,env(safe-area-inset-top))]`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 min-w-0 shrink"
          onClick={() => {
            setActive("");
            setToggle(false);
            window.scrollTo(0, 0);
          }}
        >
          <img
            src={logo}
            alt="logo"
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
          />
          <p className="text-white text-[16px] sm:text-[18px] font-bold cursor-pointer truncate">
            Aditya Dubey
            <span className="sm:inline hidden text-secondary font-medium">
              &nbsp;|&nbsp;Explorer
            </span>
          </p>
        </Link>

        <ul className="list-none hidden lg:flex flex-row items-center gap-5 xl:gap-8">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? "text-white" : "text-secondary"
              } hover:text-white text-[14px] xl:text-[16px] font-medium cursor-pointer transition-colors whitespace-nowrap`}
              onClick={() => setActive(link.title)}
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
          <li>
            <a
              href={RESUME_URL}
              download="Aditya_Dubey_Resume.pdf"
              className="ml-1 inline-flex items-center bg-[#915eff] hover:bg-[#7c3aed] py-2 px-4 xl:px-5 rounded-lg text-white text-[14px] xl:text-[15px] font-semibold transition-colors shadow-md shadow-primary"
            >
              Resume
            </a>
          </li>
        </ul>

        <div className="lg:hidden flex items-center">
          <button
            type="button"
            aria-label={toggle ? "Close menu" : "Open menu"}
            aria-expanded={toggle}
            className="p-2 -mr-2"
            onClick={() => setToggle((open) => !open)}
          >
            <img
              src={toggle ? close : menu}
              alt=""
              className="w-7 h-7 object-contain"
            />
          </button>

          {toggle ? (
            <button
              type="button"
              aria-label="Close menu backdrop"
              className="fixed inset-0 z-10 bg-black/50"
              onClick={() => setToggle(false)}
            />
          ) : null}

          <div
            className={`${
              toggle ? "flex" : "hidden"
            } p-5 sm:p-6 black-gradient absolute top-[calc(100%+0.5rem)] right-4 left-4 sm:left-auto sm:right-6 sm:min-w-[220px] max-h-[min(70vh,480px)] overflow-y-auto z-20 rounded-xl shadow-card`}
          >
            <ul className="list-none flex justify-end items-start flex-col gap-4 w-full">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.title ? "text-white" : "text-secondary"
                  } text-[16px] font-medium cursor-pointer w-full`}
                  onClick={() => {
                    setToggle(false);
                    setActive(link.title);
                  }}
                >
                  <a href={`#${link.id}`} className="block py-1">
                    {link.title}
                  </a>
                </li>
              ))}
              <li className="w-full pt-1">
                <a
                  href={RESUME_URL}
                  download="Aditya_Dubey_Resume.pdf"
                  className="inline-flex items-center justify-center w-full bg-[#915eff] py-2.5 px-4 rounded-lg text-white text-[15px] font-semibold"
                  onClick={() => setToggle(false)}
                >
                  Resume
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
