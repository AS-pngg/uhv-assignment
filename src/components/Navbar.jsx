import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav
      className="
        fixed
        left-0
        right-0
        top-0
        z-50
        h-20
        border-b
        border-[#07152B]/10
        bg-[#F8F5ED]/95
        backdrop-blur-md
      "
    >
      <div
        className="
          mx-auto
          flex
          h-full
          max-w-[1600px]
          items-center
          justify-between
          px-6
          md:px-10
          lg:px-14
        "
      >

        {/* ================================================= */}
        {/* LOGO */}
        {/* ================================================= */}

        <Link
          to="/"
          className="group flex items-center gap-3"
        >

          <span
            className="
              text-2xl
              text-[#8B6414]
              transition-transform
              duration-500
              group-hover:rotate-90
            "
          >
            ✦
          </span>

          <div className="leading-none">

            <p
              className="
                font-display
                text-xl
                font-semibold
                tracking-wide
                text-[#07152B]
              "
            >
              LOVE & TRUTH
            </p>

            <p
              className="
                mt-1
                font-body
                text-[8px]
                tracking-[0.25em]
                text-[#263750]
              "
            >
              INDIAN PHILOSOPHY
            </p>

          </div>

        </Link>


        {/* ================================================= */}
        {/* NAVIGATION */}
        {/* ================================================= */}

        <div
          className="
            hidden
            items-center
            gap-10
            md:flex
          "
        >

          {/* HOME */}

          <Link
            to="/"
            className={`
              font-body
              text-xs
              font-medium
              tracking-[0.15em]
              transition-colors
              ${
                isActive("/")
                  ? "text-[#8B6414]"
                  : "text-[#07152B] hover:text-[#8B6414]"
              }
            `}
          >
            HOME
          </Link>


          {/* PHILOSOPHY */}

          <Link
            to="/philosophy"
            className={`
              font-body
              text-xs
              font-medium
              tracking-[0.15em]
              transition-colors
              ${
                location.pathname.startsWith("/philosophy")
                  ? "text-[#8B6414]"
                  : "text-[#07152B] hover:text-[#8B6414]"
              }
            `}
          >
            PHILOSOPHY
          </Link>
          
<Link
            to="/summary"
            className={`
              font-body
              text-xs
              font-medium
              tracking-[0.15em]
              transition-colors
              ${
                isActive("/")
                  ? "text-[#8B6414]"
                  : "text-[#07152B] hover:text-[#8B6414]"
              }
            `}
          >
            SUMMARY
          </Link>
        </div>


        {/* ================================================= */}
        {/* RIGHT MENU */}
        {/* ================================================= */}

        <div className="flex items-center gap-4">

          {/* SMALL PHILOSOPHY INDICATOR */}

          <div
            className="
              hidden
              items-center
              gap-2
              lg:flex
            "
          >

            <span
              className="
                h-1.5
                w-1.5
                rounded-full
                bg-[#8B6414]
              "
            />

            <span
              className="
                font-body
                text-[9px]
                tracking-[0.2em]
                text-[#263750]
              "
            >
              SEEK · QUESTION · REFLECT
            </span>

          </div>


          {/* MENU BUTTON */}

          <button
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              border
              border-[#07152B]/30
              text-[#07152B]
              transition-all
              duration-300
              hover:border-[#07152B]
              hover:bg-[#07152B]
              hover:text-[#F8F5ED]
            "
            aria-label="Menu"
          >
            ☼
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;