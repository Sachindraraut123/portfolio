import React, { useState } from 'react';
import { USER_PROFILE } from '../data/portfolioData';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  Github, 
  Linkedin, 
  Facebook, 
  Instagram, 
  Twitter, 
  MapPin, 
  Sparkles, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Full-Stack Web Development',
    message: ''
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const subjectOptions = [
    'Full-Stack Web Development',
    'PHP & SQL Database Work',
    'Python / Java Integration',
    'UI/UX Web Design',
    'Other Opportunities'
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(USER_PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields before sending.');
      return;
    }

    setStatus('submitting');
    
    // Simulate real submission network delay
    setTimeout(() => {
      setStatus('success');
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 }
      });
      setFormData({
        name: '',
        email: '',
        subject: 'Full-Stack Web Development',
        message: ''
      });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 relative bg-slate-50/50 dark:bg-slate-950/50 border-t border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let's Build Something Great Together
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Have a project in mind, need full-stack web engineering, or want to say hello? Send a message below.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Social Profiles */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-xl font-bold text-white tracking-tight">
                Contact & Profile Directory
              </h3>

              {/* Email Box */}
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
                <span className="text-xs font-medium text-slate-400 block">Direct Email Address:</span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${USER_PROFILE.email}`}
                    className="text-cyan-400 font-mono font-bold text-xs sm:text-sm hover:underline truncate"
                  >
                    {USER_PROFILE.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    id="copy-email-btn"
                    className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-medium shrink-0 transition-colors"
                    title="Copy Email Address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Location Box */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60">
                <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">Location</span>
                  <span className="text-sm font-semibold text-white">{USER_PROFILE.location}</span>
                </div>
              </div>

              {/* Social Media Links List */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Social Media & Code Profiles:
                </h4>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={USER_PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    id="social-github-link"
                    className="flex items-center gap-2 p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-cyan-400 border border-slate-700/60 text-xs font-semibold transition-colors"
                  >
                    <Github className="w-4 h-4 text-cyan-400" />
                    <span>GitHub Profile</span>
                  </a>

                  <a
                    href={USER_PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    id="social-linkedin-link"
                    className="flex items-center gap-2 p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-blue-400 border border-slate-700/60 text-xs font-semibold transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={USER_PROFILE.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    id="social-facebook-link"
                    className="flex items-center gap-2 p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-blue-500 border border-slate-700/60 text-xs font-semibold transition-colors"
                  >
                    <Facebook className="w-4 h-4 text-blue-500" />
                    <span>Facebook</span>
                  </a>

                  <a
                    href={USER_PROFILE.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    id="social-instagram-link"
                    className="flex items-center gap-2 p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-pink-400 border border-slate-700/60 text-xs font-semibold transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-pink-400" />
                    <span>Instagram</span>
                  </a>

                  <a
                    href={USER_PROFILE.socials.twitter}
                    target="_blank"
                    rel="noreferrer"
                    id="social-twitter-link"
                    className="col-span-2 flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-sky-400 border border-slate-700/60 text-xs font-semibold transition-colors"
                  >
                    <Twitter className="w-4 h-4 text-sky-400" />
                    <span>Twitter / X Profile</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                Send a Direct Message
              </h3>

              {status === 'success' && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold">Message Sent Successfully!</h4>
                    <p className="text-xs text-emerald-600/90 dark:text-emerald-400/90 mt-1">
                      Thank you for reaching out to Sachindra Raut. I will review your message and reply back shortly.
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-sm flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      id="contact-name-input"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      id="contact-email-input"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Subject Picker */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Project Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    id="contact-subject-select"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {subjectOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message Box */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Your Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your web project requirements, timeline, or inquiries..."
                    id="contact-message-input"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  id="contact-submit-btn"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {status === 'submitting' ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span>Sending Message...</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      <span>Send Message to Sachindra</span>
                    </span>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
