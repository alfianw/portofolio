import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  User,
  Mail,
  MessageSquare,
  Send,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Clock,
  Briefcase,
  Copy,
  Check,
  Layers,
  Server,
  Cloud,
  ShieldCheck,
} from "lucide-react";
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa6";
import { contactItemsData, profileData } from "../data/portfolioData";

const capabilities = [
  {
    icon: Layers,
    title: "Full-Stack Web Apps",
    desc: "Angular, ReactJS, Golang, Java Spring Boot & PostgreSQL.",
  },
  {
    icon: Server,
    title: "Microservices & APIs",
    desc: "Java Quarkus, Golang, NestJS, REST APIs & Apache Kafka.",
  },
  {
    icon: Cloud,
    title: "Cloud Migration",
    desc: "AWS to Tencent Cloud, SIT/UAT & production rollouts.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise & FinTech",
    desc: "Software AG webMethods, Oracle DB, QRIS & ISO8583.",
  },
];

const iconForLabel = (label) => {
  switch (label) {
    case "Email":
      return Mail;
    case "LinkedIn":
      return FaLinkedin;
    case "Instagram":
      return FaInstagram;
    case "GitHub":
      return FaGithub;
    default:
      return Mail;
  }
};

const ContactSection = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState({
    visible: false,
    message: "",
    type: "success",
  });

  // Smooth scroll entrance matching light section rhythm
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "start 35%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
    restDelta: 0.001,
  });
  const opacity = useTransform(smoothProgress, [0, 0.75, 1], [0.15, 1, 1]);
  const y = useTransform(smoothProgress, [0, 1], [32, 0]);

  const showToast = (message, type = "success") => {
    setToast({ visible: true, message, type });
    window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .sendForm(
        "service_95k37c4",
        "template_7260d46",
        formRef.current,
        "92r_SBNMvAhNl-x_G"
      )
      .then(
        () => {
          setSending(false);
          formRef.current?.reset();
          showToast("Your message has been sent successfully!", "success");
        },
        () => {
          setSending(false);
          showToast("Something went wrong. Please try again later.", "error");
        }
      );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      showToast("Email copied to clipboard!", "success");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast("Failed to copy email.", "error");
    }
  };

  return (
    <section
      id="Contact"
      ref={sectionRef}
      className="relative z-20 w-full bg-transparent pt-10 pb-16 px-[5%] sm:px-[5%] lg:px-[10%]"
    >
      {toast.visible &&
        createPortal(
          <div
            className={`fixed bottom-6 right-6 z-[9999] flex items-center gap-2.5 px-5 py-3.5 rounded-2xl text-sm font-semibold shadow-2xl border ${
              toast.type === "success"
                ? "bg-emerald-600 text-white border-emerald-500"
                : "bg-red-600 text-white border-red-500"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>,
          document.body
        )}

      <motion.div
        style={reducedMotion ? undefined : { opacity, y }}
        className="will-change-transform"
      >
        <div className="text-center mb-6 sm:px-0 px-[5%]">
          <h2
            className="section-label"
            style={{ fontFamily: "var(--font-display)", color: "#09090b" }}
          >
            Contact Me
          </h2>
        </div>

        <div className="h-auto py-6 flex items-center justify-center md:px-0">
          <div className="container max-w-6xl mx-auto px-[1%] grid grid-cols-1 lg:grid-cols-[44%_56%] gap-6 sm:gap-8 items-stretch">
            {/* LEFT COLUMN: Working EmailJS Direct Message Form */}
            <div className="flex flex-col bg-white rounded-3xl p-6 py-8 sm:p-10 soft-card-shadow h-full justify-between">
              <div>
                <div className="mb-8">
                  <h2
                    className="text-3xl font-bold mb-3"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "#2c67ed",
                    }}
                  >
                    Send a Message
                  </h2>
                  <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                    Have a project, job opportunity, or technical inquiry? Send
                    me a direct message and it will land straight in my inbox.
                  </p>
                </div>

                <form ref={formRef} onSubmit={handleSendEmail} className="space-y-5">
                  <div className="relative group">
                    <User className="absolute left-4 top-4 w-5 h-5 text-zinc-500 group-focus-within:text-[#2c67ed] transition-colors" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      disabled={sending}
                      required
                      className="w-full p-4 pl-12 bg-zinc-100/80 rounded-xl border border-transparent placeholder-zinc-500 text-zinc-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#2c67ed]/20 focus:border-[#2c67ed] transition-colors duration-200 disabled:opacity-50"
                    />
                  </div>

                  <div className="relative group">
                    <Mail className="absolute left-4 top-4 w-5 h-5 text-zinc-500 group-focus-within:text-[#2c67ed] transition-colors" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      disabled={sending}
                      required
                      className="w-full p-4 pl-12 bg-zinc-100/80 rounded-xl border border-transparent placeholder-zinc-500 text-zinc-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#2c67ed]/20 focus:border-[#2c67ed] transition-colors duration-200 disabled:opacity-50"
                    />
                  </div>

                  <div className="relative group">
                    <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-zinc-500 group-focus-within:text-[#2c67ed] transition-colors" />
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      disabled={sending}
                      required
                      className="w-full resize-none p-4 pl-12 bg-zinc-100/80 rounded-xl border border-transparent placeholder-zinc-500 text-zinc-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#2c67ed]/20 focus:border-[#2c67ed] transition-colors duration-200 h-[10.5rem] disabled:opacity-50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full cursor-pointer text-white py-4 rounded-xl font-semibold bg-[#2c67ed] hover:bg-[#1d4ed8] shadow-sm transition-[transform,background-color] duration-200 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {sending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Direct Quick Copy Email Bar */}
              <div className="mt-7 pt-6 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Direct Email
                  </p>
                  <p className="text-sm font-semibold text-zinc-800 truncate">
                    {profileData.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-blue-50 text-zinc-700 hover:text-[#2c67ed] text-xs font-semibold transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Collaboration & Services Hub + Connect With Me */}
            <div className="flex flex-col gap-6 sm:gap-8 h-full">
              {/* Availability & What I Can Build Card */}
              <div className="flex flex-col bg-white rounded-3xl p-6 py-8 sm:p-10 soft-card-shadow">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-zinc-100">
                  <div>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Open for Collaboration
                    </span>
                    <h3
                      className="text-2xl font-bold text-zinc-900 mt-3"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      What I Can Help You Build
                    </h3>
                  </div>
                </div>

                {/* Quick Info Row */}
                <div className="flex flex-wrap gap-2.5 mt-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100/80 text-xs font-semibold text-zinc-700">
                    <MapPin className="w-3.5 h-3.5 text-[#2c67ed]" />
                    {profileData.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100/80 text-xs font-semibold text-zinc-700">
                    <Briefcase className="w-3.5 h-3.5 text-[#2c67ed]" />
                    {profileData.yearsExperience} Years Experience
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100/80 text-xs font-semibold text-zinc-700">
                    <Clock className="w-3.5 h-3.5 text-[#2c67ed]" />
                    Fast Response (&lt; 24h)
                  </span>
                </div>

                {/* 2x2 Capabilities Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6">
                  {capabilities.map((cap) => {
                    const CapIcon = cap.icon;
                    return (
                      <div
                        key={cap.title}
                        className="p-4 rounded-2xl bg-zinc-50/90 border border-zinc-200/70 hover:border-[#2c67ed]/35 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2c67ed] flex items-center justify-center mb-3">
                          <CapIcon className="w-4 h-4" />
                        </div>
                        <h4
                          className="text-sm font-bold text-zinc-900"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {cap.title}
                        </h4>
                        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                          {cap.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Connect With Me 2x2 Social Grid Card */}
              <div className="flex-1 flex flex-col justify-center bg-white rounded-3xl p-6 py-8 sm:p-10 soft-card-shadow">
                <h3
                  className="text-xl font-bold text-zinc-900 mb-5 flex items-center gap-2.5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span className="inline-block w-8 h-1 rounded-full bg-[#2c67ed]" />
                  Connect With Me
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {contactItemsData.map((item) => {
                    const Icon = iconForLabel(item.label);
                    return (
                      <a
                        key={item.label}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-zinc-50 hover:bg-blue-50/70 border border-zinc-200/70 hover:border-[#2c67ed]/35 transition-all"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-zinc-100 text-[#2c67ed] flex items-center justify-center shrink-0 group-hover:bg-[#2c67ed] group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-zinc-900">
                              {item.label}
                            </p>
                            <p className="text-xs text-zinc-500 truncate">
                              {item.value}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#2c67ed] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
