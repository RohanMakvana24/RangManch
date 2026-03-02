import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Helper to check if user is verified
  const isVerified = user?.email_verified_at !== null;

  const handleProtectedClick = (e, destination) => {
    if (user && !isVerified) {
      e.preventDefault(); // Stop navigation
      toast.error("Please verify your email to access this feature!", {
        position: "top-center",
        theme: "dark",
      });
    } else {
      navigate(destination);
    }
  };

  // Close dropdown logic
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    setIsDropdownOpen(false);
    navigate("/auth/login");
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#05070a]/80 backdrop-blur-[20px] border-b border-white/5">
        <div className="max-w-[1600px] mx-auto flex justify-between items-center px-8 h-20">
          <div className="flex items-center space-x-12">
            <Link to="/" className="text-2xl font-black tracking-tighter">
              RANG<span className="text-red-600">MANCH</span>
            </Link>

            <div className="hidden lg:flex space-x-8 text-[11px] font-bold uppercase tracking-widest text-gray-400">
              <Link to="/" className="text-white">
                Home
              </Link>

              {/* Restricted Links */}
              <button
                onClick={(e) => handleProtectedClick(e, "/movies")}
                className={`hover:text-white transition ${!isVerified && user ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                Movies
              </button>
              <button
                onClick={(e) => handleProtectedClick(e, "/mylist")}
                className={`hover:text-white transition ${!isVerified && user ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                My List
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-8">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-3 group"
                >
                  <div className="flex flex-col items-end hidden sm:flex">
                    <span className="text-[10px] font-black text-white uppercase tracking-widest leading-none">
                      {user.fullname?.split(" ")[0]}
                      {!isVerified && (
                        <span className="text-red-500 ml-1">!</span>
                      )}
                    </span>
                    <span
                      className={`text-[8px] font-bold uppercase tracking-tighter ${isVerified ? "text-green-500" : "text-yellow-500"}`}
                    >
                      {isVerified ? "Verified" : "Pending Verification"}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center border border-white/10 relative">
                    <span className="text-white font-black text-sm uppercase">
                      {user.fullname?.charAt(0)}
                    </span>
                    {!isVerified && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full border-2 border-[#05070a] animate-pulse" />
                    )}
                  </div>
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-4 w-64 bg-[#0a0d14] border border-white/10 rounded-2xl shadow-2xl py-2">
                    {!isVerified && (
                      <div className="px-4 py-3 mb-2 bg-red-600/5 border-b border-white/5 space-y-3">
                        {/* Alert Text */}
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-1 h-1 bg-red-600 rounded-full animate-ping" />
                          <p className="text-[9px] text-red-500 font-black uppercase tracking-widest text-center">
                            Action Required
                          </p>
                        </div>

                        {/* Verify Button */}
                        <Link
                          to="/auth/verify-email"
                          onClick={() => setIsDropdownOpen(false)}
                          className="block w-full py-2 bg-red-600 hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-[0.1em] text-center rounded-lg transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-red-600/20"
                        >
                          Verify Email
                        </Link>

                        {/* Secondary Link */}
                        <Link
                          to="/profile"
                          onClick={() => setIsDropdownOpen(false)}
                          className="block text-[9px] text-gray-500 hover:text-white text-center font-bold uppercase tracking-tighter transition"
                        >
                          Why do I need this?
                        </Link>
                      </div>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-[11px] font-black text-red-500 hover:bg-red-500/10 transition uppercase tracking-widest"
                    >
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/auth/login"
                className="text-[11px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
