import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import defaultQuestionsText from "./data/defaultQuestionsText.txt?raw";
import day1Source from "./data/day1.json";
import day2Source from "./data/day2.json";
import day3Source from "./data/pointers_day3_part1.json";
import day3SourcePart2 from "./data/pointers_day3_part2.json";
import day3SourcePart3 from "./data/pointers_day3_part3.json";
import day3SourcePart4 from "./data/pointers_day3_part4.json";
import day3SourcePart5 from "./data/pointers_day3_part5.json";
import preprocessorPart1 from "./data/preprocessor_part1.json";
import preprocessorPart2 from "./data/preprocessor_part2.json";
import preprocessorPart3 from "./data/preprocessor_part3.json";
import preprocessorPart4 from "./data/preprocessor_part4.json";
import preprocessorPart5 from "./data/preprocessor_part5.json";
import debuggingPart1 from "./data/debugging_part1.json";
import debuggingPart2 from "./data/debugging_part2.json";
import debuggingPart3 from "./data/debugging_part3.json";
import debuggingPart4 from "./data/debugging_part4.json";
import debuggingPart5 from "./data/debugging_part5.json";
import dmaPart1 from "./data/dma_part1.json";
import dmaPart2 from "./data/dma_part2.json";
import dmaPart3 from "./data/dma_part3.json";
import dmaPart4 from "./data/dma_part4.json";
import dmaPart5 from "./data/dma_part5.json";
import arraysPart1 from "./data/arrays_part1.json";
import arraysPart2 from "./data/arrays_part2.json";
import arraysPart3 from "./data/arrays_part3.json";
import arraysPart4 from "./data/arrays_part4.json";
import arraysPart5 from "./data/arrays_part5.json";
import stringsPart1 from "./data/strings_part1.json";
import stringsPart2 from "./data/strings_part2.json";
import stringsPart3 from "./data/strings_part3.json";
import stringsPart4 from "./data/strings_part4.json";
import stringsPart5 from "./data/strings_part5.json";
import functionsPart1 from "./data/functions_part1.json";
import functionsPart2 from "./data/functions_part2.json";
import functionsPart3 from "./data/functions_part3.json";
import functionsPart4 from "./data/functions_part4.json";
import functionsPart5 from "./data/functions_part5.json";
import structuresPart1 from "./data/structures_part1.json";
import structuresPart2 from "./data/structures_part2.json";
import structuresPart3 from "./data/structures_part3.json";
import structuresPart4 from "./data/structures_part4.json";
import structuresPart5 from "./data/structures_part5.json";
import {
  FiArrowLeft,
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiEye,
  FiFileText,
  FiClock,
  FiDownload,
  FiHome,
  FiPause,
  FiPlay,
  FiRefreshCcw,
  FiShuffle,
  FiTarget,
  FiXCircle,
} from "react-icons/fi";

const STORAGE_KEY = "placement-quiz-arena-questions-v5";
const SESSION_KEY = "placement-quiz-arena-json-session-v2";
const TIMER_SECONDS = 30;
const SKIPPED = "__SKIPPED__";
const TIME_UP = "__TIME_UP__";
const DAY1_QUESTIONS = day1Source.slice(0, 60);
const DAY2_QUESTIONS = day2Source.slice(0, 60);
const DAY3_QUESTIONS = [
  ...day3Source,
  ...day3SourcePart2,
  ...day3SourcePart3,
  ...day3SourcePart4,
  ...day3SourcePart5,
].slice(0, 60);
const PREPROCESSOR_QUESTIONS = [
  ...preprocessorPart1,
  ...preprocessorPart2,
  ...preprocessorPart3,
  ...preprocessorPart4,
  ...preprocessorPart5,
].slice(0, 60);
const DMA_QUESTIONS = [
  ...dmaPart1,
  ...dmaPart2,
  ...dmaPart3,
  ...dmaPart4,
  ...dmaPart5,
].slice(0, 60);
const DEBUGGING_QUESTIONS = [
  ...debuggingPart1,
  ...debuggingPart2,
  ...debuggingPart3,
  ...debuggingPart4,
  ...debuggingPart5,
].slice(0, 60);
const ARRAYS_QUESTIONS = [
  ...arraysPart1,
  ...arraysPart2,
  ...arraysPart3,
  ...arraysPart4,
  ...arraysPart5,
].slice(0, 60);
const STRINGS_QUESTIONS = [
  ...stringsPart1,
  ...stringsPart2,
  ...stringsPart3,
  ...stringsPart4,
  ...stringsPart5,
].slice(0, 60);
const FUNCTIONS_QUESTIONS = [
  ...functionsPart1,
  ...functionsPart2,
  ...functionsPart3,
  ...functionsPart4,
  ...functionsPart5,
].slice(0, 60);
const STRUCTURES_QUESTIONS = [
  ...structuresPart1,
  ...structuresPart2,
  ...structuresPart3,
  ...structuresPart4,
  ...structuresPart5,
].slice(0, 60);
const DEFAULT_QUESTIONS = [...DAY1_QUESTIONS, ...DAY2_QUESTIONS];

function detectTopicFromSource(source) {
  try {
    const topics = source.map((q) => q.topic).filter(Boolean);
    if (!topics.length) return null;
    const freq = topics.reduce((acc, t) => {
      acc[t] = (acc[t] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0];
  } catch {
    return null;
  }
}
const DAY3_TOPIC =
  detectTopicFromSource([
    ...day3Source,
    ...day3SourcePart2,
    ...day3SourcePart3,
    ...day3SourcePart4,
    ...day3SourcePart5,
  ]) || "Day 3";

const PREPROCESSOR_TOPIC =
  detectTopicFromSource([
    ...preprocessorPart1,
    ...preprocessorPart2,
    ...preprocessorPart3,
    ...preprocessorPart4,
    ...preprocessorPart5,
  ]) || "Preprocessor";
const DMA_TOPIC =
  detectTopicFromSource([
    ...dmaPart1,
    ...dmaPart2,
    ...dmaPart3,
    ...dmaPart4,
    ...dmaPart5,
  ]) || "Dynamic Memory Allocation";
const DEBUGGING_TOPIC =
  detectTopicFromSource([
    ...debuggingPart1,
    ...debuggingPart2,
    ...debuggingPart3,
    ...debuggingPart4,
    ...debuggingPart5,
  ]) || "Debugging";

const ARRAYS_TOPIC =
  detectTopicFromSource([
    ...arraysPart1,
    ...arraysPart2,
    ...arraysPart3,
    ...arraysPart4,
    ...arraysPart5,
  ]) || "Arrays";

const FUNCTIONS_TOPIC =
  detectTopicFromSource([
    ...functionsPart1,
    ...functionsPart2,
    ...functionsPart3,
    ...functionsPart4,
    ...functionsPart5,
  ]) || "Functions";
const STRINGS_TOPIC =
  detectTopicFromSource([
    ...stringsPart1,
    ...stringsPart2,
    ...stringsPart3,
    ...stringsPart4,
    ...stringsPart5,
  ]) || "Strings";
const STRUCTURES_TOPIC =
  detectTopicFromSource([
    ...structuresPart1,
    ...structuresPart2,
    ...structuresPart3,
    ...structuresPart4,
    ...structuresPart5,
  ]) || "Structures";

const sampleText = `1. What is the output of sizeof('A') in C?
A. 1
B. 2
C. Size of int
D. Compilation error
Correct Answer: Option C
Explanation: Character constants are treated as integer constants in C.

2. Which operator works only with integer operands?
A. +
B. *
C. %
D. /
Correct Answer: Option C
Explanation: The modulus operator works only with integer operands.`;

function normalizeText(value) {
  return value.replace(/\r/g, "").replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
}

function isNumberedQuestionLine(line) {
  return /^\s*(?:Q(?:uestion)?\s*)?(\d{1,4})\.\s+(.+)/i.test(line);
}

function getQuestionNumber(line) {
  const match = line.match(/^\s*(?:Q(?:uestion)?\s*)?(\d{1,4})\.\s+/i);
  return match ? Number(match[1]) : null;
}

function isSectionHeading(line) {
  const value = line.trim();
  return (
    /(?:^|\))\s*C\s+.+MCQs$/i.test(value) && !isNumberedQuestionLine(value)
  );
}

function splitIntoQuestionBlocks(text) {
  const normalized = normalizeText(text);
  const blocks = [];
  let currentBlock = [];

  normalized.split("\n").forEach((line) => {
    if (isSectionHeading(line)) return;
    if (isNumberedQuestionLine(line)) {
      if (currentBlock.length) blocks.push(currentBlock.join("\n").trim());
      currentBlock = [line];
      return;
    }
    if (currentBlock.length) currentBlock.push(line);
  });

  if (currentBlock.length) blocks.push(currentBlock.join("\n").trim());
  return blocks;
}

function cleanQuestionLine(line) {
  return line
    .replace(/^\s*(?:Q(?:uestion)?\s*)?\d{1,4}\.\s*/i, "")
    .replace(/^Question\s*[:\-]\s*/i, "")
    .replace(/[ \t]+$/g, "");
}

function compactLines(lines) {
  const result = [...lines];
  while (result.length && !result[0].trim()) result.shift();
  while (result.length && !result[result.length - 1].trim()) result.pop();
  return result;
}

function countChar(value, char) {
  return (value.match(new RegExp(`\\${char}`, "g")) || []).length;
}

function hasCodeShape(value) {
  return /#include|int\s+main\s*\(|printf\s*\(|scanf\s*\(|\{|\}|;|^\s*(if|else|switch|case|for|while|do)\b/im.test(
    value,
  );
}

function scoreOptionGroup(lines) {
  const text = compactLines(lines).join("\n");
  if (!text.trim()) return -200;
  let score = 0;
  const first = compactLines(lines)[0]?.trim() || "";
  const last = compactLines(lines).at(-1)?.trim() || "";
  const open = countChar(text, "{");
  const close = countChar(text, "}");
  const codeLike = hasCodeShape(text);

  if (/^(None|All|Both|True|False|Error|Warning|Garbage|Yes|No)\b/i.test(first))
    score += 5;
  if (/^\}/.test(first)) score -= 40;
  if (/^else\b/i.test(first)) score -= 8;
  if (codeLike && open === close) score += 18;
  if (codeLike && open !== close) score -= Math.abs(open - close) * 16;
  if (/[{(]$/.test(last) && !/^\s*\}$/.test(last)) score -= 14;
  if (lines.length === 1) score += 6;
  if (lines.length > 8) score -= (lines.length - 8) * 3;

  return score;
}

function splitTailIntoFourOptions(lines) {
  const source = compactLines(lines);
  const candidates = [];
  const maxGroupSize = Math.min(14, source.length);

  for (let a = 1; a <= maxGroupSize; a += 1) {
    for (
      let b = a + 1;
      b <= Math.min(source.length - 2, a + maxGroupSize);
      b += 1
    ) {
      for (
        let c = b + 1;
        c <= Math.min(source.length - 1, b + maxGroupSize);
        c += 1
      ) {
        const prefix = source.slice(0, a);
        const optionGroups = [
          source.slice(a, b),
          source.slice(b, c),
          source.slice(c, source.length),
        ];
        if (optionGroups.some((group) => !group.length)) continue;

        const allOptions = [prefix, ...optionGroups].map((group) =>
          compactLines(group),
        );
        const score = allOptions.reduce(
          (sum, option) => sum + scoreOptionGroup(option),
          0,
        );
        candidates.push({ groups: allOptions, score });
      }
    }
  }

  return (
    candidates.sort((left, right) => right.score - left.score)[0]?.groups || []
  );
}

function findBestOptionSplit(linesBeforeAnswer) {
  const content = compactLines(linesBeforeAnswer);
  let best = null;
  const firstLine = content[0] || "";
  const syntaxChoiceQuestion =
    /\bsyntax\b/i.test(firstLine) && /\b(correct|valid)\b/i.test(firstLine);

  for (let start = 1; start <= content.length - 4; start += 1) {
    const questionLines = compactLines(content.slice(0, start));
    const optionLines = compactLines(content.slice(start));
    const options = splitTailIntoFourOptions(optionLines);
    if (options.length !== 4) continue;

    const questionText = questionLines.join("\n");
    let score =
      questionLines.length * 2 +
      options.reduce((sum, option) => sum + scoreOptionGroup(option), 0);

    if (hasCodeShape(questionText)) score += 24;
    if (questionLines.length === 1 && hasCodeShape(options[0].join("\n")))
      score += 16;
    if (syntaxChoiceQuestion && questionLines.length === 1) score += 120;
    if (syntaxChoiceQuestion && questionLines.length > 1)
      score -= questionLines.length * 30;
    if (options.some((option) => isNumberedQuestionLine(option.join(" "))))
      score -= 200;
    if (
      questionLines.some(
        (line, index) => index > 0 && /^(None|All|Both)\b/i.test(line.trim()),
      )
    )
      score -= 20;

    if (!best || score > best.score) {
      best = { questionLines, options, score };
    }
  }

  return best;
}

function parseAnswerLetter(answerLines) {
  const text = answerLines.join("\n").trim();
  const match =
    text.match(/\b([A-D])\s*\)/i) ||
    text.match(/\bOption\s+([A-D])\b/i) ||
    text.match(/^\s*([A-D])\b/i);
  return match ? match[1].toUpperCase() : null;
}

function parseQuestionBlock(block, fallbackId) {
  const rawLines = block
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""));
  const questionNumber = getQuestionNumber(rawLines[0]) ?? fallbackId;
  const answerIndex = rawLines.findIndex(
    (line) =>
      /^Answer\s*$/i.test(line.trim()) ||
      /^Correct\s+Answer\s*:?/i.test(line.trim()),
  );
  const explanationIndex = rawLines.findIndex(
    (line) =>
      /^Explanation\s*$/i.test(line.trim()) ||
      /^Explanation\s*[:\-]/i.test(line.trim()),
  );
  const errors = [];

  if (!questionNumber) errors.push("Question number is missing.");
  if (answerIndex < 0) errors.push("Answer label is missing.");
  if (explanationIndex < 0) errors.push("Explanation is missing.");
  if (
    answerIndex >= 0 &&
    explanationIndex >= 0 &&
    explanationIndex <= answerIndex
  )
    errors.push("Explanation appears before the answer.");
  if (errors.length)
    return {
      question: null,
      error: { questionNumber: questionNumber || fallbackId, reasons: errors },
    };

  const split = findBestOptionSplit(rawLines.slice(0, answerIndex));
  const answerLetter = parseAnswerLetter(
    rawLines.slice(answerIndex + 1, explanationIndex),
  );
  const explanation = compactLines(rawLines.slice(explanationIndex + 1))
    .join("\n")
    .trim();
  const reasons = [];

  if (!split) reasons.push("Multi-line option not parsed correctly.");
  if (!answerLetter) reasons.push("Answer is not A/B/C/D.");
  if (!explanation) reasons.push("Explanation is missing.");

  const options =
    split?.options.map((option) => compactLines(option).join("\n").trim()) ||
    [];
  const questionLines = split?.questionLines || [];
  const question = questionLines
    .map((line, index) => (index === 0 ? cleanQuestionLine(line) : line))
    .join("\n")
    .trim();
  const code = hasCodeShape(question)
    ? questionLines.slice(1).join("\n").trim()
    : "";

  if (options.length !== 4)
    reasons.push(`Expected exactly 4 options, found ${options.length}.`);
  if (!question) reasons.push("Question text is missing.");
  if (options.some((option) => !option.trim()))
    reasons.push("One or more options are empty.");

  if (reasons.length)
    return { question: null, error: { questionNumber, reasons } };

  const correctAnswer = answerLetter.charCodeAt(0) - 65;
  return {
    question: {
      id: questionNumber,
      sourceNumber: questionNumber,
      question,
      code,
      options,
      correctAnswer,
      correctOption: answerLetter,
      explanation,
    },
    error: null,
  };
}

function parseQuestionsDetailed(rawText) {
  const blocks = splitIntoQuestionBlocks(rawText);
  const parsed = blocks.map((block, index) =>
    parseQuestionBlock(block, index + 1),
  );
  return {
    questions: parsed
      .filter((item) => item.question)
      .map((item) => item.question),
    errors: parsed.filter((item) => item.error).map((item) => item.error),
    total: blocks.length,
  };
}

function parseQuestions(rawText) {
  return parseQuestionsDetailed(rawText).questions;
}

function shuffleArray(items) {
  return [...items]
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
}

function prepareQuestions(
  questions,
  shouldShuffleQuestions,
  shouldShuffleOptions,
) {
  const base = shouldShuffleQuestions
    ? shuffleArray(questions)
    : [...questions];
  return base.map((question, index) => {
    if (!shouldShuffleOptions) return { ...question, quizId: index + 1 };
    const optionObjects = question.options.map((text, optionIndex) => ({
      text,
      originalIndex: optionIndex,
    }));
    const shuffledOptions = shuffleArray(optionObjects);
    return {
      ...question,
      quizId: index + 1,
      options: shuffledOptions.map((option) => option.text),
      correctAnswer: shuffledOptions.findIndex(
        (option) => option.originalIndex === question.correctAnswer,
      ),
    };
  });
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function getPerformance(accuracy) {
  if (accuracy >= 85) return "Excellent";
  if (accuracy >= 70) return "Good";
  if (accuracy >= 50) return "Average";
  return "Needs Practice";
}

function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-arena-bg">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(59,130,246,0.24),transparent_28%),radial-gradient(circle_at_78%_12%,rgba(139,92,246,0.18),transparent_30%),linear-gradient(135deg,#0B1220_0%,#111827_46%,#0B1220_100%)]" />
      <div className="absolute inset-0 opacity-[0.09] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:42px_42px]" />
      <div className="particle particle-one" />
      <div className="particle particle-two" />
      <div className="particle particle-three" />
    </div>
  );
}

function Navbar({ onHome }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-arena-nav/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <button onClick={onHome} className="flex items-center gap-3 text-left">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-arena-blue to-arena-purple shadow-glow">
            <FiTarget className="text-xl text-white" />
          </span>
          <span>
            <span className="block font-heading text-lg font-semibold text-white">
              Placement Quiz Arena
            </span>
            <span className="block text-sm text-arena-muted">
              C Programming Practice
            </span>
          </span>
        </button>
      </div>
    </header>
  );
}

function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      className={`ripple inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-arena-blue to-arena-purple px-5 py-3 font-heading font-medium text-white shadow-glow transition hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.06] px-5 py-3 font-heading font-medium text-white transition hover:scale-[1.02] hover:border-arena-accent hover:bg-arena-blue/10 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Home({
  rawText,
  setRawText,
  questions,
  parseMessage,
  importFailed,
  onStart,
  savedSession,
}) {
  const midpoint = DAY1_QUESTIONS.length;
  const cards = [
    {
      key: "day1",
      icon: "📘",
      title: "Day 1 Quiz",
      subtitle: "Intermediate C Programming",
      count: DAY1_QUESTIONS.length,
      gradient: "from-arena-blue to-cyan-400",
    },
    {
      key: "day2",
      icon: "📙",
      title: "Day 2 Quiz",
      subtitle: "Advanced C Programming",
      count: DAY2_QUESTIONS.length,
      gradient: "from-arena-purple to-arena-warning",
    },
    {
      key: "day3",
      icon: "📗",
      title: "Day 3 Quiz",
      subtitle: DAY3_TOPIC,
      count: DAY3_QUESTIONS.length,
      gradient: "from-emerald-400 to-teal-400",
    },
    {
      key: "preprocessor",
      icon: "📕",
      title: "Preprocessor Quiz",
      subtitle: PREPROCESSOR_TOPIC,
      count: PREPROCESSOR_QUESTIONS.length,
      gradient: "from-yellow-400 to-orange-400",
    },
    {
      key: "debugging",
      icon: "🔍",
      title: "Debugging Quiz",
      subtitle: DEBUGGING_TOPIC,
      count: DEBUGGING_QUESTIONS.length,
      gradient: "from-indigo-400 to-purple-500",
    },
    {
      key: "arrays",
      icon: "🧩",
      title: "Arrays Quiz",
      subtitle: ARRAYS_TOPIC,
      count: ARRAYS_QUESTIONS.length,
      gradient: "from-pink-400 to-rose-400",
    },
    {
      key: "strings",
      icon: "🔤",
      title: "Strings Quiz",
      subtitle: STRINGS_TOPIC,
      count: STRINGS_QUESTIONS.length,
      gradient: "from-cyan-400 to-sky-500",
    },
    {
      key: "functions",
      icon: "🛠️",
      title: "Functions Quiz",
      subtitle: FUNCTIONS_TOPIC,
      count: FUNCTIONS_QUESTIONS.length,
      gradient: "from-lime-400 to-emerald-500",
    },
    {
      key: "structures",
      icon: "🏗️",
      title: "Structures Quiz",
      subtitle: STRUCTURES_TOPIC,
      count: STRUCTURES_QUESTIONS.length,
      gradient: "from-cyan-500 to-blue-500",
    },
    {
      key: "dma",
      icon: "📗",
      title: "DMA Quiz",
      subtitle: DMA_TOPIC,
      count: DMA_QUESTIONS.length,
      gradient: "from-sky-400 to-blue-500",
    },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1.05fr_.95fr]"
    >
      <section className="glass rounded-[24px] p-6 shadow-2xl md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-semibold text-white md:text-5xl">
              Placement Quiz Arena
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-arena-muted">
              Professional C programming placement assessment.
            </p>
          </div>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.06] px-4 py-2 text-sm font-semibold text-arena-accent">
            C Assessment
          </span>
        </div>

        {questions.length ? (
          <div className="rounded-[24px] border border-arena-success/20 bg-arena-success/10 p-6">
            <div className="flex items-center gap-3 font-heading text-2xl font-semibold text-white">
              <FiCheckCircle className="text-arena-success" />C Programming Quiz
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.05] p-5">
                <p className="text-sm text-arena-muted">Day 1</p>
                <p className="mt-1 font-heading text-3xl font-semibold text-white">
                  {DAY1_QUESTIONS.length} Questions
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.05] p-5">
                <p className="text-sm text-arena-muted">Day 2</p>
                <p className="mt-1 font-heading text-3xl font-semibold text-white">
                  {DAY2_QUESTIONS.length} Questions
                </p>
              </div>
            </div>
            <p className="mt-5 rounded-full bg-arena-blue/15 px-4 py-3 text-center font-heading font-semibold text-arena-accent">
              Ready to Start
            </p>
          </div>
        ) : (
          <textarea
            value={rawText}
            onChange={(event) => setRawText(event.target.value)}
            placeholder={sampleText}
            className="min-h-[330px] w-full resize-y rounded-[20px] border border-white/[0.08] bg-[#0F172A]/80 p-5 font-body text-sm leading-7 text-white outline-none transition placeholder:text-slate-500 focus:border-arena-accent focus:shadow-glow"
          />
        )}

        {importFailed && (
          <p className="mt-5 text-sm text-arena-danger">{parseMessage}</p>
        )}
      </section>

      <section className="grid content-center gap-5">
        {cards.map((card, index) => (
          <motion.article
            key={card.key}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="glass group rounded-[20px] p-6 shadow-2xl transition hover:-translate-y-1 hover:shadow-glow md:p-8"
          >
            <div className="flex items-start justify-between gap-5">
              <div>
                <div className="text-5xl">{card.icon}</div>
                <h2 className="mt-5 font-heading text-2xl font-semibold text-white">
                  {card.title}
                </h2>
                <p className="mt-2 text-arena-muted">{card.subtitle}</p>
                <p className="mt-4 text-sm font-semibold text-arena-accent">
                  {card.count} Questions
                </p>
              </div>
              <div
                className={`h-24 w-24 rounded-full bg-gradient-to-br ${card.gradient} opacity-30 blur-2xl transition group-hover:opacity-60`}
              />
            </div>
            <PrimaryButton
              disabled={!card.count}
              onClick={() => onStart(card.key)}
              className="mt-8 w-full"
            >
              {savedSession?.quizKey === card.key
                ? `Resume ${card.title}`
                : "Start Quiz"}{" "}
              <FiArrowRight />
            </PrimaryButton>
          </motion.article>
        ))}
      </section>
    </motion.main>
  );
}

function TimerRing({ timeLeft }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (timeLeft / TIMER_SECONDS) * circumference;
  const color =
    timeLeft <= 5 ? "#EF4444" : timeLeft <= 10 ? "#F59E0B" : "#3B82F6";

  return (
    <div className="relative grid h-20 w-20 place-items-center">
      <svg className="-rotate-90" width="74" height="74" viewBox="0 0 74 74">
        <circle
          cx="37"
          cy="37"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,.1)"
          strokeWidth="8"
        />
        <motion.circle
          cx="37"
          cy="37"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.25 }}
        />
      </svg>
      <span className="absolute font-heading text-lg font-semibold text-white">
        {timeLeft}
      </span>
    </div>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="my-4 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#020617]/80 p-4 text-left text-sm leading-7 text-arena-muted shadow-inner">
      <code>{children}</code>
    </pre>
  );
}

function RichText({ text, className = "" }) {
  const lines = String(text || "").split("\n");
  const blocks = [];
  let textLines = [];
  let codeLines = [];

  function flushText() {
    if (textLines.length) {
      blocks.push({ type: "text", value: textLines.join("\n") });
      textLines = [];
    }
  }

  function flushCode() {
    if (codeLines.length) {
      blocks.push({ type: "code", value: codeLines.join("\n") });
      codeLines = [];
    }
  }

  lines.forEach((line) => {
    if (hasCodeShape(line)) {
      flushText();
      codeLines.push(line);
    } else if (codeLines.length && line.trim() === "") {
      codeLines.push(line);
    } else {
      flushCode();
      textLines.push(line);
    }
  });

  flushText();
  flushCode();

  return (
    <div className={`whitespace-pre-wrap ${className}`}>
      {blocks.map((block, index) =>
        block.type === "code" ? (
          <CodeBlock key={`${block.type}-${index}`}>{block.value}</CodeBlock>
        ) : (
          <p key={`${block.type}-${index}`} className="leading-8">
            {block.value}
          </p>
        ),
      )}
    </div>
  );
}

function Modal({ title, children, actions }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#020617]/70 px-5 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass w-full max-w-md rounded-[24px] p-6 text-center shadow-2xl"
      >
        <h2 className="font-heading text-3xl font-semibold text-white">
          {title}
        </h2>
        <div className="mt-4 text-arena-muted">{children}</div>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {actions}
        </div>
      </motion.div>
    </div>
  );
}

function Quiz({ quiz, quizKey, initialSession, onComplete, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(
    initialSession?.currentIndex || 0,
  );
  const [selectedAnswers, setSelectedAnswers] = useState(
    initialSession?.selectedAnswers || {},
  );
  const [timeLeft, setTimeLeft] = useState(
    initialSession?.timeLeft || TIMER_SECONDS,
  );
  const [startedAt] = useState(initialSession?.startedAt || Date.now());
  const [feedback, setFeedback] = useState(null);
  const [confetti, setConfetti] = useState(false);
  const [paused, setPaused] = useState(false);
  const [exitConfirm, setExitConfirm] = useState(false);
  const [submitConfirm, setSubmitConfirm] = useState(false);
  const currentQuestion = quiz.questions[currentIndex];
  const selected = selectedAnswers[currentQuestion.id];
  const isAnswered = typeof selected === "number" || selected === TIME_UP;
  const isSkipped = selected === SKIPPED;
  const progress = ((currentIndex + 1) / quiz.questions.length) * 100;
  const answeredCount = quiz.questions.filter(
    (question) =>
      typeof selectedAnswers[question.id] === "number" ||
      selectedAnswers[question.id] === TIME_UP,
  ).length;
  const skippedCount = quiz.questions.filter(
    (question) => selectedAnswers[question.id] === SKIPPED,
  ).length;
  const remainingCount = quiz.questions.length - answeredCount - skippedCount;

  useEffect(() => {
    setTimeLeft(
      selectedAnswers[currentQuestion.id] === undefined
        ? TIMER_SECONDS
        : timeLeft,
    );
    setFeedback(isAnswered ? "answered" : null);
  }, [currentIndex]);

  useEffect(() => {
    if (isAnswered || paused || exitConfirm || submitConfirm) return undefined;
    const timer = window.setInterval(() => {
      setTimeLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setSelectedAnswers((answers) => ({
            ...answers,
            [currentQuestion.id]: TIME_UP,
          }));
          setFeedback("timeout");
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [currentQuestion.id, isAnswered, paused, exitConfirm, submitConfirm]);

  useEffect(() => {
    const payload = {
      quizKey,
      quiz,
      currentIndex,
      selectedAnswers,
      timeLeft,
      startedAt,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  }, [quizKey, quiz, currentIndex, selectedAnswers, timeLeft, startedAt]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (
        event.key >= "1" &&
        event.key <= "4" &&
        !isAnswered &&
        !paused &&
        !exitConfirm &&
        !submitConfirm
      ) {
        selectOption(Number(event.key) - 1);
      }
      if (event.key === "ArrowRight" && !paused) nextQuestion();
      if (event.key === "ArrowLeft" && !paused) previousQuestion();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function selectOption(optionIndex) {
    const isCorrect = optionIndex === currentQuestion.correctAnswer;
    setSelectedAnswers((answers) => ({
      ...answers,
      [currentQuestion.id]: optionIndex,
    }));
    setFeedback(isCorrect ? "correct" : "wrong");
    if (isCorrect) {
      setConfetti(true);
      window.setTimeout(() => setConfetti(false), 900);
    }
  }

  function previousQuestion() {
    setCurrentIndex((value) => Math.max(value - 1, 0));
  }

  function nextQuestion() {
    if (currentIndex === quiz.questions.length - 1) {
      setSubmitConfirm(true);
      return;
    }
    setCurrentIndex((value) => value + 1);
  }

  function skipQuestion() {
    if (!isAnswered) {
      setSelectedAnswers((answers) => ({
        ...answers,
        [currentQuestion.id]: SKIPPED,
      }));
    }
    if (currentIndex < quiz.questions.length - 1)
      setCurrentIndex((value) => value + 1);
  }

  function submitQuiz() {
    localStorage.removeItem(SESSION_KEY);
    const timeTaken = Math.round((Date.now() - startedAt) / 1000);
    onComplete({ quiz, selectedAnswers, timeTaken });
  }

  function exitToHome() {
    setExitConfirm(false);
    onBack();
  }

  const feedbackLabel =
    feedback === "timeout" || selected === TIME_UP
      ? "Time Up"
      : selected === currentQuestion.correctAnswer
        ? "Correct Answer"
        : isAnswered
          ? "Wrong Answer"
          : null;

  return (
    <main className="mx-auto max-w-[980px] px-5 py-10">
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        className={`glass relative overflow-hidden rounded-[24px] p-5 shadow-2xl transition md:p-10 ${paused ? "blur-sm" : ""}`}
      >
        {confetti && <div className="confetti" />}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
          <div>
            <button
              onClick={() => setExitConfirm(true)}
              className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-arena-muted transition hover:text-white"
            >
              <FiArrowLeft /> Back
            </button>
            <div className="inline-flex rounded-full border border-arena-blue/30 bg-arena-blue/10 px-4 py-2 font-heading text-sm font-semibold text-arena-accent">
              Question {currentIndex + 1} / {quiz.questions.length}
            </div>
            <h1 className="mt-4 font-heading text-2xl font-semibold text-white md:text-3xl">
              {quiz.title}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <GhostButton onClick={() => setPaused(true)} className="px-4 py-2">
              <FiPause /> Pause
            </GhostButton>
            <TimerRing timeLeft={timeLeft} />
          </div>
        </div>

        <div className="mb-8 h-3 overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-arena-blue to-arena-purple shadow-glow"
            animate={{ width: `${progress}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
          >
            <RichText
              text={[currentQuestion.question, currentQuestion.code]
                .filter(Boolean)
                .join("\n\n")}
              className="font-heading text-xl font-semibold text-white md:text-2xl"
            />

            <div className="mt-7 grid gap-4">
              {currentQuestion.options.map((option, optionIndex) => {
                const correct = optionIndex === currentQuestion.correctAnswer;
                const chosen = selected === optionIndex;
                const className =
                  correct && isAnswered
                    ? "border-arena-success bg-arena-success/18 shadow-greenGlow"
                    : chosen && isAnswered
                      ? "border-arena-danger bg-arena-danger/18 shadow-redGlow"
                      : chosen
                        ? "border-arena-blue bg-arena-blue/18 shadow-glow"
                        : "border-white/[0.08] bg-white/[0.06] hover:border-arena-accent hover:bg-arena-blue/10 hover:shadow-glow";

                return (
                  <motion.button
                    key={`${currentQuestion.id}-${optionIndex}`}
                    whileTap={{ scale: isAnswered ? 1 : 0.99 }}
                    animate={
                      chosen && feedback === "wrong"
                        ? { x: [0, -8, 8, -5, 5, 0] }
                        : { x: 0 }
                    }
                    disabled={isAnswered}
                    onClick={() => selectOption(optionIndex)}
                    className={`flex min-h-[72px] items-center gap-4 rounded-2xl border p-4 text-left text-white transition ${className}`}
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.08] font-heading font-semibold">
                      ○ {String.fromCharCode(65 + optionIndex)}
                    </span>
                    <span className="min-w-0 flex-1 whitespace-pre-wrap leading-7">
                      {option}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-7 rounded-2xl border border-l-4 border-arena-blue border-l-arena-accent bg-[#172554]/80 p-5 shadow-xl"
              >
                <div className="mb-3 flex items-center gap-3 font-heading text-lg font-semibold text-white">
                  {feedback === "timeout" ? (
                    <FiClock className="text-arena-warning" />
                  ) : selected === currentQuestion.correctAnswer ? (
                    <FiCheckCircle className="text-arena-success" />
                  ) : (
                    <FiXCircle className="text-arena-danger" />
                  )}
                  {feedbackLabel}
                </div>
                <p className="font-semibold text-arena-accent">
                  Correct Answer: Option{" "}
                  {String.fromCharCode(65 + currentQuestion.correctAnswer)}
                </p>
                <p className="mt-3 leading-7 text-arena-muted">
                  <span className="font-semibold text-white">
                    💡 Explanation
                  </span>{" "}
                  {currentQuestion.explanation}
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 grid gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 text-sm text-arena-muted sm:grid-cols-4">
          <span>
            Answered: <strong className="text-white">{answeredCount}</strong>
          </span>
          <span>
            Remaining: <strong className="text-white">{remainingCount}</strong>
          </span>
          <span>
            Skipped: <strong className="text-white">{skippedCount}</strong>
          </span>
          <span>
            Time Left: <strong className="text-white">{timeLeft}s</strong>
          </span>
        </div>

        <div className="mt-6 flex flex-wrap justify-between gap-3">
          <GhostButton onClick={previousQuestion} disabled={currentIndex === 0}>
            <FiArrowLeft /> Previous
          </GhostButton>
          <GhostButton onClick={skipQuestion} disabled={isAnswered}>
            Skip
          </GhostButton>
          <PrimaryButton onClick={nextQuestion}>
            {currentIndex === quiz.questions.length - 1 ? "Submit" : "Next"}{" "}
            <FiArrowRight />
          </PrimaryButton>
        </div>
      </motion.section>
      {paused && (
        <Modal
          title="Quiz Paused"
          actions={
            <>
              <PrimaryButton onClick={() => setPaused(false)}>
                <FiPlay /> Resume Quiz
              </PrimaryButton>
              <GhostButton onClick={exitToHome}>
                <FiHome /> Back to Home
              </GhostButton>
            </>
          }
        >
          <p>Your timer is stopped. Resume when you are ready.</p>
        </Modal>
      )}
      {exitConfirm && (
        <Modal
          title="Are you sure?"
          actions={
            <>
              <PrimaryButton onClick={() => setExitConfirm(false)}>
                Continue Quiz
              </PrimaryButton>
              <GhostButton onClick={exitToHome}>Exit to Home</GhostButton>
            </>
          }
        >
          <p>Your progress will be saved.</p>
        </Modal>
      )}
      {submitConfirm && (
        <Modal
          title="Submit Quiz?"
          actions={
            <>
              <GhostButton onClick={() => setSubmitConfirm(false)}>
                Cancel
              </GhostButton>
              <PrimaryButton onClick={submitQuiz}>Submit</PrimaryButton>
            </>
          }
        >
          <div className="grid gap-2 text-left">
            <p>You cannot change your answers after submission.</p>
            <p>
              Questions Answered:{" "}
              <strong className="text-white">{answeredCount}</strong>
            </p>
            <p>
              Questions Remaining:{" "}
              <strong className="text-white">{remainingCount}</strong>
            </p>
            <p>
              Skipped: <strong className="text-white">{skippedCount}</strong>
            </p>
            <p>
              Time Left: <strong className="text-white">{timeLeft}s</strong>
            </p>
          </div>
        </Modal>
      )}
    </main>
  );
}

function downloadQuizPdf(result) {
  const { quiz, score, wrong, accuracy, timeTaken } = result;
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  doc.setFillColor(11, 18, 32);
  doc.rect(0, 0, 595, 842, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Placement Quiz Arena", 40, 48);
  doc.setFontSize(15);
  doc.text(quiz.title, 40, 76);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(203, 213, 225);
  doc.text(
    `Final Score: ${score}/${quiz.questions.length}   Wrong: ${wrong}   Percentage: ${accuracy}%   Time Taken: ${formatTime(timeTaken)}`,
    40,
    104,
  );

  const rows = quiz.questions.map((question, index) => {
    const questionText = [question.question, question.code]
      .filter(Boolean)
      .join("\n\n");
    return [
      `${index + 1}. ${questionText}`,
      question.options
        .map(
          (option, optionIndex) =>
            `${String.fromCharCode(65 + optionIndex)}. ${option}`,
        )
        .join("\n"),
      `Option ${String.fromCharCode(65 + question.correctAnswer)}`,
      question.explanation,
    ];
  });

  autoTable(doc, {
    startY: 132,
    head: [["Question", "Options", "Correct Answer", "Explanation"]],
    body: rows,
    styles: {
      fontSize: 8,
      cellPadding: 6,
      valign: "top",
      textColor: [30, 41, 59],
    },
    headStyles: {
      fillColor: [59, 130, 246],
      textColor: 255,
      fontStyle: "bold",
    },
    alternateRowStyles: { fillColor: [241, 245, 249] },
    columnStyles: {
      0: { cellWidth: 130 },
      1: { cellWidth: 145 },
      2: { cellWidth: 80 },
      3: { cellWidth: 160 },
    },
    margin: { left: 40, right: 40 },
  });

  doc.save(`${quiz.title.replace(/\s+/g, "-").toLowerCase()}-questions.pdf`);
}

function Results({ result, onRetry, onHome }) {
  const score = result.quiz.questions.filter(
    (question) =>
      result.selectedAnswers[question.id] === question.correctAnswer,
  ).length;
  const skipped = result.quiz.questions.filter(
    (question) =>
      result.selectedAnswers[question.id] === SKIPPED ||
      result.selectedAnswers[question.id] === undefined,
  ).length;
  const wrong = result.quiz.questions.length - score - skipped;
  const accuracy = Math.round((score / result.quiz.questions.length) * 100);
  const enriched = { ...result, score, wrong, accuracy };
  const [reviewOpen, setReviewOpen] = useState(false);
  const stats = [
    {
      label: "Score",
      value: `${score}/${result.quiz.questions.length}`,
      icon: <FiAward />,
    },
    { label: "Correct", value: score, icon: <FiCheckCircle /> },
    { label: "Wrong", value: wrong, icon: <FiXCircle /> },
    { label: "Skipped", value: skipped, icon: <FiArrowRight /> },
    { label: "Accuracy", value: `${accuracy}%`, icon: <FiTarget /> },
    {
      label: "Time Taken",
      value: formatTime(result.timeTaken),
      icon: <FiClock />,
    },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto max-w-6xl px-5 py-10"
    >
      <section className="glass relative overflow-hidden rounded-[24px] p-6 text-center shadow-2xl md:p-10">
        <div className="confetti" />
        <motion.div
          initial={{ scale: 0.5, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 180 }}
          className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-arena-warning to-arena-purple text-5xl shadow-glow"
        >
          🎉
        </motion.div>
        <h1 className="mt-6 font-heading text-4xl font-semibold text-white">
          Quiz Completed
        </h1>
        <p className="mt-3 text-arena-muted">{result.quiz.title}</p>
        <span className="mt-5 inline-flex rounded-full border border-arena-blue/30 bg-arena-blue/10 px-5 py-2 font-heading font-semibold text-arena-accent">
          {getPerformance(accuracy)}
        </span>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[20px] border border-white/[0.08] bg-white/[0.06] p-5"
            >
              <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl bg-arena-blue/15 text-arena-accent">
                {stat.icon}
              </div>
              <p className="text-sm text-arena-muted">{stat.label}</p>
              <p className="mt-1 font-heading text-2xl font-semibold text-white">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <PrimaryButton onClick={() => downloadQuizPdf(enriched)}>
            <FiFileText /> Download Questions PDF
          </PrimaryButton>
          <GhostButton onClick={() => setReviewOpen((value) => !value)}>
            <FiEye /> Review Answers
          </GhostButton>
          <GhostButton onClick={onRetry}>
            <FiRefreshCcw /> Retry Quiz
          </GhostButton>
          <GhostButton onClick={onHome}>
            <FiHome /> Back Home
          </GhostButton>
        </div>

        {reviewOpen && (
          <div className="mt-8 space-y-4 text-left">
            {result.quiz.questions.map((question, index) => {
              const selected = result.selectedAnswers[question.id];
              const correct = selected === question.correctAnswer;
              const label =
                typeof selected === "number"
                  ? `Option ${String.fromCharCode(65 + selected)}`
                  : "Skipped";
              return (
                <article
                  key={question.id}
                  className={`rounded-2xl border p-5 ${correct ? "border-arena-success/40 bg-arena-success/10" : "border-arena-danger/40 bg-arena-danger/10"}`}
                >
                  <p className="font-heading font-semibold text-white">
                    Question {index + 1}
                  </p>
                  <RichText
                    text={[question.question, question.code]
                      .filter(Boolean)
                      .join("\n\n")}
                    className="mt-2 text-sm text-arena-muted"
                  />
                  <div className="mt-4 grid gap-2 text-sm text-arena-muted md:grid-cols-2">
                    <p>
                      Student Answer:{" "}
                      <span
                        className={
                          correct ? "text-arena-success" : "text-arena-danger"
                        }
                      >
                        {label}
                      </span>
                    </p>
                    <p>
                      Correct Answer:{" "}
                      <span className="text-arena-success">
                        Option{" "}
                        {String.fromCharCode(65 + question.correctAnswer)}
                      </span>
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-arena-muted">
                    <span className="font-semibold text-white">
                      Explanation:
                    </span>{" "}
                    {question.explanation}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </motion.main>
  );
}

export default function App() {
  const [view, setView] = useState("home");
  const [rawText, setRawText] = useState(defaultQuestionsText);
  const [questions, setQuestions] = useState(DEFAULT_QUESTIONS);
  const [parseMessage, setParseMessage] = useState("");
  const [importFailed, setImportFailed] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [activeQuizKey, setActiveQuizKey] = useState(null);
  const [initialSession, setInitialSession] = useState(null);
  const [result, setResult] = useState(null);
  const [savedSession, setSavedSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch {
      return null;
    }
  });
  const [shuffleQuestions] = useState(false);
  const [shuffleOptions] = useState(false);
  const lastQuizKey = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    const block = (event) => event.preventDefault();
    const blockKeys = (event) => {
      const key = event.key.toLowerCase();
      if (
        (event.ctrlKey || event.metaKey) &&
        ["a", "c", "p", "s", "u"].includes(key)
      )
        event.preventDefault();
      if (
        event.key === "F12" ||
        ((event.ctrlKey || event.metaKey) &&
          event.shiftKey &&
          ["i", "j", "c"].includes(key))
      )
        event.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("copy", block);
    document.addEventListener("selectstart", block);
    window.addEventListener("keydown", blockKeys);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("copy", block);
      document.removeEventListener("selectstart", block);
      window.removeEventListener("keydown", blockKeys);
    };
  }, []);

  const quizSets = useMemo(() => {
    return {
      day1: {
        title: "C Programming - Day 1",
        difficulty: "Intermediate",
        questions: DAY1_QUESTIONS,
      },
      day2: {
        title: "C Programming - Day 2",
        difficulty: "Advanced",
        questions: DAY2_QUESTIONS,
      },
      day3: {
        title: `C Programming - ${DAY3_TOPIC}`,
        difficulty: "Intermediate",
        questions: DAY3_QUESTIONS,
      },
      preprocessor: {
        title: `C Programming - ${PREPROCESSOR_TOPIC}`,
        difficulty: "Intermediate",
        questions: PREPROCESSOR_QUESTIONS,
      },
      debugging: {
        title: `C Programming - ${DEBUGGING_TOPIC}`,
        difficulty: "Intermediate",
        questions: DEBUGGING_QUESTIONS,
      },
      arrays: {
        title: `C Programming - ${ARRAYS_TOPIC}`,
        difficulty: "Intermediate",
        questions: ARRAYS_QUESTIONS,
      },
      strings: {
        title: `C Programming - ${STRINGS_TOPIC}`,
        difficulty: "Intermediate",
        questions: STRINGS_QUESTIONS,
      },
      functions: {
        title: `C Programming - ${FUNCTIONS_TOPIC}`,
        difficulty: "Intermediate",
        questions: FUNCTIONS_QUESTIONS,
      },
      structures: {
        title: `C Programming - ${STRUCTURES_TOPIC}`,
        difficulty: "Intermediate",
        questions: STRUCTURES_QUESTIONS,
      },
      dma: {
        title: `C Programming - ${DMA_TOPIC}`,
        difficulty: "Intermediate",
        questions: DMA_QUESTIONS,
      },
    };
  }, []);

  function handleParse() {
    const parsed = parseQuestionsDetailed(rawText);
    if (!parsed.questions.length) {
      setImportFailed(true);
      setParseMessage(
        "Unable to import questions. Please check the question format.",
      );
      return;
    }
    setQuestions(parsed.questions.slice(0, 120));
    setImportFailed(false);
    setParseMessage(`${parsed.questions.length} Questions Ready`);
  }

  function startQuiz(key, forceNew = false) {
    const set = quizSets[key];
    if (!set?.questions.length) return;

    // Resume only if saved session matches the current quiz set size
    if (
      !forceNew &&
      savedSession?.quizKey === key &&
      savedSession.quiz?.questions?.length === set.questions.length
    ) {
      lastQuizKey.current = key;
      setActiveQuiz(savedSession.quiz);
      setActiveQuizKey(key);
      setInitialSession(savedSession);
      setResult(null);
      setView("quiz");
      return;
    }
    lastQuizKey.current = key;
    const preparedQuiz = {
      ...set,
      questions: prepareQuestions(set.questions, false, false),
    };
    localStorage.removeItem(SESSION_KEY);
    setSavedSession(null);
    setActiveQuiz(preparedQuiz);
    setActiveQuizKey(key);
    setInitialSession(null);
    setResult(null);
    setView("quiz");
  }

  function retryQuiz() {
    localStorage.removeItem(SESSION_KEY);
    setSavedSession(null);
    startQuiz(lastQuizKey.current || "day1", true);
  }

  return (
    <>
      <Background />
      <Navbar onHome={() => setView("home")} />
      <AnimatePresence mode="wait">
        {view === "home" && (
          <Home
            key="home"
            rawText={rawText}
            setRawText={setRawText}
            questions={questions}
            onParse={handleParse}
            parseMessage={parseMessage}
            importFailed={importFailed}
            onStart={startQuiz}
            savedSession={savedSession}
          />
        )}
        {view === "quiz" && activeQuiz && (
          <Quiz
            key="quiz"
            quiz={activeQuiz}
            quizKey={activeQuizKey}
            initialSession={initialSession}
            onBack={() => {
              try {
                setSavedSession(
                  JSON.parse(localStorage.getItem(SESSION_KEY) || "null"),
                );
              } catch {
                setSavedSession(null);
              }
              setView("home");
            }}
            onComplete={(payload) => {
              localStorage.removeItem(SESSION_KEY);
              setSavedSession(null);
              setResult(payload);
              setView("results");
            }}
          />
        )}
        {view === "results" && result && (
          <Results
            key="results"
            result={result}
            onRetry={retryQuiz}
            onHome={() => setView("home")}
          />
        )}
      </AnimatePresence>
    </>
  );
}
