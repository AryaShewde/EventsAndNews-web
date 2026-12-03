import { useState, useRef, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Bookmark } from "lucide-react";
import { Context } from "../../context/Context";
import avatar from "../../avatar/avatar.jpg";

const GOLDEN_SUNSET_VIDEO_URL = "/assets/video/golden_sunset_clouds.webm";

// Truncate a bio to the first few words for the hero profile chip.
const truncateBio = (bio) => {
  if (!bio) return "";
  const words = bio.trim().split(/\s+/);
  if (words.length <= 4) return bio.trim();
  return `${words.slice(0, 4).join(" ")}…`;
};

const Header = ({ totalArticles = 0 }) => {
  const { user } = useContext(Context);
  const navigate = useNavigate();

  const [bufferAOpacity, setBufferAOpacity] = useState(1);
  const [bufferBOpacity, setBufferBOpacity] = useState(0);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const heroRef = useRef(null);
  const videoRefA = useRef(null);
  const videoRefB = useRef(null);

  // Specular sheen highlight coordinate
  const [mousePos, setMousePos] = useState({ x: 50, y: 50, isHovered: false });

  // Seamless Dual-Buffer Looping Engine:
  // When Video A nears its end, Video B plays from 0s and crossfades in, and
  // vice-versa — producing a continuous, zero-cut infinite loop.
  useEffect(() => {
    const vidA = videoRefA.current;
    const vidB = videoRefB.current;
    if (!vidA || !vidB) return;

    let isCrossfading = false;
    const CROSSFADE_WINDOW = 1.4; // seconds before end

    const switchToB = () => {
      if (isCrossfading) return;
      isCrossfading = true;
      vidB.currentTime = 0;
      Promise.resolve(vidB.play()).catch(() => {});
      setBufferAOpacity(0);
      setBufferBOpacity(1);
      setTimeout(() => {
        isCrossfading = false;
      }, CROSSFADE_WINDOW * 1000);
    };

    const switchToA = () => {
      if (isCrossfading) return;
      isCrossfading = true;
      vidA.currentTime = 0;
      Promise.resolve(vidA.play()).catch(() => {});
      setBufferAOpacity(1);
      setBufferBOpacity(0);
      setTimeout(() => {
        isCrossfading = false;
      }, CROSSFADE_WINDOW * 1000);
    };

    const handleTimeUpdateA = () => {
      if (vidA.duration && vidA.duration > CROSSFADE_WINDOW) {
        if (vidA.currentTime >= vidA.duration - CROSSFADE_WINDOW) {
          switchToB();
        }
      }
    };

    const handleTimeUpdateB = () => {
      if (vidB.duration && vidB.duration > CROSSFADE_WINDOW) {
        if (vidB.currentTime >= vidB.duration - CROSSFADE_WINDOW) {
          switchToA();
        }
      }
    };

    vidA.addEventListener("timeupdate", handleTimeUpdateA);
    vidB.addEventListener("timeupdate", handleTimeUpdateB);
    vidA.addEventListener("ended", switchToB);
    vidB.addEventListener("ended", switchToA);

    // Initial play & smooth first-load fade-in once buffered
    const revealVideo = () => {
      requestAnimationFrame(() => setIsVideoReady(true));
    };

    if (vidA.readyState >= 2) {
      revealVideo();
    } else {
      vidA.addEventListener("loadeddata", revealVideo, { once: true });
      vidA.addEventListener("canplay", revealVideo, { once: true });
    }

    Promise.resolve(vidA.play()).catch(() => {});

    return () => {
      vidA.removeEventListener("timeupdate", handleTimeUpdateA);
      vidB.removeEventListener("timeupdate", handleTimeUpdateB);
      vidA.removeEventListener("ended", switchToB);
      vidB.removeEventListener("ended", switchToA);
      vidA.removeEventListener("loadeddata", revealVideo);
      vidA.removeEventListener("canplay", revealVideo);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    setMousePos({
      x: Math.round((mouseX / rect.width) * 100),
      y: Math.round((mouseY / rect.height) * 100),
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, isHovered: false }));
  };

  const explorePosts = () => {
    document
      .getElementById("all-posts")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Bio shown in the profile chip (first few words only); empty when none set.
  const bioLine = user?.bio ? truncateBio(user.bio) : "";

  return (
    <section className="relative w-full overflow-hidden mb-6 lg:mb-8">
      <div
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative w-full overflow-hidden bg-[#eceae4] dark:bg-[#0b0f14]"
      >
        {/* Specular Ambient Cursor Glow (follows pointer) */}
        {mousePos.isHovered && (
          <div
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 opacity-40 mix-blend-screen"
            style={{
              background: `radial-gradient(circle 420px at ${mousePos.x}% ${mousePos.y}%, rgba(52, 211, 153, 0.25), transparent 70%)`,
            }}
          />
        )}

        {/* Full-Width Background Video Layer with Dual-Buffer Seamless Crossfade */}
        <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[560px] overflow-hidden bg-[#eceae4] dark:bg-[#0b0f14]">
          <video
            ref={videoRefA}
            src={GOLDEN_SUNSET_VIDEO_URL}
            muted
            playsInline
            autoPlay
            loop
            preload="auto"
            onPlaying={() => setIsVideoReady(true)}
            className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-out"
            style={{ opacity: isVideoReady ? bufferAOpacity : 0 }}
          />
          <video
            ref={videoRefB}
            src={GOLDEN_SUNSET_VIDEO_URL}
            muted
            playsInline
            loop
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out"
            style={{ opacity: isVideoReady ? bufferBOpacity : 0 }}
          />

          {/* Cinematic Scrim & Vignette Overlays for Text Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/55 to-transparent" />
          <div className="absolute inset-0 bg-stone-950/20 backdrop-brightness-95" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(11,15,20,0.55)_100%)]" />

          {/* Seamless Bottom Blur & Dissolve */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px h-14 sm:h-20 z-10 backdrop-blur-[5px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_70%,black_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px h-14 sm:h-20 z-10 bg-[linear-gradient(to_bottom,transparent_0%,rgba(236,234,228,0.2)_35%,rgba(236,234,228,0.72)_70%,#eceae4_92%,#eceae4_100%)] dark:bg-[linear-gradient(to_bottom,transparent_0%,rgba(11,15,20,0.22)_35%,rgba(11,15,20,0.75)_70%,#0b0f14_92%,#0b0f14_100%)]"
          />
        </div>

        {/* Featured Content Overlay */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end pointer-events-none">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pb-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl space-y-3 sm:space-y-4 pointer-events-auto"
            >
              {/* Curatorial Header */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-semibold">
                    Curated Volume · Edition 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-950/70 text-emerald-300 border border-emerald-700/70 backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Seamless Loop Active</span>
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white text-balance leading-tight drop-shadow-sm">
                  The Architecture of Technology &amp; Ideas.
                </h1>
                <div className="flex items-center gap-3 text-xs font-mono text-stone-300">
                  <span>{totalArticles} Curated Stories</span>
                  <span aria-hidden="true">·</span>
                  <span>Continuous Ambient Feed</span>
                </div>
              </div>

              {/* Action Strip */}
              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={explorePosts}
                  className="relative group/btn inline-flex items-center gap-2.5 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xl hover:shadow-emerald-600/40 transition-all duration-200 overflow-hidden"
                >
                  <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <span>Explore All Posts</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                </button>

                {/* Bookmark — only when logged in; jumps to the saved-posts page */}
                {user && (
                  <button
                    onClick={() => navigate("/save")}
                    className="p-3 rounded-xl border backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-90 bg-white/10 hover:bg-white/20 border-white/20 text-white"
                    title="View Saved Posts"
                    aria-label="View Saved Posts"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                )}

                {/* Logged-in user profile chip — only when logged in */}
                {user && (
                  <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-white/20">
                    <div className="relative">
                      <img
                        src={user.profilePic || avatar}
                        alt={user.username || "User Avatar"}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-400/50"
                      />
                      <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 rounded-full border border-stone-900" />
                    </div>
                    <div className="text-left text-xs text-white">
                      <p className="font-medium leading-none">
                        {user.username}
                      </p>
                      {bioLine && (
                        <p className="text-[10px] text-stone-400 leading-tight mt-1">
                          {bioLine}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
