import { useState, useEffect, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  PenLine,
  Moon,
  Sun,
  Bookmark,
  Menu,
  X,
  Check,
  Pencil,
  LogOut,
} from "lucide-react";
import { Context } from "../../context/Context";
import avatar from "../../avatar/avatar.jpg";

const TopBar = () => {
  const { user, dispatch } = useContext(Context);
  const location = useLocation();

  const [imageLoaded, setImageLoaded] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Light / dark theme toggle (class-based, matches Tailwind `dark:` variant)
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Sticky header blur/shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    window.location.replace("/");
  };

  const handleImageError = () => {
    setImageLoaded(false);
  };

  const currentPath = location.pathname;
  const isHomeActive = currentPath === "/";
  const isAboutActive = currentPath === "/about";
  const isContactActive = currentPath === "/contact";
  const isSavedActive = currentPath === "/save";
  const isWriteActive = currentPath === "/write";

  const navPillClass = (active) =>
    `relative px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
      active
        ? "text-stone-900 dark:text-white font-semibold"
        : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
    }`;

  const drawerItemClass = (active) =>
    `w-full px-3 py-2.5 text-left text-xs font-medium rounded-xl transition-colors flex items-center justify-between ${
      active
        ? "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200"
        : "text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-[#eceae4]/70 dark:bg-[#0b0f14]/65 backdrop-blur-xl backdrop-saturate-150 shadow-[0_12px_32px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
          : "bg-[#eceae4] dark:bg-[#0b0f14]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-8 h-16 sm:h-20">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center min-w-0">
            <Link to="/" className="group text-left focus:outline-none min-w-0">
              <div className="flex items-baseline gap-1 sm:gap-1.5 truncate">
                <span className="text-lg sm:text-xl md:text-2xl font-serif font-bold tracking-tight text-stone-900 dark:text-stone-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors truncate">
                  NewSvent
                </span>
                <span className="hidden min-[380px]:inline text-[11px] sm:text-sm font-sans font-medium uppercase tracking-widest text-emerald-700 dark:text-emerald-400 shrink-0">
                  Journal.
                </span>
              </div>
              <p className="text-[11px] font-sans tracking-wider uppercase text-stone-600 dark:text-stone-300 hidden sm:block">
                Created by Arya Shewde
              </p>
            </Link>
          </div>

          {/* Zone 2: Navigation Links with Magnetic Hover Pill */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-stone-600 dark:text-stone-300 relative bg-stone-200/50 dark:bg-stone-900/60 p-1.5 rounded-full border border-stone-200/80 dark:border-stone-800">
            <Link to="/" className={navPillClass(isHomeActive)}>
              {isHomeActive && (
                <motion.div
                  layoutId="activeNavBackground"
                  className="absolute inset-0 bg-white dark:bg-stone-800 rounded-full shadow-xs border border-stone-200/60 dark:border-stone-700/60"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">Home</span>
            </Link>
            <Link to="/about" className={navPillClass(isAboutActive)}>
              {isAboutActive && (
                <motion.div
                  layoutId="activeNavBackground"
                  className="absolute inset-0 bg-white dark:bg-stone-800 rounded-full shadow-xs border border-stone-200/60 dark:border-stone-700/60"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">About</span>
            </Link>
            <Link to="/contact" className={navPillClass(isContactActive)}>
              {isContactActive && (
                <motion.div
                  layoutId="activeNavBackground"
                  className="absolute inset-0 bg-white dark:bg-stone-800 rounded-full shadow-xs border border-stone-200/60 dark:border-stone-700/60"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">Contact</span>
            </Link>
          </nav>

          {/* Zone 3: Actions & Controls */}
          <div className="flex items-center gap-1 sm:gap-2.5 lg:gap-3 shrink-0">
            {/* Saved Stories Bookmark (logged-in only, like the original "Saves" link) */}
            {user && (
              <Link
                to="/save"
                className={`relative p-1.5 sm:p-2 rounded-full transition-colors ${
                  isSavedActive
                    ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300"
                    : "text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-900"
                }`}
                title="View Saved Stories"
                aria-label="View Saved Stories"
              >
                <Bookmark
                  className={`w-4 h-4 sm:w-5 sm:h-5 ${
                    isSavedActive ? "fill-current" : ""
                  }`}
                />
              </Link>
            )}

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="p-1.5 sm:p-2 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-900 rounded-full transition-colors"
              aria-label="Toggle Dark Mode"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </button>

            {/* Write Story CTA with Shimmer Sweep */}
            <Link
              to="/write"
              className={`relative overflow-hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-white rounded-xl shadow-md hover:shadow-emerald-600/30 transition-all whitespace-nowrap shrink-0 group ${
                isWriteActive
                  ? "bg-emerald-600 ring-2 ring-emerald-400/60 dark:bg-emerald-500"
                  : "bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              }`}
              aria-label="Write"
            >
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <PenLine className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform duration-200" />
              <span className="hidden sm:inline">Write</span>
            </Link>

            {/* Login / Register (logged-out state) */}
            {!user && (
              <>
                <Link
                  to="/login"
                  className="hidden lg:inline-block p-1.5 sm:p-2 rounded-full text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="hidden lg:inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-full shadow-md transition-all"
                >
                  Register
                </Link>
              </>
            )}

            {/* User Profile Avatar (logged-in only) with Edit Pencil icon */}
            {user && (
              <Link
                to="/settings"
                className="relative rounded-full ring-2 ring-emerald-600/30 hover:ring-emerald-600 dark:ring-emerald-400/40 dark:hover:ring-emerald-400 transition-all p-0.5 focus:outline-none group shrink-0"
                title={`${user.username || "Profile"} (View Profile Settings)`}
              >
                {imageLoaded ? (
                  <img
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
                    src={user.profilePic}
                    alt="User Avatar"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                ) : (
                  <img
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
                    src={avatar}
                    alt="Default Avatar"
                  />
                )}
                <span
                  title="Edit Profile Settings"
                  className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-600 hover:bg-emerald-500 text-white border-2 border-stone-50 dark:border-stone-950 rounded-full flex items-center justify-center shadow-sm"
                >
                  <Pencil className="w-2 h-2" />
                </span>
              </Link>
            )}

            {/* Logout (logged-in only; hidden on mobile — the drawer already has one) */}
            {user && (
              <button
                onClick={handleLogout}
                className="hidden lg:inline-flex items-center gap-1.5 p-1.5 sm:px-3 rounded-full text-stone-600 dark:text-stone-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline text-xs font-medium">
                  Logout
                </span>
              </button>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 sm:p-2 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 rounded-lg"
              aria-label="Open navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-stone-200 dark:border-stone-800 py-3 space-y-1.5 overflow-hidden"
            >
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={drawerItemClass(isHomeActive)}
              >
                <span>Home</span>
                {isHomeActive && (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                )}
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={drawerItemClass(isAboutActive)}
              >
                <span>About</span>
                {isAboutActive && (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                )}
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={drawerItemClass(isContactActive)}
              >
                <span>Contact</span>
                {isContactActive && (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                )}
              </Link>
              <Link
                to="/write"
                onClick={() => setMobileMenuOpen(false)}
                className={drawerItemClass(isWriteActive)}
              >
                <span>Write</span>
                {isWriteActive && (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                )}
              </Link>
              {user && (
                <Link
                  to="/save"
                  onClick={() => setMobileMenuOpen(false)}
                  className={drawerItemClass(isSavedActive)}
                >
                  <span>Saves</span>
                  {isSavedActive && (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  )}
                </Link>
              )}

              {/* Mobile action row */}
              <div className="pt-2 mt-2 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between">
                {user ? (
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded-xl transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded-xl transition-colors"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-xl transition-colors"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle Bottom Blur & Shade Skirt */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-full h-2.5 transition-all duration-300 ${
          isScrolled
            ? "backdrop-blur-[3px] [mask-image:linear-gradient(to_bottom,black_0%,transparent_100%)] bg-gradient-to-b from-[#eceae4]/30 via-[#eceae4]/10 to-transparent dark:from-[#0b0f14]/30 dark:via-[#0b0f14]/10 dark:to-transparent"
            : "bg-gradient-to-b from-[#eceae4]/35 via-[#eceae4]/12 to-transparent dark:from-[#0b0f14]/35 dark:via-[#0b0f14]/12 dark:to-transparent"
        }`}
      />
    </header>
  );
};

export default TopBar;
