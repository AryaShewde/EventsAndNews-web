import { useContext, useState } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { ArrowLeft, User, Mail, Lock, Eye, EyeOff, Check, Upload, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import { Context } from "../../context/Context";
import avatar from "../../avatar/avatar.jpg";
import "./settings.css";

const Settings = () => {
    const { user, dispatch } = useContext(Context);
    const [file, setFile] = useState(null);
    const [imageUrl, setImageUrl] = useState("");
    const [useFile, setUseFile] = useState(true);
    const [username, setUsername] = useState(user?.username || "");
    const [email, setEmail] = useState(user?.email || "");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [success, setSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [bio, setBio] = useState(user?.bio || "");
    const [insta, setInstagram] = useState(user?.Instagram || "");
    const [twit, setTwitter] = useState(user?.Twitter || "");
    const [linke, setLinkedIn] = useState(user?.LinkedIn || "");
    const [face, setFacebook] = useState(user?.Facebook || "");

    const handleFileChange = (e) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setUseFile(true);
            setImageUrl("");
        }
    };

    const handleAvatarUpload = () => {
        const elem = document.getElementById('fileInput');
        if (elem) elem.click();
    };

    const toggleInputMode = () => {
        setUseFile(!useFile);
        setFile(null);
        setImageUrl("");
    };

    const getCurrentProfilePic = () => {
        if (useFile && file) {
            return URL.createObjectURL(file);
        } else if (!useFile && imageUrl) {
            const safeUrl = imageUrl.trim();
            if (/^https?:\/\//i.test(safeUrl)) {
                return safeUrl;
            }
            return user?.profilePic || avatar;
        }
        return user?.profilePic || avatar;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        dispatch({ type: "UPDATE_START" });

        const updatedUser = {
            userId: user._id,
            username,
            email,
            password,
            bio,
            Instagram: insta,
            Twitter: twit,
            LinkedIn: linke,
            Facebook: face
        };

        // Only add profilePic to updatedUser if the user explicitly provided a URL link
        if (!useFile && imageUrl) {
            const safeUrl = imageUrl.trim();
            if (/^https?:\/\//i.test(safeUrl)) {
                updatedUser.profilePic = safeUrl;
            }
        }

        if (useFile && file) {
            const data = new FormData();
            data.append("file", file);
            data.append("userId", user._id);
            try {
                await axios.put("https://events-and-news-web-backend.vercel.app/api/uploading/" + user._id, data);
            } catch (error) {
                console.log(error);
            }
        }

        try {
            const res = await axios.put('https://events-and-news-web-backend.vercel.app/api/users/' + user._id, updatedUser);
            setSuccess(true);
            setPassword("");
            dispatch({ type: "UPDATE_SUCCESS", payload: res.data });
            setTimeout(() => {
                setIsSubmitting(false);
                setSuccess(false);
                window.location.replace("/");
            }, 500);
        } catch (error) {
            dispatch({ type: "UPDATE_FAILURE" });
            setIsSubmitting(false);
        }
    };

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
                        onClick={() => window.location.replace("/")}
                        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors mb-3"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Journal</span>
                    </button>
                    <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                        Profile Settings
                    </h1>
                    <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
                        Manage your author identity, account credentials, bio, and social media links.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => window.location.replace("/")}
                        className="px-4 py-2.5 text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded-xl transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="settings-form"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl shadow-md transition-all"
                    >
                        <span>{isSubmitting ? "Saving..." : "Save Changes"}</span>
                    </button>
                </div>
            </div>

            <form id="settings-form" onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-sm p-6 sm:p-10">

                {/* 1. Profile Picture Section */}
                <div className="pb-8 border-b border-stone-200 dark:border-stone-800 space-y-4">
                    <div>
                        <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
                            Profile Picture
                        </h2>
                        <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                            Upload a custom photo or paste an image URL.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-4">
                        <div className="relative shrink-0">
                            <div style={{ width: '96px', height: '96px', minWidth: '96px', minHeight: '96px', overflow: 'hidden' }} className="rounded-2xl ring-2 ring-emerald-500/40 shadow-md bg-stone-100 dark:bg-stone-800">
                                <img
                                    src={getCurrentProfilePic()}
                                    alt="Profile Avatar"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                />
                            </div>
                        </div>

                        <div className="flex-1 w-full space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                                {useFile && !imageUrl ? (
                                    <>
                                        <button
                                            type="button"
                                            onClick={handleAvatarUpload}
                                            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 rounded-xl border border-stone-200 dark:border-stone-700 transition-colors"
                                        >
                                            <Upload className="w-3.5 h-3.5" />
                                            <span>Upload Image</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={toggleInputMode}
                                            className="px-4 py-2 text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-emerald-600 transition-colors"
                                        >
                                            Or paste an image URL
                                        </button>
                                    </>
                                ) : (
                                    <div className="w-full flex flex-col sm:flex-row gap-2">
                                        <input
                                            type="url"
                                            placeholder="Paste image URL here..."
                                            value={imageUrl}
                                            onChange={(e) => setImageUrl(e.target.value)}
                                            className="flex-1 px-3.5 py-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                                        />
                                        <button
                                            type="button"
                                            onClick={toggleInputMode}
                                            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 rounded-xl border border-stone-200 dark:border-stone-700 transition-colors"
                                        >
                                            <Upload className="w-3.5 h-3.5" />
                                            <span>Pick File Instead</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                            <input
                                id="fileInput"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                        </div>
                    </div>
                </div>

                {/* 2. Username, Email & Password Section */}
                <div className="pb-8 border-b border-stone-200 dark:border-stone-800 space-y-5">
                    <div style={{paddingBottom: "20px"}}>
                        <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
                            Account Details
                        </h2>
                        <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                            Update your display username, email address, and password.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Username */}
                        <div style={{marginRight: "15px"}}>
                            <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                                Username
                            </label>
                            <div className="relative">
                                <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    type="text"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter your username"
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Password */}
                    <div className="sm:max-w-md mt-4">
                        <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                required
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)} style={{marginLeft: "-30px"}}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* 3. Bio Content Section */}
                <div className="pb-8 border-b border-stone-200 dark:border-stone-800 space-y-3">
                    <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
                        Bio Content
                    </h2>
                    <textarea
                        rows={4}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Write a short bio about yourself..."
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-sm text-stone-900 dark:text-stone-100 leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
                    />
                </div>

                {/* 4. Social Media Links Section */}
                <div className="space-y-5">
                    <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mb-4">
                        Social Media Links
                    </h2>
                    <div style={{gap: "20px"}} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {[
                            { id: 'insta', label: 'Instagram', value: insta, setter: setInstagram, icon: Instagram },
                            { id: 'twit', label: 'Twitter', value: twit, setter: setTwitter, icon: Twitter },
                            { id: 'linke', label: 'LinkedIn', value: linke, setter: setLinkedIn, icon: Linkedin },
                            { id: 'face', label: 'Facebook', value: face, setter: setFacebook, icon: Facebook }
                        ].map((social) => (
                            <div key={social.id}>
                                <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                                    {social.label}
                                </label>
                                <div className="relative">
                                    <social.icon className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        type="url"
                                        value={social.value}
                                        onChange={(e) => social.setter(e.target.value)}
                                        placeholder={`https://${social.label.toLowerCase()}.com/username`}
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="pt-6 border-stone-200 dark:border-stone-800 flex items-center justify-end gap-3">
                    {success && (
                        <div className="flex items-center gap-2 text-emerald-600 font-bold mr-auto">
                            <Check className="w-4 h-4" />
                            <span>Changes Saved</span>
                        </div>
                    )}
                    <button
                        type="button"
                        onClick={() => window.location.replace("/")}
                        className="px-5 py-2.5 text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded-xl transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        <span>{isSubmitting ? "Saving..." : "Save Profile Settings"}</span>
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default Settings;