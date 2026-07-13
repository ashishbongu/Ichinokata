import { useEffect, useState } from "react";
import heroBg from "../assets/hero1.jpg";

export default function Flashcards() {
  const [cards, setCards] = useState([]);
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("flashcards")) || [];
    setCards(saved);
  }, []);

  const nextCard = () => {
    if (current < cards.length - 1) {
      setCurrent(current + 1);
      setFlipped(false);
    }
  };

  const prevCard = () => {
    if (current > 0) {
      setCurrent(current - 1);
      setFlipped(false);
    }
  };

  const deleteCard = () => {
    const updated = cards.filter((_, i) => i !== current);

    localStorage.setItem(
      "flashcards",
      JSON.stringify(updated)
    );

    setCards(updated);

    if (current >= updated.length && updated.length > 0) {
      setCurrent(updated.length - 1);
    } else if (updated.length === 0) {
      setCurrent(0);
    }

    setFlipped(false);
  };

  if (cards.length === 0) {
    return (
      <section className="relative min-h-screen overflow-hidden">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/75" />

        <div className="relative flex min-h-screen items-center justify-center px-6">

          <div className="rounded-3xl border border-white/10 bg-black/40 p-12 text-center backdrop-blur-xl">

            <h1
              className="text-4xl text-white"
              style={{ fontFamily: '"Cinzel", serif' }}
            >
              FLASHCARDS
            </h1>

            <div className="mx-auto mt-5 h-[2px] w-32 rounded-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

            <p className="mt-8 text-zinc-300">
              No flashcards available.
            </p>

            <p className="mt-2 text-zinc-500">
              Add flashcards from the Results page.
            </p>

          </div>

        </div>
      </section>
    );
  }

  const card = cards[current];

  return (
    <section className="relative min-h-screen overflow-hidden">

      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/80" />

      <div className="relative mx-auto max-w-5xl px-6 py-16">

        <h1
          className="text-center text-5xl text-white"
          style={{ fontFamily: '"Cinzel", serif' }}
        >
          FLASHCARDS
        </h1>

        <div className="mx-auto mt-5 h-[2px] w-36 rounded-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

        <p className="mt-4 text-center text-zinc-300">
          Click the card to reveal the answer.
        </p>

       <div
        className={`flashcard mt-16 cursor-pointer ${
            flipped ? "flipped" : ""
        }`}
        onClick={() => setFlipped(!flipped)}
        >
        <div className="flashcard-inner">

            {/* FRONT */}

            <div className="flashcard-face rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl p-12 flex flex-col items-center justify-center text-center hover:border-yellow-400 transition">

            <p className="uppercase tracking-[0.3em] text-yellow-400 text-sm">
                Question
            </p>

            <h2 className="mt-8 text-3xl md:text-4xl leading-relaxed text-white">
                {card.question}
            </h2>

            <p className="mt-10 text-zinc-400">
                Click to Reveal
            </p>

            </div>

            {/* BACK */}

            <div className="flashcard-face flashcard-back rounded-3xl border border-yellow-400/40 bg-black/40 backdrop-blur-xl p-12 flex flex-col justify-center">

            <p className="uppercase tracking-[0.3em] text-green-400 text-center text-sm">
                Answer
            </p>

            <h2 className="mt-6 text-3xl text-center text-white">
                {card.answer}
            </h2>

            <div className="mt-10 border-t border-white/10 pt-8">

                <p className="text-zinc-300 leading-8 text-center">
                {card.explanation}
                </p>

            </div>

            </div>

        </div>
        </div>


        <div className="mt-10 flex items-center justify-between">

          <button
            onClick={prevCard}
            disabled={current === 0}
            className="rounded-xl border border-white/20 px-6 py-3 text-white disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-white">
            {current + 1} / {cards.length}
          </span>

          <button
            onClick={nextCard}
            disabled={current === cards.length - 1}
            className="rounded-xl border border-white/20 px-6 py-3 text-white disabled:opacity-40"
          >
            Next
          </button>

        </div>

        <div className="mt-10 flex justify-center">

          <button
            onClick={deleteCard}
            className="rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-500"
          >
            Delete Flashcard
          </button>

        </div>

      </div>

    </section>
  );
}