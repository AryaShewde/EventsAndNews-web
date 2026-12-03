import { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'motion/react';
import { Context } from '../../context/Context';
import {
    ArrowLeft,
    Pencil,
    Trash2,
    Heart,
    Bookmark,
    Share2,
    Check,
    Calendar,
    User,
} from 'lucide-react';
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const SinglePost = () => {
    const navigate = useNavigate();
    const { user } = useContext(Context);
    const location = useLocation();
    const path = location.pathname.split("/")[2];

    const [post, setPost] = useState({});
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [editTitle, setEditTitle] = useState("");
    const [editDesc, setEditDesc] = useState("");
    const [likes, setLikes] = useState([]);
    const [saves, setSaves] = useState([]);
    const [likeloading, setLikeLoading] = useState(false);
    const [saveloading, setSaveLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [copied, setCopied] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const likeStatus = user ? likes.includes(user._id) : false;
    const saveStatus = user ? saves.includes(post._id) : false;
    const isOwner = user && post.username === user.username;

    // Process links in HTML content
    const processLinks = (html) => {
        return html?.replace(/href="(?!https?:\/\/)([^"]*)"/g, 'href="https://$1"') || '';
    };
    const safeHtmlContent = processLinks(desc);

    // Fetch post data
    useEffect(() => {
        const getPost = async () => {
            setPageLoading(true);
            try {
                const res = await axios.get("https://events-and-news-web-backend.vercel.app/api/posts/" + path);
                setPost(res.data);
                setTitle(res.data.title);
                setDesc(res.data.desc);
                setEditTitle(res.data.title);
                setEditDesc(res.data.desc);
                setTitle(res.data.title);
                setLikes(res.data.likes || []);
            } finally {
                setPageLoading(false);
            }
        };
        getPost();
    }, [path]);

    // Fetch saved posts
    useEffect(() => {
        if (!user) return;
        const getSavedPosts = async () => {
            try {
                const res = await axios.get("https://events-and-news-web-backend.vercel.app/api/post/save/" + user._id);
                setSaves(res.data || []);
            } catch (error) {
                console.log(error);
            }
        };
        getSavedPosts();
    }, [user]);

    // Handle editor change
    const handleEditorChange = (content) => {
        setDesc(content);
        setEditDesc(content);
    };

    // Handle like
    const handleLikeStatus = async () => {
        if (!user || likeloading) return;
        setLikeLoading(true);
        try {
            await axios.put(`https://events-and-news-web-backend.vercel.app/api/post/like/${post._id}`, {
                _id: user._id
            });
            setLikes((prev) =>
                likeStatus ? prev.filter((id) => id !== user._id) : [...prev, user._id]
            );
        } catch (error) {
            console.log(error);
        } finally {
            setLikeLoading(false);
        }
    };

    // Handle save
    const handleSaveStatus = async () => {
        if (!user || saveloading) return;
        setSaveLoading(true);
        try {
            await axios.put(`https://events-and-news-web-backend.vercel.app/api/post/save/${post._id}`, {
                _id: user._id
            });
            setSaves((prev) =>
                saveStatus ? prev.filter((id) => id !== post._id) : [...prev, post._id]
            );
        } catch (error) {
            console.log(error);
        } finally {
            setSaveLoading(false);
        }
    };

    // Handle delete
    const handleDelete = async () => {
        try {
            await axios.delete(`https://events-and-news-web-backend.vercel.app/api/posts/${post._id}`, {
                data: { username: user.username }
            });
            window.location.replace("/");
        } catch (error) {
            console.log(error);
        }
    };

    // Handle start edit
    const handleStartEdit = () => {
        setEditTitle(title);
        setEditDesc(desc);
        setConfirmDelete(false);
        setIsEditing(true);
        setTimeout(() => {
            const el = document.querySelector('[data-edit-title]');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    };

    // Handle cancel edit
    const handleCancelEdit = () => {
        setEditTitle(title);
        setEditDesc(desc);
        setIsEditing(false);
    };

    // Handle update
    const handleUpdate = async () => {
        try {
            await axios.put(`https://events-and-news-web-backend.vercel.app/api/posts/${post._id}`, {
                username: user.username,
                title: editTitle,
                desc: editDesc
            });
            setTitle(editTitle);
            setDesc(editDesc);
            setIsEditing(false);
            window.location.reload();
        } catch (error) {
            console.log(error);
        }
    };

    // Handle share/copy link
    const handleShare = () => {
        navigator.clipboard?.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return "";
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (pageLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full"
        >
            {/* Top Navigation & Heading */}
            <div className="mb-8 pb-6 border-b border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors mb-3 sm:mb-0"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Stories</span>
                </button>

                {/* Action Buttons - Only show when logged in */}
                {user && (
                    <div className="flex items-center gap-2">
                        {/* Edit Button - Only for owner */}
                        {isOwner && !isEditing && (
                            <button
                                type="button"
                                onClick={handleStartEdit}
                                className="p-2 rounded-full text-stone-600 dark:text-stone-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors"
                                title="Edit Post"
                            >
                                <Pencil className="w-4 h-4" />
                            </button>
                        )}

                        {/* Delete Button - Only for owner */}
                        {isOwner && !isEditing && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setConfirmDelete(!confirmDelete)}
                                    className={`p-2 rounded-full transition-colors ${confirmDelete
                                        ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
                                        : 'text-stone-600 dark:text-stone-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                                        }`}
                                    title="Delete Post"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </>
                        )}

                        {/* Share Button */}
                        <button
                            type="button"
                            onClick={handleShare}
                            className="p-2 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 rounded-full hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors"
                            title="Copy Link"
                        >
                            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                        </button>

                        {/* Like Button */}
                        <button
                            type="button"
                            onClick={handleLikeStatus}
                            disabled={likeloading}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all ${likeStatus
                                ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 font-medium'
                                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:text-rose-500'
                                }`}
                        >
                            {likeloading ? "" : <Heart className={`w-3.5 h-3.5 ${likeStatus ? 'fill-current text-rose-500' : ''}`} />}
                            <span>{likeloading ? "..." : likes.length}</span>
                        </button>

                        {/* Save Button */}
                        <button
                            type="button"
                            onClick={handleSaveStatus}
                            disabled={saveloading}
                            className={`p-2 rounded-full transition-colors ${saveStatus
                                ? 'text-emerald-600 bg-emerald-100 dark:bg-emerald-950/60'
                                : 'text-stone-600 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                                }`}
                            title={saveStatus ? 'Bookmarked' : 'Save Story'}
                        >
                            <Bookmark className={`w-4 h-4 ${saveStatus ? 'fill-current' : ''}`} />
                        </button>
                    </div>
                )}
            </div>

            {/* Delete Confirmation Banner */}
            <AnimatePresence>
                {confirmDelete && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="mb-6 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                        <p className="text-xs sm:text-sm font-medium text-rose-800 dark:text-rose-200">
                            Are you sure you want to delete this post? This action cannot be undone.
                        </p>
                        <div className="flex items-center gap-2 shrink-0">
                            <button
                                type="button"
                                onClick={() => setConfirmDelete(false)}
                                className="px-3.5 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-200 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleDelete}
                                style={{background: "#ff5050"}}
                                className="px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 rounded-xl shadow-sm transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content Card */}
            <article className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-sm p-6 sm:p-10 space-y-8">

                {/* Post Header */}
                <div className="space-y-4">
                    {/* Date and Author Info */}
                    <div className="flex items-center gap-2 text-xs font-mono text-stone-600 dark:text-stone-300 flex-wrap">
                        <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(post.createdAt)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5" />
                            {post.username}
                        </span>
                    </div>


                    {/* Featured Image */}
                    {post.photo && (
                        <div className="rounded-2xl overflow-hidden shadow-lg border border-stone-200 dark:border-stone-800">
                            <img
                                src={post.photo}
                                alt={post.title}
                                className="w-full aspect-video object-cover"
                            />
                        </div>
                    )}

                    {/* Title - Editable or Display */}
                    {isEditing ? (
                        <input
                            data-edit-title="true"
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                    ) : (
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 leading-tight">
                            {post.title}
                        </h1>
                    )}
                </div>

                {/* Description/Content */}
                <div className="prose prose-stone dark:prose-invert max-w-none">
                    {isEditing ? (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                                    Description
                                </label>
                                <ReactQuill
                                    theme="snow"
                                    value={editDesc}
                                    onChange={handleEditorChange}
                                    style={{ height: "200px", border: "1px solid #b09c9c78" }}
                                    className="rounded-xl overflow-hidden bg-white dark:bg-stone-800"
                                />
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    className="px-5 py-2.5 text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={handleUpdate}
                                    className="px-6 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl shadow-md transition-all"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    ) : (
                        <p
                            className='text-stone-800 dark:text-stone-200 leading-relaxed text-base sm:text-lg'
                            dangerouslySetInnerHTML={{ __html: safeHtmlContent }} />
                    )}
                </div>
            </article>
        </motion.div>
    );
};

export default SinglePost;
