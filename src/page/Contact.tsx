"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    Loader2,
    CheckCircle2,
    ArrowRight
} from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('sending');
        await new Promise(resolve => setTimeout(resolve, 1500));
        setFormStatus('success');
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const fadeInUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        <main className="min-h-screen bg-[#fafafa] selection:bg-blue-600/10">
            {/* 1. HERO BANNER */}
            <section className="relative h-[50vh] min-h-[450px] flex items-center justify-center bg-slate-900 overflow-hidden">
                <Image
                    src="/img/slide-bg-3.jpg"
                    alt="Contact Banner"
                    fill
                    className="object-cover opacity-40 grayscale-[20%]"
                    priority
                />
                <div className="absolute inset-0 bg-slate-900/40" />
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight">
                            Contact Us
                        </h1>
                        <nav className="flex items-center justify-center space-x-3 text-blue-400 font-bold uppercase text-[10px] tracking-widest">
                            <Link href="/" className="hover:text-white transition-colors">HOME</Link>
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                            <span className="text-white">CONTACT US</span>
                        </nav>
                    </motion.div>
                </div>

                {/* Bottom Wave Divider - Transition into Content Section */}
                <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-[0]">
                    <svg
                        className="relative block w-full h-[60px] md:h-[120px]"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 24 150 28"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <path
                                id="contact-page-wave"
                                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                            />
                        </defs>
                        <g className="parallax">
                            <motion.use
                                href="#contact-page-wave"
                                x="48"
                                y="0"
                                fill="#fafafa"
                                animate={{ x: [-90, 85] }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            />
                        </g>
                    </svg>
                </div>
            </section>

            {/* 2. 4:8 SPLIT CONTENT SECTION */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

                        {/* LEFT COLUMN (4/12) - CONTACT BOXES */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="lg:w-1/3 flex flex-col gap-6"
                        >
                            {/* BOX 1: ADDRESS */}
                            <motion.div variants={fadeInUp} className="bg-white p-8 rounded-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.08)] border-2 border-slate-200 group hover:border-blue-500/30 hover:shadow-[0_20px_70px_-10px_rgba(0,0,0,0.12)] transition-all flex-1 flex flex-col items-center justify-center text-center">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 border border-blue-100">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <h3 className="text-xs font-bold text-slate-800 uppercase mb-3 tracking-[0.2em]">Our Address</h3>
                                <p className="text-slate-950 font-medium text-lg leading-relaxed tracking-tight">
                                    517, Prasad Chambers, <br />
                                    Tata Road No. 2, Opera House, <br />
                                    Mumbai - 400004.
                                </p>
                            </motion.div>

                            {/* BOX 2: CALL US */}
                            <motion.div variants={fadeInUp} className="bg-white p-8 rounded-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.08)] border-2 border-slate-200 group hover:border-slate-400/30 hover:shadow-[0_20px_70px_-10px_rgba(0,0,0,0.12)] transition-all flex-1 flex flex-col items-center justify-center text-center">
                                <div className="w-12 h-12 bg-slate-50 text-slate-900 rounded-xl flex items-center justify-center mb-6 border border-slate-200">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <h3 className="text-xs font-bold text-slate-800 uppercase mb-3 tracking-[0.2em]">Call Us</h3>
                                <p className="text-slate-950 font-bold text-xl tracking-tight">
                                    Phone: +91 98921 71042
                                </p>
                            </motion.div>

                            {/* BOX 3: EMAIL */}
                            <motion.div variants={fadeInUp} className="bg-white p-8 rounded-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.08)] border-2 border-slate-200 group hover:border-blue-500/30 hover:shadow-[0_20px_70px_-10px_rgba(0,0,0,0.12)] transition-all flex-1 flex flex-col items-center justify-center text-center">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 border border-blue-100">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <h3 className="text-xs font-bold text-slate-800 uppercase mb-3 tracking-[0.2em]">Email</h3>
                                <div className="space-y-1">
                                    <p className="text-slate-950 font-medium text-lg tracking-tight">enquiry@metalministry.in</p>
                                    <p className="text-slate-950 font-medium text-lg tracking-tight">info@metalministry.in</p>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* RIGHT COLUMN (8/12) - INQUIRY FORM */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-2/3"
                        >
                            <div className="bg-white p-10 md:p-14 rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border-2 border-slate-200 relative overflow-hidden h-full flex flex-col justify-center">
                                {formStatus === 'success' ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="py-12 text-center space-y-8"
                                    >
                                        <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto shadow-xl shadow-blue-600/30">
                                            <CheckCircle2 className="w-10 h-10" />
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="text-3xl font-bold text-slate-950 uppercase tracking-tighter">Inquiry Received</h3>
                                            <p className="text-slate-800 font-medium max-w-sm mx-auto">Thank you for contacting us. Our team will get back to you shortly.</p>
                                        </div>
                                        <button
                                            onClick={() => setFormStatus('idle')}
                                            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 hover:text-slate-900 transition-colors"
                                        >
                                            Submit Another Request <ArrowRight className="w-3 h-3" />
                                        </button>
                                    </motion.div>
                                ) : (
                                    <div className="space-y-10">
                                        <div className="space-y-2">
                                            <h2 className="text-3xl font-bold text-slate-950 tracking-tight">Inquiry Specification</h2>
                                            <p className="text-slate-800 font-medium">Fill out the form below to receive a technical quote for your requirements.</p>
                                        </div>

                                        <form onSubmit={handleSubmit} className="space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-950 ml-1">Full Name</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                        placeholder="e.g. Alexander Pierce"
                                                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white p-5 rounded-xl outline-none transition-all font-semibold text-slate-950 placeholder:text-slate-500"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-950 ml-1">Official Email</label>
                                                    <input
                                                        type="email"
                                                        required
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                        placeholder="contact@company.com"
                                                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white p-5 rounded-xl outline-none transition-all font-semibold text-slate-950 placeholder:text-slate-500"
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-950 ml-1">Technical Subject</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.subject}
                                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                                    placeholder="Material Application / RFQ Specification"
                                                    className="w-full bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white p-5 rounded-xl outline-none transition-all font-semibold text-slate-950 placeholder:text-slate-500"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-950 ml-1">Requirements Profile</label>
                                                <textarea
                                                    rows={5}
                                                    required
                                                    value={formData.message}
                                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                    placeholder="Please specify grades, dimensions, and certifications required..."
                                                    className="w-full bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white p-5 rounded-xl outline-none transition-all font-semibold text-slate-950 placeholder:text-slate-500 resize-none"
                                                ></textarea>
                                            </div>
                                            <button
                                                disabled={formStatus === 'sending'}
                                                className="w-full py-6 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-xl transition-all duration-500 flex items-center justify-center gap-4 uppercase text-xs tracking-[0.3em] shadow-xl shadow-slate-900/10 disabled:opacity-70 group"
                                            >
                                                {formStatus === 'sending' ? (
                                                    <>
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                        Transmitting Data...
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>SUBMIT</span>
                                                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                    </>
                                                )}
                                            </button>
                                        </form>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 3. FULL WIDTH MAP INTEGRATION */}
            <section className="relative h-[500px] w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border-t border-slate-100">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.4800237225054!2d72.81506301489935!3d18.95439638715771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce103e6ec89d%3A0xe9100d13231f6ef6!2sPrasad%20Chambers%2C%20Tata%20Rd%20No%202%2C%20Charni%20Road%20East%2C%20Opera%20House%2C%20Girgaon%2C%20Mumbai%2C%20Maharashtra%20400004!5e0!3m2!1sen!2sin!4v1587124612275!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Google Map"
                ></iframe>
            </section>
        </main>
    );
}
