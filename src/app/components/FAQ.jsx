"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "Is this course online?",
    answer:
      "Yes. All classes are conducted through live online sessions with expert trainers.",
  },
  {
    question: "Who can join this course?",
    answer:
      "12th Pass students, Graduates, Final Year students, Freshers, and Job Seekers can join.",
  },
  {
    question: "Do I need banking experience?",
    answer:
      "No. This course is specially designed for beginners with no prior banking experience.",
  },
  {
    question: "Will I get interview preparation?",
    answer:
      "Yes. Resume building, mock interviews, communication skills, and interview preparation are included.",
  },
  {
    question: "Can I pay in installments?",
    answer:
      "Yes. You can pay the course fee in easy installments of ₹4,000.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Everything you need to know about our Banking & Finance Career
            Launch Program.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-200"
            >
              <button
                onClick={() => toggle(index)}
                aria-expanded={active === index}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <span className="text-sm font-bold text-slate-800">
                  {faq.question}
                </span>

                {active === index ? (
                  <ChevronUp className="text-blue-600" />
                ) : (
                  <ChevronDown className="text-blue-600" />
                )}
              </button>

              <div
                className={`transition-all duration-300 ${
                  active === index
                    ? "max-h-40 opacity-100"
                    : "max-h-0 opacity-0"
                } overflow-hidden`}
              >
                <p className="px-5 pb-5 text-sm leading-6 text-slate-600">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}