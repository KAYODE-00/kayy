"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Pause,
  Play,
} from "lucide-react";
import { FolderKanban, Blocks } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { usePortfolio } from "@/components/PortfolioProvider";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
    },
  },
};

const missingProjectImages = new Set([
  "/webcrate.png",
  "/projects/project3.png",
  "/scribly.png",
]);

const isRealUrl = (url: unknown) =>
  typeof url === "string" &&
  url.trim() !== "" &&
  url.trim() !== "#" &&
  /^https?:\/\//i.test(url.trim());

const hasProjectImage = (image: unknown) =>
  typeof image === "string" &&
  image.trim() !== "" &&
  !missingProjectImages.has(image.trim());

export default function Work() {
  const { projects } = usePortfolio();
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  // Existing CMS project types map to the labels visitors see here.
  const [category, setCategory] = useState<"personal" | "nocode">("personal");

  const filteredProjects = projects.filter(
    (project) => project.type === category,
  );

  // Update interval to only run if there are projects
  useEffect(() => {
    if (!playing || filteredProjects.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % filteredProjects.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [playing, filteredProjects.length]);

  const togglePlayback = () => {
    setPlaying((prev) => !prev);
  };

  // Prevent NaN or division by zero errors when the array is empty
  const next = () => {
    if (filteredProjects.length === 0) return;
    setCurrent((prev) => (prev + 1) % filteredProjects.length);
  };

  const prev = () => {
    if (filteredProjects.length === 0) return;
    setCurrent(
      (prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length,
    );
  };

  useEffect(() => {
    setCurrent(0);
  }, [category, projects.length]);

  const project = filteredProjects[current];
  const categoryLabel = category === "nocode" ? "AI engineering" : "Software engineering";

  if (!project) {
    return (
      <section
        data-lenis-prevent
        className="relative flex max-h-[75vh] flex-col gap-5 overflow-y-auto overscroll-contain pt-10 mx-auto max-w-7xl py-10 z-900"
      >
        <div className="">
          <div className="flex items-center gap-3 z-99 float-right ">
            {/* Personal */}
            <button
              onClick={() => setCategory("personal")}
              className={`group relative flex items-center gap-2 rounded-xl border p-3 transition-all duration-300 ease-in-out ${
                category === "personal"
                  ? "border-white bg-white text-black"
                  : "border-zinc-800 bg-zinc-900 hover:border-zinc-700 hover:bg-zinc-800"
              }`}
            >
              {category === "personal" && (
                <span className="text-sm font-medium z-50 transition-all duration-300 ease-in-out">
                  Personal
                </span>
              )}{" "}
              <FolderKanban size={18} />
              <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-3 py-1 text-xs opacity-0 transition-all group-hover:-translate-y-1 group-hover:opacity-100">
                Personal
              </span>
            </button>

            {/* AI engineering */}
            <button
              onClick={() => setCategory("nocode")}
              className={`group relative flex items-center gap-2 rounded-xl border p-3 transition-all duration-200 ${
                category === "nocode"
                  ? "border-white bg-white text-black"
                  : "border-zinc-800 bg-zinc-900 hover:border-zinc-700 hover:bg-zinc-800"
              }`}
            >
              {category === "nocode" && (
                <span className="text-sm font-medium z-50 transition-all duration-300 ease-in-out">
                  AI engineering
                </span>
              )}{" "}
              <Blocks size={18} />
              <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-3 py-1 text-xs opacity-0 transition-all group-hover:-translate-y-1 group-hover:opacity-100">
                AI engineering
              </span>
            </button>

          </div>
        </div>
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl bg-zinc-900/50 p-10 text-center"
        >
          <h3 className="mb-2 text-xl font-medium text-zinc-300">
            No projects yet
          </h3>
          <p className="text-zinc-500">
            Check back later for {categoryLabel} projects.
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      data-lenis-prevent
      className="relative mt-2 mx-auto max-h-[75vh]  overflow-x-hidden overflow-y-auto overscroll-contain py-5 no-scrollbar"
    >
      <div className="mb-2 flex items-center justify-between  ">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-xl md:text-2xl font-bold "
        >
          {project.title}
        </motion.h1>

        <div className="flex items-center gap-3">
          {/* Personal */}
          <button
            onClick={() => setCategory("personal")}
            className={`group relative flex items-center gap-2 rounded-xl md:rounded-2xl border p-2 md:p-3 transition-all duration-300 ease-in-out ${
              category === "personal"
                ? "border-white bg-white text-black"
                : "border-zinc-800 bg-zinc-900 hover:border-zinc-700 hover:bg-zinc-800"
            }`}
          >
              {category === "personal" && (
              <span className="text-[0.74rem] md:text-sm font-medium z-50 transition-all duration-300 ease-in-out">
                Software engineering
              </span>
            )}{" "}
            <FolderKanban size={18} />
            {/* <span className="pointer-events-none absolute text-white -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-3 py-1 text-xs opacity-0 transition-all group-hover:-translate-y-1 group-hover:opacity-100">
              Software engineering projects
            </span> */}
          </button>

          {/* AI engineering */}
          <button
            onClick={() => setCategory("nocode")}
            className={`group relative flex items-center gap-2  rounded-xl md:rounded-2xl border p-2 md:p-3 transition-all duration-200 ${
              category === "nocode"
                ? "border-white bg-white text-black"
                : "border-zinc-800 bg-zinc-900 hover:border-zinc-700 hover:bg-zinc-800"
            }`}
          >
            {category === "nocode" && (
              <span className="text-[0.74rem] md:text-sm  font-medium z-50 transition-all duration-300 ease-in-out">
                AI engineering
              </span>
            )}{" "}
            <Blocks size={18} />
            {/* <span className="pointer-events-none absolute  text-white -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-3 py-1 text-xs opacity-0 transition-all group-hover:-translate-y-1 group-hover:opacity-100">
              Ai engineering projects
            </span> */}
          </button>
        </div>
      </div>

      <div className="relative    pt-5 ">
        <AnimatePresence mode="wait">
          {project ? (
            <motion.div
              key={current}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.45 }}
            >
              {/* Header */}
              <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between  ">
                {/* Stack Icons */}
                <div className="flex flex-wrap gap-3  ">
                  {project.stack.map((tool) => {
                    const Icon = tool.icon ?? Code2;

                    return (
                      <div key={tool.name} className="group relative">
                        <div className="rounded-2xl bg-zinc-800 p-3 transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black ">
                          <Icon className="text-2xl " />
                        </div>

                        <span
                          className="
                          pointer-events-none
                          absolute
                          -top-8
                          left-1/2
                          -translate-x-1/2
                          whitespace-nowrap
                          rounded-md
                          bg-zinc-800
                          px-3
                          py-1
                          text-xs
                          text-white
                          opacity-0
                          transition-all
                          duration-200
                          group-hover:-translate-y-1
                          group-hover:opacity-100
                        "
                        >
                          {tool.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Body */}
              <div className="grid min-w-0 items-stretch gap-6 md:grid-cols-[360px_minmax(0,1fr)]">
                {/* Project details */}
                <div className="min-w-0 rounded-2xl bg-zinc-900 p-5">
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">What it does</p>
                      <p className="mt-2 text-[0.9rem] leading-7 text-zinc-400">{project.description}</p>
                    </div>

                    <div className="border-t border-zinc-800 pt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Problem it solves</p>
                      <p className="mt-2 text-[0.9rem] leading-7 text-zinc-400">
                        {project.problem ?? "Turns a scattered workflow into a focused, easy-to-use product experience."}
                      </p>
                    </div>

                    <div className="border-t border-zinc-800 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Built with</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((tool) => (
                        <span key={tool.name} className="rounded-lg bg-zinc-800 px-3 py-1.5 text-xs text-zinc-300">{tool.name}</span>
                      ))}
                    </div>
                    </div>
                  </div>
                </div>

                {/* Image */}
                <div className="relative overflow-hidden rounded-2xl bg-zinc-900">
                  {hasProjectImage(project.image) ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`${project.title} image placeholder`}
                      className="h-full min-h-[300px] w-full bg-zinc-900"
                    />
                  )}

                  {hasProjectImage(project.image) && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  )}

                  <div className="absolute bottom-6 left-6 flex gap-4">
                    {isRealUrl(project.live) && (
                      <a
                        href={project.live as string}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-105"
                      >
                        <ArrowUpRight size={18} /> Live site
                      </a>
                    )}

                    {isRealUrl(project.github) && (
                      <a
                        href={project.github as string}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white hover:text-black"
                      >
                        <FaGithub size={18} /> <span className="sr-only">Source code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            // Fallback UI when a category has 0 projects
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl bg-zinc-900/50 p-10 text-center"
            >
              <h3 className="mb-2 text-xl font-medium text-zinc-300">
                No projects yet
              </h3>
              <p className="text-zinc-500">
                Check back later for {category} projects.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation - Only show if there are multiple projects */}
        {filteredProjects.length > 1 && (
          <div className="absolute right-8 top-1/2 flex -translate-y-1/2 flex-col items-center gap-5">
            <button
              onClick={prev}
              className="rounded-full border border-zinc-700 p-3 transition hover:bg-white hover:text-black"
            >
              <ArrowUp size={18} />
            </button>

            <div className="h-20 w-px bg-zinc-700" />

            <button
              onClick={togglePlayback}
              className="rounded-full border border-zinc-700 p-3 transition hover:bg-white hover:text-black"
            >
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>

            <div className="h-20 w-px bg-zinc-700" />

            <button
              onClick={next}
              className="rounded-full border border-zinc-700 p-3 transition hover:bg-white hover:text-black"
            >
              <ArrowDown size={18} />
            </button>
          </div>
        )}

        {/* Counter - Only show if there are projects */}
        {filteredProjects.length > 0 && (
          <div className="absolute bottom-8 right-8 font-mono text-sm tracking-wider">
            <span className="font-semibold text-white">
              {String(current + 1).padStart(2, "0")}
            </span>
            <span className="mx-2 text-zinc-600">/</span>
            <span className="text-zinc-500">
              {String(filteredProjects.length).padStart(2, "0")}{" "}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
