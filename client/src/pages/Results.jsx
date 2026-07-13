import { useEffect, useState } from "react";
import forgeBg from "../assets/hero1.jpg";

export default function Results() {
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    try {
      const storedQuiz = localStorage.getItem("quiz");
      const storedAnswers = localStorage.getItem("answers");

      if (storedQuiz) {
        setQuiz(JSON.parse(storedQuiz));
      }

      if (storedAnswers) {
        setAnswers(JSON.parse(storedAnswers));
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090B] text-white">
        No Quiz Found
      </div>
    );
  }

  let correct = 0;
  let wrong = 0;
  let unattempted = 0;

  quiz.questions.forEach((q, index) => {
    if (answers[index] === undefined) {
      unattempted++;
    } else if (answers[index] === q.correctAnswer) {
      correct++;
    } else {
      wrong++;
    }
  });

  const score = correct - wrong;

  const saveFlashcard = (q) => {
    const cards =
      JSON.parse(localStorage.getItem("flashcards")) || [];

    cards.push({
      question: q.question,
      answer: q.options[q.correctAnswer],
      explanation: q.explanation,
    });

    localStorage.setItem(
      "flashcards",
      JSON.stringify(cards)
    );

    alert("Added to Flashcards");
  };

  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background */}

      <img
        src={forgeBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/80" />

      <div className="relative mx-auto max-w-7xl px-5 py-16">

        <h1
          className="text-center text-4xl md:text-5xl text-white"
          style={{ fontFamily: '"Cinzel", serif' }}
        >
          RESULTS
        </h1>

        <div className="mx-auto mt-4 h-[2px] w-36 rounded-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

        <p className="mt-4 text-center text-zinc-300">
          Review your performance and strengthen your weak areas.
        </p>

        {/* Score Cards */}

        <div className="mt-12 grid gap-6 md:grid-cols-4">

          <ScoreCard
            title="Correct"
            value={correct}
            color="text-green-400"
          />

          <ScoreCard
            title="Wrong"
            value={wrong}
            color="text-red-400"
          />

          <ScoreCard
            title="Skipped"
            value={unattempted}
            color="text-yellow-400"
          />

          <ScoreCard
            title="Score"
            value={score}
            color="text-white"
          />

        </div>

        {/* Questions */}

        <div className="mt-14 space-y-8">

          {quiz.questions.map((q, index) => {

            const userAnswer = answers[index];

            const correctAnswer = q.options[q.correctAnswer];

            const isCorrect =
              userAnswer === q.correctAnswer;

            return (

              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-black/40 p-8 backdrop-blur-xl"
              >

                <div className="flex items-center justify-between flex-wrap gap-3">

                  <h2 className="text-2xl font-semibold text-white">

                    Question {index + 1}

                  </h2>

                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      userAnswer === undefined
                        ? "bg-yellow-500 text-black"
                        : isCorrect
                        ? "bg-green-600 text-white"
                        : "bg-red-600 text-white"
                    }`}
                  >
                    {userAnswer === undefined
                      ? "Skipped"
                      : isCorrect
                      ? "Correct"
                      : "Wrong"}
                  </span>

                </div>

                <p className="mt-6 text-lg text-zinc-100">

                  {q.question}

                </p>

                <div className="mt-6 rounded-xl bg-zinc-900/60 p-5">

                  <p>

                    <span className="font-semibold text-zinc-400">
                      Your Answer:
                    </span>{" "}

                    {userAnswer === undefined
                      ? "Not Answered"
                      : q.options[userAnswer]}

                  </p>

                  <p className="mt-3 text-green-400">

                    <span className="font-semibold">
                      Correct Answer:
                    </span>{" "}

                    {correctAnswer}

                  </p>

                </div>

                <div className="mt-6">

                  <h3 className="text-yellow-400 font-semibold">

                    Explanation

                  </h3>

                  <p className="mt-2 leading-8 text-zinc-300">

                    {q.explanation}

                  </p>

                </div>

                <button
                  onClick={() => saveFlashcard(q)}
                  className="mt-8 rounded-xl bg-yellow-400 px-6 py-3 font-semibold text-black transition hover:scale-105 hover:bg-yellow-300"
                >
                  + Add to Flashcards
                </button>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}

function ScoreCard({ title, value, color }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-8 text-center backdrop-blur-xl">

      <p className="uppercase tracking-widest text-zinc-400">

        {title}

      </p>

      <h2 className={`mt-4 text-5xl font-bold ${color}`}>

        {value}

      </h2>

    </div>
  );
}