"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import ProgressBar from "@/components/ui/progress-bar";
import Button from "@/components/ui/button";

interface FormContainerProps {
  steps: React.ReactNode[];
  stepTitles: string[];
  onComplete: () => void;
}

export default function FormContainer({
  steps,
  stepTitles,
  onComplete,
}: FormContainerProps) {
  const t = useTranslations("common");
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const isFirst = currentStep === 0;
  const isLast = currentStep === steps.length - 1;

  const goNext = useCallback(() => {
    if (isLast) {
      onComplete();
      return;
    }
    setDirection(1);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  }, [isLast, onComplete, steps.length]);

  const goBack = useCallback(() => {
    setDirection(-1);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Enter" && !e.shiftKey) {
        const active = document.activeElement;
        if (active?.tagName === "TEXTAREA") return;
        e.preventDefault();
        goNext();
      }
      if (e.key === "Escape") {
        goBack();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goBack]);

  const variants = {
    enter: (d: number) => ({
      y: d > 0 ? 40 : -40,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (d: number) => ({
      y: d < 0 ? 40 : -40,
      opacity: 0,
    }),
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Progress */}
      <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-100 px-4 py-3">
        <div className="max-w-2xl mx-auto">
          <ProgressBar current={currentStep + 1} total={steps.length} />
          <p className="text-sm text-gray-500 mt-1">{stepTitles[currentStep]}</p>
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {steps[currentStep]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="sticky bottom-0 bg-white/80 backdrop-blur-lg border-t border-gray-100 px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={goBack}
            disabled={isFirst}
            className={isFirst ? "invisible" : ""}
          >
            {t("back")}
          </Button>

          <div className="text-xs text-gray-400 hidden md:block">
            {t("pressEnter")} ↵
          </div>

          <Button onClick={goNext}>
            {isLast ? t("submit") : t("next")}
          </Button>
        </div>
      </div>
    </div>
  );
}
