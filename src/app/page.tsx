"use client";
import { ArrowUpRight, Code2, Download, Moon, Sun } from "lucide-react";
import { Globe2, Bot } from "lucide-react";
import MosaicPortrait from "@/components/MosaicPortrait";
import Card from "@/components/Card";
import About from "@/components/About";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import { Skiper52 } from "@/components/ExpandOnHover";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePortfolio } from "@/components/PortfolioProvider";
import TestimonialSlider from "@/components/TestimonialSlider";
import ChatBot from "@/components/Chatbot";
import { SHOW_TESTIMONIALS, SHOW_EXPERIENCE } from "@/data/flags";
import {
  SiDocker,
  SiFastapi,
  SiGithub,
  SiLangchain,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

const ENGINEERING_TOOLS = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Python", icon: SiPython },
  { name: "FastAPI", icon: SiFastapi },
  { name: "LangChain", icon: SiLangchain },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Supabase", icon: SiSupabase },
  { name: "Docker", icon: SiDocker },
  { name: "GitHub", icon: SiGithub },
  { name: "Vercel", icon: SiVercel },
];

const contributionData = Array.from({ length: 365 }, (_, index) => ({
  date: String(index),
  count: (index * 17) % 18,
  level: (index * 7) % 5,
}));

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  const { about, socials, workExperience, rotatingWord, rotatingAlias } =
    usePortfolio();
  const [active, setActive] = useState("");
  const [lightMode, setLightMode] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [showLiveChat, setShowLiveChat] = useState(false);
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") setLightMode(true);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("light-mode", lightMode);
    window.localStorage.setItem(
      "portfolio-theme",
      lightMode ? "light" : "dark",
    );
  }, [lightMode]);
  useEffect(() => {
    if (!active) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [active]);
  return (
    <main
      className={`relative flex min-h-screen flex-col gap-10 bg-black pt-16 p-5 md:p-8 ${active ? "h-screen overflow-hidden" : ""}`}
    >
      {/* <button
        type="button"
        aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
        onClick={() => setLightMode((current) => !current)}
        className="fixed left-5 top-5 z-[80] grid size-11 place-items-center rounded-full border border-zinc-700 bg-zinc-900 text-white shadow-xl transition hover:scale-110 hover:bg-white hover:text-black"
      >
        {lightMode ? <Moon size={18} /> : <Sun size={18} />}
      </button> */}
      <div className="flex items-center justify-center">
        <div className="flex flex-col gap-4">
          <div className="  h-50 w-50 overflow-hidden rounded-full border border-zinc-700 ">
            {/* <MosaicPortrait imageUrl={about.portraitImage} /> */}
            <img
              src={about.portraitImage}
              alt="developer's Portrait"
              className="h-full w-full object-cover opacity-50"
            />
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="text-[0.9rem] md:text-xl">
              <span> I'm a </span>
              <span className="font-semibold text-white">
                Software and Ai engineer
              </span>

              {about.heroText ?? about.description}
            </h1>

            <div className="flex  flex-col md:flex-row  md:items-center  justify-between">
              <div className="flex md:flex-col gap-10 items-center justify-between">
                <Card
                  id="about"
                  active={active === "about"}
                  onClick={() => setActive("about")}
                  onClose={() => setActive("")}
                  header={
                    <div className="flex items-center-safe gap-2 cursor-pointer ">
                      <ArrowUpRight className="text-[0.9rem]" size={30} />{" "}
                      <p className="text-[0.9rem]">View About me</p>
                    </div>
                  }
                >
                  <About />
                </Card>

                <div className=" float-right flex items-center gap-2 text-sm text-zinc-400">
                  <span>{about.rotatingPrefix}</span>

                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingAlias}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35 }}
                      className="font-semibold text-white"
                    >
                      {rotatingAlias}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
              <div className="mt-8  gap-4">
                <div className="flex gap">
                  {" "}
                  <div className="flex flex-wrap items-center gap-4">
                    {socials.map((social) => {
                      const Icon =
                        typeof social.icon === "function" ? social.icon : Code2;

                      if (social.name === "Email") {
                        return (
                          <div
                            key={social.name}
                            className="flex items-center gap-3"
                          >
                            <a
                              href={
                                social.url.startsWith("mailto:")
                                  ? social.url
                                  : `mailto:${social.url}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Email ${social.name}`}
                              className="group relative rounded-2xl bg-zinc-800 p-3 transition-all hover:scale-110 hover:bg-white hover:text-black"
                            >
                              <Icon className="text-3xl" />
                              <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-3 py-1.5 text-xs text-white opacity-0 shadow-xl transition-all group-hover:-translate-y-2 group-hover:opacity-100">
                                {social.name}
                              </span>
                            </a>

                            <button
                              type="button"
                              aria-label="Open live AI chat"
                              onClick={() => setShowLiveChat(true)}
                              className="group relative rounded-2xl bg-zinc-800 p-4 text-white transition-all hover:scale-110 hover:bg-white hover:text-black"
                            >
                              <Bot size={25} />
                              <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-3 py-1.5 text-xs text-white opacity-0 shadow-xl transition-all group-hover:-translate-y-2 group-hover:opacity-100">
                                Live chat
                              </span>
                            </button>
                          </div>
                        );
                      }

                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${social.name}`}
                          className="group relative rounded-2xl bg-zinc-800 p-3 transition-all hover:scale-110 hover:bg-white hover:text-black"
                        >
                          <Icon className="text-3xl" />
                          <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-3 py-1.5 text-xs text-white opacity-0 shadow-xl transition-all group-hover:-translate-y-2 group-hover:opacity-100">
                            {social.name}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>

                <Card
                  id="resume"
                  active={active === "resume"}
                  onClick={() => setActive("resume")}
                  onClose={() => setActive("")}
                  header={
                    <div className="flex items-center gap-2 cursor-pointer">
                      <ArrowUpRight className="" size={30} />{" "}
                      <p className="text-[0.9rem]">
                        {active ? "Resume" : "View Resume"}
                      </p>
                    </div>
                  }
                >
                  <div className="flex justify-end mb-4 ">
                    <a
                      href={about.resumeUrl ?? "/resume.pdf"}
                      download="Abdulwahab_Kayode_Resume.pdf"
                      className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm transition hover:bg-white hover:text-black"
                    >
                      <Download size={18} />
                      Download Resume
                    </a>
                  </div>

                  <div className="overflow-hidden rounded-xl border  border-zinc-800">
                    <iframe
                      src="/resume.pdf"
                      title="Resume"
                      className="w-full h-150 no-scrollbar  "
                    />
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      <AnimatePresence>
        {showLiveChat && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[min(420px,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-zinc-700 bg-[#09090B]/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
              <div className="flex items-center gap-2 text-white">
                <Bot size={18} />
                <span className="text-sm font-medium">Live chat</span>
              </div>
              <button
                type="button"
                onClick={() => setShowLiveChat(false)}
                className="rounded-full border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-zinc-300 transition hover:bg-zinc-800"
              >
                Close
              </button>
            </div>
            <div className="h-[500px] p-5">
              <ChatBot />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* work */}
      <div className="flex flex-col gap-5">
        <div className="min-w-0 flex-1">
          <Skiper52 />
          <Card
            id="work"
            active={active === "work"}
            onClick={() => setActive("work")}
            onClose={() => setActive("")}
            header={
              <div
                className="flex cursor-pointer items-center gap-2 text-[0.9rem]"
              >
                <ArrowUpRight className="" size={30} />{" "}
                {active ? "Projects" : "View Projects"}
              </div>
            }
          >
            <Work />
          </Card>
        </div>
      </div>
      {/* stacks */}
      <div className="flex flex-col gap-5">
        <p className="float-left text-2xl md:text-3xl">
          Stacks &amp; Tools
        </p>
        <div className="min-w-0 flex-1">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="rounded-3xl  p-4 md:col-span-3 md:p-10"
          >
            <div className="grid grid-cols-4 gap-4 sm:grid-cols-4 md:grid-cols-7 lg:grid-cols-8">
              {ENGINEERING_TOOLS.map((tool) => {
                const Icon = tool.icon ?? Code2;
                return (
                  <div
                    key={tool.name}
                    className="group relative flex flex-col items-center"
                  >
                    <div className="rounded-2xl bg-zinc-800 p-3 transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black md:p-5">
                      <Icon className="text-3xl" />
                    </div>
                    <span className="mt-2 text-center text-[10px] text-zinc-400 sm:hidden">
                      {tool.name}
                    </span>
                    <span className="pointer-events-none absolute -top-11 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-3 py-1.5 text-xs text-white opacity-0 shadow-xl transition-all group-hover:-translate-y-2 group-hover:opacity-100 sm:block">
                      {tool.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
      {/* Testimonials */}
      {SHOW_TESTIMONIALS && (
        <div className="flex flex-col gap-5">
          <p className="float-left text-2xl md:text-3xl">
            {about.testimonialsTitle}
          </p>
          <div className="min-w-0 flex-1">
            <div className="mt-12 flex-1">
              <TestimonialSlider />
            </div>
          </div>
        </div>
      )}
      {/* Experience */}
      {SHOW_EXPERIENCE && (
        <div className="flex flex-col gap-5">
          <p className="float-left text-2xl md:text-3xl">
            {about.experienceSectionTitle}
          </p>
          <div className="min-w-0 flex-1">
            <div className="mt-12 flex-1">
              <TestimonialSlider items={workExperience} reverse />
            </div>
          </div>
        </div>
      )}
      {/* GITHUB CONTRIBUTION GRAPH */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-col gap-5 "
      >
        <p className="float-left text-2xl md:text-3xl">
          {about.githubSectionTitle}
        </p>

        <div className="flex items-center justify-center w-full overflow-hidden rounded-xl border border-zinc-800  p-5 md:p-30">
          <img
            src={`https://ghchart.rshah.org/18181b/${about.githubUsername}`}
            alt="GitHub Contribution Graph"
            className="mx-auto block h-auto w-full scale-100 rounded-xl sm:scale-100 md:scale-100"
            loading="lazy"
          />
        </div>
        <p className="mt-4 text-center text-xs text-zinc-500">
          {about.githubSubtitle}{" "}
          <span className="font-mono">{about.githubUsername}</span>
        </p>
      </motion.div>
      <div></div>
    </main>
  );
}
