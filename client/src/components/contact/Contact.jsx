import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  User,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
} from "lucide-react";

export const ContactUs = () => {
  const [success, setSuccess] = useState(false);
  const form = useRef();
  const navigate = useNavigate();

  const onBack = () => navigate("/");

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      await emailjs.sendForm(
        "service_3cjoy9d",
        "template_sznq15t",
        form.current,
        "bOiH5S8-LWLV4B3mH"
      );
      e.target.reset();
      setSuccess(true);
    } catch (error) {
      console.error(error);
    }
  };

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
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors mb-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Journal</span>
        </button>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-tight">
          Contact Us
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Have a question, story tip, or feedback? Send us a message below.
        </p>
      </div>

      {/* Contact Form Card */}
      <form
        ref={form}
        onSubmit={sendEmail}
        data-testid="contact-form"
        className="space-y-6 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-sm p-6 sm:p-10"
      >
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Message sent successfully!</p>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5">
                Thank you for reaching out. We have received your message and
                will get back to you soon.
              </p>
            </div>
          </motion.div>
        )}

        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5"
          >
            Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="contact-name"
              type="text"
              name="user_name"
              required
              aria-label="Name"
              placeholder="Enter your name"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-sm text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5"
          >
            Email *
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="contact-email"
              type="email"
              name="user_email"
              required
              aria-label="Email"
              placeholder="you@example.com"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-sm text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5"
          >
            Message *
          </label>
          <div className="relative">
            <MessageSquare className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5 pointer-events-none" />
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              aria-label="Message"
              placeholder="Write your message here..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-sm text-stone-900 dark:text-stone-100 placeholder-stone-400 leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl shadow-md transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Message</span>
          </button>
        </div>
      </form>
    </motion.div>
  );
};
