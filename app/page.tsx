"use client";

import { useState } from "react";
import TopicInput from "./components/TopicInput";
import ExplanationCard from "./components/ExplanationCard";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);

  const explainTopic = async () => {
    if (!topic) return;

    setLoading(true);

    const res = await fetch("/api/explain", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ topic }),
    });

    const data = await res.json();

    setExplanation(data.explanation);
    setLoading(false);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold">AI Topic Explainer</h1>

      <TopicInput topic={topic} setTopic={setTopic} />

      <button
        onClick={explainTopic}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {loading ? "Loading..." : "Explain Topic"}
      </button>

      {explanation && (
        <ExplanationCard topic={topic} explanation={explanation} />
      )}
    </main>
  );
}