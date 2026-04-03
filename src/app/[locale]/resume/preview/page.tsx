"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import type { ResumeData } from "@/types/resume";

export default function PreviewPage() {
  const t = useTranslations();
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [viewMode, setViewMode] = useState<"visual" | "ats">("visual");

  useEffect(() => {
    const stored = sessionStorage.getItem("resumeData");
    if (stored) {
      const parsed = JSON.parse(stored);
      // Use startTransition to avoid sync setState in effect warning
      React.startTransition(() => setResume(parsed));
    }
  }, []);

  if (!resume) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">{t("common.error")}</p>
        <Link href="/resume">
          <Button>{t("common.back")}</Button>
        </Link>
      </div>
    );
  }

  const { personalInfo, education, experience, skills, languages, aboutMe, atsOptimized } = resume;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Controls */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">{t("resume.preview")}</h1>
          {atsOptimized && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-green-50 text-green-700 rounded-full text-xs font-medium">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              ATS
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode("visual")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                viewMode === "visual"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500"
              }`}
            >
              Visual
            </button>
            <button
              onClick={() => setViewMode("ats")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                viewMode === "ats"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500"
              }`}
            >
              ATS
            </button>
          </div>

          <Button size="sm">{t("resume.exportPdf")}</Button>
          <Button size="sm" variant="outline">{t("resume.exportDocx")}</Button>
        </div>
      </div>

      {/* Resume Document */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-white shadow-xl rounded-2xl overflow-hidden ${
          viewMode === "ats" ? "font-mono text-sm" : ""
        }`}
      >
        <div className={`p-8 md:p-12 ${viewMode === "ats" ? "max-w-none" : ""}`}>
          {/* Header */}
          <div className={`mb-8 ${viewMode === "visual" ? "text-center border-b pb-6" : ""}`}>
            <h2 className={`font-bold ${viewMode === "visual" ? "text-3xl" : "text-xl"}`}>
              {personalInfo.lastName} {personalInfo.firstName}
              {personalInfo.patronymic ? ` ${personalInfo.patronymic}` : ""}
            </h2>
            {personalInfo.desiredPosition && (
              <p className={`mt-1 ${viewMode === "visual" ? "text-blue-600 text-lg" : ""}`}>
                {personalInfo.desiredPosition}
              </p>
            )}
            <div className={`mt-3 flex flex-wrap gap-4 text-sm text-gray-600 ${viewMode === "visual" ? "justify-center" : ""}`}>
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.city && <span>{personalInfo.city}</span>}
            </div>
          </div>

          {/* About Me */}
          {aboutMe && (
            <section className="mb-6">
              <h3 className={`font-semibold mb-2 ${viewMode === "visual" ? "text-lg text-blue-600 border-b border-blue-100 pb-1" : "uppercase"}`}>
                {viewMode === "ats" ? "ABOUT / О СЕБЕ" : "Өзім туралы"}
              </h3>
              <p className="text-gray-700 leading-relaxed">{aboutMe}</p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section className="mb-6">
              <h3 className={`font-semibold mb-3 ${viewMode === "visual" ? "text-lg text-blue-600 border-b border-blue-100 pb-1" : "uppercase"}`}>
                {viewMode === "ats" ? "WORK EXPERIENCE / ОПЫТ РАБОТЫ" : "Жұмыс тәжірибесі"}
              </h3>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start flex-wrap gap-1">
                      <div>
                        <span className="font-medium">{exp.position}</span>
                        {exp.company && (
                          <span className="text-gray-600"> — {exp.company}</span>
                        )}
                      </div>
                      <span className="text-sm text-gray-500">
                        {exp.startDate} — {exp.current ? "қазір" : exp.endDate}
                      </span>
                    </div>
                    {exp.description && (
                      <div className="mt-1 text-gray-700 text-sm whitespace-pre-line">
                        {exp.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section className="mb-6">
              <h3 className={`font-semibold mb-3 ${viewMode === "visual" ? "text-lg text-blue-600 border-b border-blue-100 pb-1" : "uppercase"}`}>
                {viewMode === "ats" ? "EDUCATION / ОБРАЗОВАНИЕ" : "Білімі"}
              </h3>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start flex-wrap gap-1">
                      <div>
                        <span className="font-medium">{edu.institution}</span>
                        {edu.fieldOfStudy && (
                          <span className="text-gray-600"> — {edu.fieldOfStudy}</span>
                        )}
                      </div>
                      <span className="text-sm text-gray-500">
                        {edu.startYear} — {edu.current ? "қазір" : edu.endYear}
                      </span>
                    </div>
                    {edu.degree && (
                      <p className="text-sm text-gray-600">{edu.degree}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <section className="mb-6">
              <h3 className={`font-semibold mb-3 ${viewMode === "visual" ? "text-lg text-blue-600 border-b border-blue-100 pb-1" : "uppercase"}`}>
                {viewMode === "ats" ? "SKILLS / НАВЫКИ" : "Навыктар"}
              </h3>
              {viewMode === "visual" ? (
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p>{skills.join(", ")}</p>
              )}
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <section className="mb-6">
              <h3 className={`font-semibold mb-3 ${viewMode === "visual" ? "text-lg text-blue-600 border-b border-blue-100 pb-1" : "uppercase"}`}>
                {viewMode === "ats" ? "LANGUAGES / ЯЗЫКИ" : "Тілдер"}
              </h3>
              <div className={viewMode === "visual" ? "space-y-1" : ""}>
                {languages.map((lang, i) => (
                  <div key={i} className="text-sm">
                    <span className="font-medium">{lang.language}</span>
                    <span className="text-gray-500"> — {lang.level}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </motion.div>

      {/* Actions */}
      <div className="mt-6 flex gap-3 justify-center">
        <Link href="/resume/manual">
          <Button variant="outline">{t("common.edit")}</Button>
        </Link>
      </div>
    </div>
  );
}
