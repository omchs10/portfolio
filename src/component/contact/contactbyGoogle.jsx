import { useState } from 'react';

const GOOGLE_SCRIPT_URL = process.env.REACT_APP_GOOGLE_SCRIPT_URL || '';

export default function ContactSection({ copyToClipboard }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (status === 'sending') return;

        if (!GOOGLE_SCRIPT_URL) {
            console.error('REACT_APP_GOOGLE_SCRIPT_URL is missing in .env');
            setStatus('error');
            return;
        }

        setStatus('sending');

        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'text/plain;charset=utf-8',
                },
                body: JSON.stringify(formData),
            });

            setStatus('sent');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setStatus('idle'), 6000);
        } catch (err) {
            console.error('Error sending form:', err);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="scroll-mt-28">
            <div className="glass-panel rounded-3xl px-6 sm:px-12 py-3 sm:py-5 shadow-glass relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
                    <div className="lg:col-span-5 space-y-5">
                        <h2 className="font-heading text-3xl font-black text-gray-900">Let's Build Together</h2>
                        <p className="text-sm text-gray-700">
                            Have a project in mind or looking for a GenAI architect? I'm open to full-time roles and freelance consulting. Let's connect!
                        </p>
                        <div className="space-y-3">
                            <a href="mailto:omchs10@gmail.com" className="flex items-center gap-3 group">
                                <div className="w-9 h-9 rounded-xl bg-white/80 border border-girlish-200 flex items-center justify-center text-girlish-700 group-hover:bg-girlish-500 group-hover:text-white transition-all">
                                    <i className="fa-solid fa-envelope"></i>
                                </div>
                                <span className="text-sm font-semibold text-gray-800 group-hover:text-girlish-600">
                                    omchs10@gmail.com
                                </span>
                            </a>
                            <div
                                onClick={() => copyToClipboard && copyToClipboard('+91 7355655802')}
                                className="flex items-center gap-3 group cursor-pointer"
                            >
                                <div className="w-9 h-9 rounded-xl bg-white/80 border border-girlish-200 flex items-center justify-center text-girlish-700 group-hover:bg-girlish-500 group-hover:text-white transition-all">
                                    <i className="fa-solid fa-phone"></i>
                                </div>
                                <span className="text-sm font-semibold text-gray-800 group-hover:text-girlish-600">
                                    +91 7355655802
                                </span>
                            </div>
                            <a
                                href="https://www.linkedin.com/in/omchs10/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 group"
                            >
                                <div className="w-9 h-9 rounded-xl bg-white/80 border border-girlish-200 flex items-center justify-center text-girlish-700 group-hover:bg-girlish-500 group-hover:text-white transition-all">
                                    <i className="fa-brands fa-linkedin-in"></i>
                                </div>
                                <span className="text-sm font-semibold text-gray-800 group-hover:text-girlish-600">
                                    linkedin.com/in/omchs10
                                </span>
                            </a>
                            <a
                                href="https://github.com/omchs10"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 group"
                            >
                                <div className="w-9 h-9 rounded-xl bg-white/80 border border-girlish-200 flex items-center justify-center text-girlish-700 group-hover:bg-girlish-500 group-hover:text-white transition-all">
                                    <i className="fa-brands fa-github"></i>
                                </div>
                                <span className="text-sm font-semibold text-gray-800 group-hover:text-girlish-600">
                                    github.com/omchs10
                                </span>
                            </a>
                            <div className="flex items-center gap-3 group">
                                <div className="w-9 h-9 rounded-xl bg-white/80 border border-girlish-200 flex items-center justify-center text-girlish-700 group-hover:bg-girlish-500 group-hover:text-white transition-all">
                                    <i className="fa-solid fa-location-dot"></i>
                                </div>
                                <span className="text-sm font-semibold text-gray-800 group-hover:text-girlish-600">
                                    Noida, India
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <form
                            onSubmit={handleFormSubmit}
                            className="glass-card rounded-2xl px-6 sm:px-8 py-3.5 sm:py-4 space-y-3 border border-white"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your Name"
                                    required
                                    className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-girlish-200 text-xs focus:outline-none focus:border-girlish-500"
                                />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Your Email"
                                    required
                                    className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-girlish-200 text-xs focus:outline-none focus:border-girlish-500"
                                />
                            </div>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Subject"
                                required
                                className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-girlish-200 text-xs focus:outline-none focus:border-girlish-500"
                            />
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Your Message..."
                                required
                                rows={4}
                                className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-girlish-200 text-xs focus:outline-none focus:border-girlish-500"
                            ></textarea>
                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full bg-gradient-to-r from-girlish-600 to-girlish-400 text-white font-bold py-3 rounded-xl shadow-3d-pink hover:scale-105 active:scale-95 disabled:opacity-60 transition-all text-sm"
                            >
                                {status === 'sending' ? 'Sending...' : 'Send Message'}
                            </button>

                            {status === 'sent' && (
                                <p className="text-xs font-semibold text-emerald-700 text-center">
                                    Message sent! I'll get back to you soon.
                                </p>
                            )}
                            {status === 'error' && (
                                <p className="text-xs font-semibold text-rose-700 text-center">
                                    Could not send message. Please check your configuration or email omchs10@gmail.com.
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}