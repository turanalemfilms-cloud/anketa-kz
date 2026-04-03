"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { useResumeStore } from "@/stores/resume-store";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/button";
import Toggle from "@/components/ui/toggle";
import type { ResumeData } from "@/types/resume";

type Status = "input" | "generating" | "result" | "error";

export default function AiBriefPage() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const { loadFromData, atsOptimized, setAtsOptimized } = useResumeStore();

  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState<Status>("input");
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [error, setError] = useState("");

  async function handleGenerate() {
    if (brief.trim().length < 10) return;

    setStatus("generating");
    setError("");

    try {
      const res = await fetch("/api/resume/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief, locale, atsOptimized }),
      });

      if (!res.ok) {
        throw new Error("Failed to generate");
      }

      const data = await res.json();
      setResumeData(data.resume);
      setStatus("result");
    } catch {
      setError(t("common.error"));
      setStatus("error");
    }
  }

  function handleUseResume() {
    if (!resumeData) return;
    loadFromData(resumeData);
    sessionStorage.setItem("resumeData", JSON.stringify(resumeData));
    sessionStorage.setItem("creationMethod", "AI_BRIEF");
    router.push("/resume/preview");
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">
        {/* Input Phase */}
        {(status === "input" || status === "error") && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-3xl font-bold mb-2">{t("aiBrief.title")}</h1>
              <p className="text-gray-500">{t("aiBrief.description")}</p>
            </div>

            <textarea
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder={t("aiBrief.placeholder")}
              className="w-full h-48 rounded-xl border border-gray-200 bg-white px-4 py-3 text-base placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-y"
              autoFocus
            />

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
              <Toggle
                checked={atsOptimized}
                onChange={setAtsOptimized}
                label={t("form.atsToggle.enable")}
                description={t("resume.atsDescription")}
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm">
                {error}
              </div>
            )}

            <Button
              size="lg"
              onClick={handleGenerate}
              disabled={brief.trim().length < 10}
              className="w-full"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
              {t("aiBrief.generate")}
            </Button>
          </motion.div>
        )}

        {/* Generating Phase */}
        {status === "generating" && (
          <motion.div
            key="generating"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-20 space-y-6"
          >
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-200 rounded-full" />
              <div className="absolute top-0 left-0 w-16 h-16 border-4 border-blue-600 rounded-full border-t-transparent animate-spin" />
            </div>
            <div className="text-center">
              <p className="text-lg font-medium">{t("aiBrief.generating")}</p>
              <p className="text-sm text-gray-500 mt-1">{t("aiBrief.generatingTip")}</p>
            </div>
          </motion.div>
        )}

        {/* Result Phase */}
        {status === "result" && resumeData && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{t("aiBrief.editResult")}</h2>
              {atsOptimized && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  ATS
                </span>
              )}
            </div>

            {/* Resume Preview Summary */}
            <div className="p-6 rounded-2xl border border-gray-200 bg-white space-y-4">
              {resumeData.personalInfo && (
                <div>
                  <h3 className="font-semibold text-lg">
                    {resumeData.personalInfo.lastName}{" "}
                    {resumeData.personalInfo.firstName}
                  </h3>
                  {resumeData.personalInfo.desiredPosition && (
                    <p className="text-blue-600">{resumeData.personalInfo.desiredPosition}</p>
                  )}
                </div>
              )}

              {resumeData.aboutMe && (
                <p className="text-gray-600 text-sm">{resumeData.aboutMe}</p>
              )}

              {resumeData.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills.map((skill) => (
                    <span key={skill} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {resumeData.experience.length > 0 && (
                <div className="space-y-2 pt-2 border-t">
                  {resumeData.experience.map((exp, i) => (
                    <div key={i} className="text-sm">
                      <span className="font-medium">{exp.position}</span>
                      {exp.company && <span className="text-gray-500"> — {exp.company}</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setStatus("input");
                  setResumeData(null);
                }}
                className="flex-1"
              >
                {t("aiBrief.regenerate")}
              </Button>
              <Button onClick={handleUseResume} className="flex-1">
                {t("aiBrief.useThis")}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
