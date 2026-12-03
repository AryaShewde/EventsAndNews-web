import { useContext, useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Bookmark } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Context } from "../../context/Context";
import Loading from "../loading/Loading";
import Saveposts from "../../components/saveposts/Saveposts";

const Save = () => {
  const { user } = useContext(Context);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [savedData, setSavedData] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      if (user) {
        try {
          const res = await axios.get(
            `https://events-and-news-web-backend.vercel.app/api/posts/savedposts/${user._id}`
          );
          setSavedData(res.data || []);
          setPosts(res.data || []);
        } catch (err) {
          console.error(err);
        }
      }
      setLoading(false);
    };
    fetchPosts();
  }, [user]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#eceae4] dark:bg-[#0b0f14] transition-colors"
    >
      {loading ? (
        <Loading />
      ) : (
        <div className="w-full">
          {/* Header */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-b border-stone-200 dark:border-stone-800">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors mb-3"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Journal</span>
            </button>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                  Saved Stories
                </h1>
                <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
                  Your personal reading list of bookmarked articles.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 self-start sm:self-auto">
                <Bookmark className="w-3.5 h-3.5 fill-current" />
                <span className="tabular-nums">
                  {posts.length} {posts.length === 1 ? "Saved Story" : "Saved Stories"}
                </span>
              </div>
            </div>
          </div>

          <Saveposts posts={posts} getsavedata={savedData} />
        </div>
      )}
    </motion.div>
  );
};

export default Save;
