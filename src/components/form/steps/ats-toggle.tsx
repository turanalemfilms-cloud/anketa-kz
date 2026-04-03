"use client";

import { useTranslations } from "next-intl";
import { useResumeStore } from "@/stores/resume-store";
import Toggle from "@/components/ui/toggle";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AtsToggleStep() {
  const t = useTranslations("form.atsToggle");
  const { atsOptimized, setAtsOptimized } = useResumeStore();
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">{t("title")}</h2>
        <p className="text-gray-500">{t("description")}</p>
      </div>

      <div className="p-6 rounded-2xl border-2 border-gray-100 bg-gray-50/50 space-y-4">
        <Toggle
          checked={atsOptimized}
          onChange={setAtsOptimized}
          label={t("enable")}
          description={
            atsOptimized
              ? "✓ " + t("title")
              : undefined
          }
        />

        <AnimatePresence>
          {atsOptimized && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl mt-2">
                <svg className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-sm text-blue-700">
                  <p className="font-medium">AI ATS адаптация қосулы</p>
                  <ul className="mt-2 space-y-1 text-blue-600">
                    <li>- Keyword оптимизация</li>
                    <li>- ATS-friendly формат</li>
                    <li>- Стандартты секция тақырыптары</li>
                    <li>- Кілт сөздерді талдау</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        onClick={() => setShowInfo(!showInfo)}
        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
      >
        {t("whatIsAts")}
      </button>

      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-gray-50 rounded-xl text-sm text-gray-600 leading-relaxed">
              {t("atsExplanation")}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
