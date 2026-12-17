import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  Layers,
  CheckCircle2,
  Code2,
  ChevronRight,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projectsData } from "../data/portfolioData";
import Footer from "../components/Footer";

const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const project = projectsData.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    try {
      sessionStorage.setItem("portfolioReturnToProjects", "1");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [slug]);

  const handleBackToPortfolio = () => {
    try {
      sessionStorage.setItem("portfolioReturnToProjects", "1");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    navigate("/", { state: { scrollTo: "Portfolio-Gallery" } });
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-[#050510] text-white flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          Project Not Found
        </h1>
        <p className="text-slate-400 mt-2 max-w-md text-sm">
          Sorry, the project you are looking for could not be found or has been moved.
        </p>
        <button
          type="button"
          onClick={handleBackToPortfolio}
          className="cursor-pointer mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2c67ed] hover:bg-blue-600 text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#050510] text-white overflow-x-clip flex flex-col">
      {/* Animated floating gradient blobs (matching reference Project Detail) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-24 -left-16 w-72 md:w-96 h-72 md:h-96 rounded-full bg-[#2c67ed]/25 mix-blend-screen filter blur-3xl opacity-70 animate-blob" />
        <div className="absolute top-1/3 -right-20 w-72 md:w-96 h-72 md:h-96 rounded-full bg-indigo-600/20 mix-blend-screen filter blur-3xl opacity-60 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-24 left-1/3 w-72 md:w-96 h-72 md:h-96 rounded-full bg-cyan-500/15 mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-4000" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-16">
        {/* Top bar: Back + Breadcrumb */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          <button
            type="button"
            onClick={handleBackToPortfolio}
            className="cursor-pointer group inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-sm font-semibold text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            Back
          </button>

          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-400">
            <button
              type="button"
              onClick={handleBackToPortfolio}
              className="cursor-pointer hover:text-white transition-colors"
            >
              Portfolio
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-blue-300 font-medium truncate max-w-[200px] sm:max-w-none">
              {project.title}
            </span>
          </div>
        </div>

        {/* 2-Column Project Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Title, Description, CTAs, Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/25 text-xs font-bold text-blue-300">
              {project.category}
            </span>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              {project.title}
            </h1>

            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#2c67ed] to-cyan-400" />

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.description}
            </p>

            {/* Quick Stat Pills */}
            <div className="grid grid-cols-2 gap-3.5 pt-2">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    {project.tech.length}
                  </p>
                  <p className="text-xs text-slate-400">Technologies</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    {project.features.length}
                  </p>
                  <p className="text-xs text-slate-400">Key Features</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#2c67ed] to-[#3c84f6] text-white text-sm font-semibold shadow-[0_10px_28px_rgba(44,103,237,0.4)] hover:-translate-y-0.5 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-sm font-semibold hover:-translate-y-0.5 transition-all"
                >
                  <FaGithub className="w-4 h-4" />
                  Source Code
                </a>
              )}
            </div>

            {/* Technologies Used */}
            <div className="pt-4">
              <h2 className="font-display text-base font-bold text-white flex items-center gap-2 mb-3">
                <Code2 className="w-4 h-4 text-blue-400" />
                Technologies Used
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3.5 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold text-blue-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Image + Key Features Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Preview Image */}
            <div className="rounded-3xl overflow-hidden border border-white/15 bg-white/[0.04] shadow-[0_28px_70px_rgba(0,0,0,0.65)] group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            {/* Key Features Panel */}
            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-7 backdrop-blur-md">
              <h2 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-400" />
                Key Features
              </h2>
              <ul className="space-y-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3c84f6] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </main>

      <div className="relative z-10">
        <Footer light={false} />
      </div>
    </div>
  );
};

export default ProjectDetail;
