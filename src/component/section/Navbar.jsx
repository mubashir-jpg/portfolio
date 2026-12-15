
import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

export const Navbar = ({ menuopen, setmenuopen }) => {

  useEffect(() => {
    document.body.style.overflow = menuopen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuopen]);

  const navItems = [
    { name: "Home", path: "/Home" },
    { name: "About", path: "/About" },
    { name: "Projects", path: "/Project" },
    { name: "Contact", path: "/Conttact" },
  ];

  const closeMenu = () => setmenuopen(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-all duration-300 ${
      isActive
        ? "text-blue-400"
        : "text-gray-300 hover:text-white"
    }`;

  // CV download link
  const cvLink = "/Mubashir-Khan-CV.pdf";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#080b12]/90 backdrop-blur-xl border-b border-white/10 shadow-lg">

      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link
            to="/Home"
            onClick={closeMenu}
            className="text-2xl font-bold tracking-tight text-white"
          >
            perdo<span className="text-blue-500">.tech</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-9">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={navLinkClass}
              >
                {item.name}
              </NavLink>
            ))}

            {/* Download CV */}
            <a
              href={cvLink}
              download="Mubashir-Khan-CV.pdf"
              className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
            >
              Download CV
            </a>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuopen ? "Close menu" : "Open menu"}
            aria-expanded={menuopen}
            onClick={() => setmenuopen((prev) => !prev)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 text-white"
          >
            <span
              className={`w-6 h-0.5 bg-white rounded transition-all duration-300 ${
                menuopen ? "rotate-45 translate-y-2" : ""
              }`}
            />

            <span
              className={`w-6 h-0.5 bg-white rounded transition-all duration-300 ${
                menuopen ? "opacity-0" : ""
              }`}
            />

            <span
              className={`w-6 h-0.5 bg-white rounded transition-all duration-300 ${
                menuopen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#080b12]/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ${
          menuopen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-3 pointer-events-none"
        }`}
      >

        <div className="flex flex-col px-6 py-6 gap-5">

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `text-base font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-blue-400"
                    : "text-gray-300 hover:text-blue-400"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          {/* Mobile Download CV */}
          <a
            href={cvLink}
            download="Mubashir-Khan-CV.pdf"
            onClick={closeMenu}
            className="text-center mt-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all"
          >
            Download CV
          </a>

        </div>
      </div>

    </nav>
  );
};
