import { useContext, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'motion/react';
import { ArrowLeft, Send, Upload, X } from 'lucide-react';
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Context } from '../../context/Context';
import "./write.css";

const Write = () => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [file, setFile] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { user } = useContext(Context);
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const newPost = {
            username: user.username,
            title,
            desc
        };
        if (file) {
            const data = new FormData();
            data.append("file", file);
            data.append("username", user.username);
            data.append("title", title);
            data.append("desc", desc);
            try {
                await axios.post("https://events-and-news-web-backend.vercel.app/api/upload", data);
                setIsSubmitting(false);
                navigate("/");
            } catch (error) {
                console.log(error);
                setIsSubmitting(false);
            }
        } else {
            try {
                await axios.post('https://events-and-news-web-backend.vercel.app/api/posts', newPost);
                setIsSubmitting(false);
                navigate("/");
            } catch (error) {
                console.log(error);
                setIsSubmitting(false);
            }
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full"
        >
            {/* Top Navigation & Heading */}
            <div className="mb-8 pb-6 border-b border-stone-200 dark:border-stone-800">
                <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors mb-3"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Journal</span>
                </button>
                <span className="block text-xs font-mono uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold mb-1">
                    Compose Story
                </span>
                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                    Publish New Article
                </h1>
            </div>

            {/* Compose Form Card */}
            <form
                onSubmit={handleSubmit}
                className="space-y-6 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-sm p-6 sm:p-10"
            >
                {/* Input 1: Article Image */}
                <div className="relative">
                    <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                        Article Image
                    </label>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="hidden"
                    />
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={`w-full border-2 border-dashed border-stone-200 dark:border-stone-700 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-emerald-500 transition-colors group overflow-hidden ${
                            file ? "p-2 bg-stone-50 dark:bg-stone-850 min-h-36" : "h-36"
                        }`}
                    >
                        {file ? (
                            <img
                                src={URL.createObjectURL(file)}
                                alt="Preview"
                                className="w-full h-auto max-h-60 sm:max-h-72 object-contain rounded-xl"
                            />
                        ) : (
                            <>
                                <Upload className="w-6 h-6 text-stone-400 group-hover:text-emerald-600" />
                                <span className="text-xs text-stone-500 dark:text-stone-400">Click to upload cover image</span>
                            </>
                        )}
                    </button>
                    {file && (
                        <div className="mt-2 flex justify-end">
                            <button
                                type="button"
                                onClick={() => {
                                    setFile(null);
                                    if (fileInputRef.current) fileInputRef.current.value = "";
                                }}
                                className="inline-flex items-center gap-1 text-xs text-rose-600 hover:text-rose-500 font-mono"
                            >
                                <X className="w-3.5 h-3.5" />
                                <span>Remove Image</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Input 2: Story Title */}
                <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                        Title *
                    </label>
                    <input
                        type="text"
                        required
                        placeholder="e.g. Next-Generation Microarchitecture in Silicon"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                </div>

                {/* Input 3: Description (Quill) */}
                <div className="quill-wrapper">
                    <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                        Description *
                    </label>
                    <ReactQuill
                        theme="snow"
                        value={desc}
                        onChange={setDesc}
                        style={{height: "200px", border: "1px solid #b09c9c78"}}
                        className="rounded-xl overflow-hidden bg-white dark:bg-stone-800"
                    />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="px-5 py-2.5 text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded-xl transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl shadow-md transition-all ${
                            isSubmitting ? "cursor-not-allowed opacity-90" : ""
                        }`}
                    >
                        <Send className={`w-3.5 h-3.5 ${isSubmitting ? "animate-pulse" : ""}`} />
                        <span>{isSubmitting ? "Publishing..." : "Publish Story"}</span>
                    </button>
                </div>
            </form>
        </motion.div>
    )
}

export default Write;
