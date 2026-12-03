import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Mail,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Pencil,
} from "lucide-react";
import { Context } from "../../context/Context";
import avatar from "../../avatar/avatar.jpg";

const About = () => {
  const { user } = useContext(Context);
  const navigate = useNavigate();

  const [imageLoaded, setImageLoaded] = useState(true);
  const handleImageError = () => {
    setImageLoaded(false);
  };

  // Fall back to the bundled default avatar when there is no user, no
  // profile picture on file, or the uploaded picture failed to load.
  const showDefaultAvatar = !user || !user.profilePic || !imageLoaded;

  const formatJoinedDate = (dateString) => {
    if (!dateString) return "NAN";

    const date = new Date(dateString);

    const time = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    const formattedDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    return `${time}, ${formattedDate}`;
  };

  // Only http(s) URLs are safe to put in an <a href> — user-provided values
  // could otherwise carry the javascript: scheme (XSS when the icon is
  // clicked). Anything else is dropped, so a malformed/unsafe link simply
  // hides that icon (same as "no link provided").
  const isSafeUrl = (url) => /^https?:\/\/.+/i.test(url);

  // Only show social icons the user actually provided; hide the whole
  // section if none are set (original behavior, kept).
  const socials = [
    {
      label: "Facebook",
      Icon: Facebook,
      href: user?.Facebook,
    },
    {
      label: "Twitter (X)",
      Icon: Twitter,
      href: user?.Twitter,
    },
    {
      label: "LinkedIn",
      Icon: Linkedin,
      href: user?.LinkedIn,
    },
    {
      label: "Instagram",
      Icon: Instagram,
      href: user?.Instagram,
    },
  ].filter((s) => s.href && isSafeUrl(s.href));

  const socialIconClass =
    "p-3 rounded-xl bg-stone-100 hover:bg-emerald-100 dark:bg-stone-800 dark:hover:bg-emerald-950/60 text-stone-700 hover:text-emerald-700 dark:text-stone-300 dark:hover:text-emerald-300 transition-colors";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full"
    >
      {/* Top Navigation & Heading */}
      <div className="mb-8 pb-6 border-b border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </button>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-tight">
            About
          </h1>
        </div>

        <Link
          to="/settings"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl shadow-md transition-all self-start sm:self-auto"
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>Edit Profile</span>
        </Link>
      </div>

      {/* Main Profile & About Card */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-sm p-6 sm:p-10 space-y-8">
        {/* Profile Header: Avatar + Name + Account Creation Date */}
        <div className="flex items-center gap-4 sm:gap-5 pb-6 border-b border-stone-200 dark:border-stone-800">
          <Link
            to="/settings"
            className="relative shrink-0 rounded-2xl focus:outline-none group"
            title="Edit Profile"
          >
            {showDefaultAvatar ? (
              <img
                src={avatar}
                alt="Default Avatar"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-emerald-500/40 shadow-md"
              />
            ) : (
              <img
                src={user.profilePic}
                alt="User Avatar"
                referrerPolicy="no-referrer"
                onError={handleImageError}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-emerald-500/40 shadow-md"
              />
            )}
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-emerald-600 text-white border-2 border-white dark:border-stone-900 rounded-full flex items-center justify-center shadow-md"
            >
              <Pencil className="w-3.5 h-3.5" />
            </span>
          </Link>
          <div className="min-w-0">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 truncate">
              {user?.username}
            </h2>
            <p className="text-xs font-mono text-stone-500 dark:text-stone-400 mt-1">
              Account created {formatJoinedDate(user?.createdAt)}
            </p>
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-4 text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
          {user?.bio ? (
            <p>{user.bio}</p>
          ) : (
            <p className="italic text-stone-400 dark:text-stone-500">
              No bio added yet.
            </p>
          )}
        </div>

        {/* Email */}
        {user?.email && (
          <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60 font-mono text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 text-stone-700 dark:text-stone-300">
              <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="break-all">{user.email}</span>
            </div>
          </div>
        )}

        {/* Social Links (only shown when the user has provided at least one) */}
        {socials.length > 0 && (
          <div className="pt-2">
            <span className="block text-[11px] font-mono uppercase tracking-widest text-stone-600 dark:text-stone-300 mb-3">
              Connect With {user?.username?.split(" ")[0] || "Author"}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {socials.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialIconClass}
                  title={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default About;
