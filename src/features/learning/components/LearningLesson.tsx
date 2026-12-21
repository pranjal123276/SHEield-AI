
"use client";

import { useState } from "react";
import { ArrowLeft, BookOpen, CheckCircle, XCircle } from "lucide-react";
import { LearningItem } from "../types";

interface Props {
  item: LearningItem;
  onBack: () => void;
}

export default function LearningLesson({ item, onBack }: Props) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = item.questions.filter(
    (question, index) => answers[index] === question.answer
  ).length;

  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm md:p-8">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 font-medium text-pink-600 hover:text-pink-800"
      >
        <ArrowLeft size={18} />
        Back to Learning Center
      </button>

      <div className="rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 p-6 text-white">
        <p className="text-sm text-pink-100">{item.category} · {item.level}</p>
        <h1 className="mt-2 text-3xl font-bold">{item.title}</h1>
        <p className="mt-3 text-pink-100">{item.duration}</p>
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Introduction</h2>
        <p className="mt-3 leading-7 text-slate-600">{item.introduction}</p>
      </section>

      <section className="mt-8 space-y-6">
        <h2 className="text-2xl font-bold">Learning Material</h2>

        {item.sections.map((section, index) => (
          <div key={index} className="rounded-2xl bg-slate-50 p-5">
            <h3 className="text-lg font-bold text-slate-800">
              {section.heading}
            </h3>

            <p className="mt-2 leading-7 text-slate-600">
              {section.content}
            </p>

            {section.points && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
                {section.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <section className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-5">
        <h2 className="text-xl font-bold text-green-800">
          Important Safety Tips
        </h2>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-green-900">
          {item.safetyTips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <div className="flex items-center gap-2">
          <BookOpen className="text-pink-600" />
          <h2 className="text-2xl font-bold">Knowledge Check</h2>
        </div>

        <p className="mt-2 text-slate-500">
          Answer the following questions to test your understanding.
        </p>

        {item.questions.map((question, index) => (
          <div key={index} className="mt-6 rounded-2xl border p-5">
            <h3 className="font-semibold">
              {index + 1}. {question.question}
            </h3>

            <div className="mt-4 space-y-3">
              {question.options.map((option, optionIndex) => {
                const selected = answers[index] === optionIndex;
                const correct = question.answer === optionIndex;

                let style = "border-slate-200 hover:border-pink-400";

                if (submitted && correct) {
                  style = "border-green-500 bg-green-50";
                } else if (submitted && selected && !correct) {
                  style = "border-red-500 bg-red-50";
                } else if (selected) {
                  style = "border-pink-500 bg-pink-50";
                }

                return (
                  <button
                    key={optionIndex}
                    disabled={submitted}
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [index]: optionIndex,
                      }))
                    }
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left ${style}`}
                  >
                    <span>{option}</span>

                    {submitted && correct && (
                      <CheckCircle size={18} className="text-green-600" />
                    )}

                    {submitted && selected && !correct && (
                      <XCircle size={18} className="text-red-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <p className="mt-3 text-sm text-slate-600">
                {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!submitted ? (
          <button
            disabled={Object.keys(answers).length !== item.questions.length}
            onClick={() => setSubmitted(true)}
            className="mt-6 rounded-xl bg-pink-600 px-6 py-3 font-semibold text-white hover:bg-pink-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Submit Quiz
          </button>
        ) : (
          <div className="mt-6 rounded-2xl bg-purple-50 p-5">
            <h3 className="text-xl font-bold text-purple-800">
              Your Score: {score}/{item.questions.length}
            </h3>
            <p className="mt-2 text-purple-700">
              {score === item.questions.length
                ? "Excellent! All answers are correct."
                : "Good effort! Review the explanations and learn more."}
            </p>

            <button
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="mt-4 rounded-xl bg-purple-600 px-5 py-2 text-white hover:bg-purple-700"
            >
              Try Again
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
