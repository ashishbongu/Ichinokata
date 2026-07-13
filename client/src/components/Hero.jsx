import {
    ArrowRight,
    Brain,
    BookOpen,
    Target,
    Zap,
  } from "lucide-react";
  import { Link } from "react-router-dom";
  
  import heroImage from "../assets/hero1.jpg";
  
  export default function Hero() {
    return (
      <section className="relative overflow-hidden">
  
        {/* Hero */}
        <div className="relative h-screen">
  
          {/* Background Image */}
          <img
            src={heroImage}
            alt="Hero"
            className="absolute inset-0 h-full w-full object-cover"
          />
  
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/35" />
  
          {/* Content */}
          <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-8 text-center">
  
          <div className="max-w-3xl">

          <h1 className="text-4xl font-semibold text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: '"Cormorant Garamond", serif' }} >
            TRAIN UNTIL <span className="text-yellow-400">EXCELLENCE</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-zinc-200">
            Generate AI-powered quizzes, build flashcard decks,
            <br />
            and master any subject through active learning.
            </p>

            <Link
            to="/explore"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-8 py-4 font-semibold text-black transition hover:scale-105 hover:bg-yellow-300"
            >
            Explore the Arena
            <ArrowRight size={18} />
            </Link>

            </div>
  
          </div>
  
        </div>

        <div className="mb-10 mt-10 text-center">

            <p className="uppercase tracking-[0.4em] text-yellow-400 text-sm">
                Explore the Arena
            </p>

            <h2
                className="mt-4 text-4xl font-semibold text-white"
                style={{ fontFamily: '"Cinzel", serif' }}
            >
                The Three Pillars of Ichinokata
            </h2>

            <div className="mx-auto mt-5 h-[2px] w-32 rounded-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

        </div>
  
        {/* Floating Cards */}
  
        <div className="relative mx-auto mt-8 max-w-7xl px-8">  
        <div className="grid gap-8 md:grid-cols-3">
            <InfoCard
            kanji="雷"
            title="Practice"
            description="Generate personalized quizzes from any topic and difficulty."
            />

            <InfoCard
            kanji="知"
            title="Kwoledge"
            description="Organize AI and custom flashcards into reusable decks."
            />

            <InfoCard
            kanji="鍛"
            title="Thunder"
            description="Review explanations, revisit mistakes, and improve continuously."
            />
        </div>
        
        </div>
  
      </section>
    );
  }
  
  function InfoCard({ kanji, title, description }) {
    return (
      <div className="group rounded-3xl border border-white/10 bg-black/30 p-10 text-center backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-yellow-400/40">
  
        <h2
          className="text-7xl text-yellow-400 transition duration-500 group-hover:scale-110"
          style={{ fontFamily: '"Cinzel", serif' }}
        >
          {kanji}
        </h2>
  
        <h3 className="mt-5 text-2xl font-semibold text-white">
          {title}
        </h3>
  
        <p className="mt-4 text-zinc-400 leading-7">
          {description}
        </p>
  
      </div>
    );
  }