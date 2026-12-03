import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Heart, Bookmark, ArrowUpRight } from "lucide-react";
import { Context } from "../../context/Context";
import axios from "axios";

const Savepost = ({ post, getsavedata, index = 0 }) => {
  const { user } = useContext(Context);
  const navigate = useNavigate();

  const [likeLoading, setLikeLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [likes, setLikes] = useState(post.likes || []);
  const [saves, setSaves] = useState(getsavedata || []);
  const [likeBurst, setLikeBurst] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [authorImgError, setAuthorImgError] = useState(false);

  const likeStatus = user ? likes.includes(user._id) : false;
  const saveStatus = user ? saves.includes(post._id) : true; // default true since this is the saved-posts page
  void saveStatus;

  useEffect(() => {
    setLikes(post.likes || []);
  }, [post]);

  useEffect(() => {
    setSaves(getsavedata || []);
  }, [getsavedata]);

  const handleLikeStatus = async (e) => {
    e.stopPropagation();
    if (likeLoading || !user) return;
    setLikeLoading(true);
    try {
      await axios.put(`https://events-and-news-web-backend.vercel.app/api/post/like/${post._id}`, {
        _id: user._id,
      });
      setLikes((prev) =>
        likeStatus ? prev.filter((id) => id !== user._id) : [...prev, user._id]
      );
      setLikeBurst(true);
      setTimeout(() => setLikeBurst(false), 900);
    } catch (error) {
      console.log(error);
    } finally {
      setLikeLoading(false);
    }
  };

  const handleSaveStatus = async (e) => {
    e.stopPropagation();
    if (saveLoading || !user) return;
    setSaveLoading(true);
    try {
      await axios.put(`https://events-and-news-web-backend.vercel.app/api/post/save/${post._id}`, {
        _id: user._id,
      });
      window.location.reload();
    } catch (error) {
      console.log(error);
      setSaveLoading(false);
    }
  };

  const openPost = () => navigate(`/post/${post._id}`);

  const showAuthorPic = !!(
    user &&
    user.username === post.username &&
    user.profilePic &&
    !authorImgError
  );
  const authorAvatar = user?.profilePic;
  const postDate = new Date(post.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const excerpt = (post.desc || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 220);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.35), ease: [0.16, 1, 0.3, 1] }}
      onClick={openPost}
      className="group relative flex flex-col bg-white dark:bg-stone-900 rounded-3xl border border-stone-200/90 dark:border-stone-800 hover:border-emerald-500/50 dark:hover:border-emerald-500/40 shadow-sm hover:shadow-2xl hover:shadow-stone-300/40 dark:hover:shadow-emerald-950/20 overflow-hidden cursor-pointer"
    >
      {/* Post Image */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
        {post.photo && !imageError ? (
          <img
            src={post.photo}
            alt={post.title}
            referrerPolicy="no-referrer"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-linear-to-br from-stone-200 to-stone-300 dark:from-stone-800 dark:to-stone-900 p-6 text-center">
            <p className="text-sm font-serif font-medium text-stone-700 dark:text-stone-300 line-clamp-2">
              {post.title}
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-linear-to-r from-transparent via-white/20 to-transparent z-10" />
        <div className="absolute inset-0 bg-linear-to-t from-stone-950/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Bookmark Button */}
        {user && (
          <div className="absolute top-3.5 right-3.5 z-20">
            <motion.button
              whileTap={{ scale: 0.8 }}
              whileHover={{ scale: 1.1 }}
              onClick={handleSaveStatus}
              className="p-2.5 rounded-full backdrop-blur-md transition-all duration-200 shadow-md bg-emerald-600 text-white shadow-emerald-600/30 ring-2 ring-emerald-400"
              title="Remove Bookmark"
            >
              <Bookmark className="w-3.5 h-3.5 fill-current" />
            </motion.button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(post.categories || []).map((c) => (
              <span
                key={c._id}
                className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-800 rounded-full px-2 py-0.5"
              >
                {c.name}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-stone-500 dark:text-stone-400">
            <span>{postDate}</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              {Math.max(1, Math.ceil((post.desc?.replace(/<[^>]*>/g, "").length || 1) / 400))} min read
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-serif font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>

          {excerpt && (
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 line-clamp-3 leading-relaxed font-light">
              {excerpt}
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            {showAuthorPic && (
              <div className="relative group/author shrink-0">
                <img
                  src={authorAvatar}
                  alt={post.username}
                  referrerPolicy="no-referrer"
                  onError={() => setAuthorImgError(true)}
                  className="w-7 h-7 rounded-full object-cover ring-1 ring-stone-300 dark:ring-stone-700 group-hover/author:ring-emerald-500 transition-all"
                />
              </div>
            )}
            <span className="text-xs font-medium text-stone-800 dark:text-stone-200 leading-none truncate">
              {post.username}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {user && (
              <div className="relative">
                <motion.button
                  whileTap={{ scale: 0.75 }}
                  whileHover={{ scale: 1.15 }}
                  onClick={handleLikeStatus}
                  disabled={likeLoading}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono transition-colors ${
                    likeStatus
                      ? "text-rose-600 dark:text-rose-400 font-semibold bg-rose-50 dark:bg-rose-950/50"
                      : "text-stone-500 hover:text-rose-600 dark:text-stone-400 dark:hover:text-rose-400 hover:bg-stone-100 dark:hover:bg-stone-800"
                  }`}
                  title="Like post"
                >
                  <Heart className={`w-3.5 h-3.5 ${likeStatus ? "fill-current text-rose-500" : ""}`} />
                  <span className="tabular-nums">{likes.length}</span>
                </motion.button>

                <AnimatePresence>
                  {likeBurst && (
                    <motion.span
                      initial={{ opacity: 1, y: 0, scale: 0.8 }}
                      animate={{ opacity: 0, y: -26, scale: 1.3 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="absolute -top-3 left-1/2 -translate-x-1/2 text-rose-500 text-[11px] font-bold font-mono pointer-events-none"
                    >
                      +1 ❤️
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className="w-7 h-7 rounded-full bg-stone-100 dark:bg-stone-800 group-hover:bg-emerald-600 dark:group-hover:bg-emerald-500 flex items-center justify-center text-stone-500 dark:text-stone-300 group-hover:text-white transition-all duration-300">
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default Savepost;
