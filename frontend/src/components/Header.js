import React, { useState } from "react";
import { LogIn, LogOut, UserPlus, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/img/Logo.png";

export default function Header({
  currentUser,
  onLogout,
  onLoginClick,
  onSignupClick,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#FFE082] border-b border-white/10 text-white px-6 py-4 shadow-lg">
      <div className="flex justify-between items-center max-w-7xl mx-auto w-full">
        <Link to="/">
          <img src={Logo} alt="Logo" className="w-32 h-10 object-contain" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="hover:text-amber-700 text-amber-900 font-semibold transition"
          >
            Home
          </Link>

          <Link
            to="/aboutpage"
            className="hover:text-amber-700 text-amber-900 font-semibold transition"
          >
            About Us
          </Link>
          <Link
            to="/servicespage"
            className="hover:text-amber-700 text-amber-900 font-semibold transition"
          >
            Services
          </Link>
          {currentUser && (
            <Link
              to="/dashboard"
              className="hover:text-amber-700 text-amber-900 font-semibold transition"
            >
              Products Listing
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {currentUser ? (
            <div className="flex items-center gap-2 md:hidden">
              <span className="text-sm font-medium text-amber-800 truncate">
                {currentUser.username}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center bg-white/90 text-[#0A1D37] p-2 rounded-lg hover:bg-white transition"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={onLoginClick}
                className="flex items-center justify-center bg-white/90 text-[#0A1D37] p-2 rounded-lg hover:bg-white transition"
              >
                <LogIn size={18} />
              </button>
              <button
                onClick={onSignupClick}
                className="flex items-center justify-center bg-white/90 text-[#0A1D37] p-2 rounded-lg hover:bg-white transition"
              >
                <UserPlus size={18} />
              </button>
            </div>
          )}

          <button
            className="md:hidden text-amber-900"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <div className="hidden md:flex items-center gap-4">
            {currentUser ? (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-sm md:text-base font-medium text-amber-800">
                    {currentUser.username}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center bg-white/90 text-[#0A1D37] p-2 rounded-lg hover:bg-white transition"
                >
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="flex items-center justify-center bg-white/90 text-[#0A1D37] p-2 rounded-lg hover:bg-white transition"
                >
                  <LogIn size={20} />
                </button>
                <button
                  onClick={onSignupClick}
                  className="flex items-center justify-center bg-white/90 text-[#0A1D37] p-2 rounded-lg hover:bg-white transition"
                >
                  <UserPlus size={20} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#0A1D37]/70 backdrop-blur-lg border-t border-white/10 flex flex-col items-center gap-4 py-6 shadow-lg md:hidden transition-all duration-300">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-blue-300 font-semibold transition"
          >
            Home
          </Link>
          <Link
            to="/aboutpage"
            onClick={() => setMenuOpen(false)}
            className="hover:text-blue-300 font-semibold transition"
          >
            About Us
          </Link>
          <Link
            to="/servicespage"
            onClick={() => setMenuOpen(false)}
            className="hover:text-blue-300 font-semibold transition"
          >
            Services
          </Link>
          {currentUser && (
            <Link
              to="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-300 font-semibold transition"
            >
              Products Listing
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
