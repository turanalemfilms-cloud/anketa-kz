"use client";

import { useTranslations } from "next-intl";
import { useResumeStore } from "@/stores/resume-store";
import { useEffect } from "react";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import Button from "@/components/ui/button";
import type { LanguageEntry } from "@/types/resume";

const levelOptions = [
  "A1", "A2", "B1", "B2", "C1", "C2", "native",
] as const;

export default function LanguagesStep() {
  const t = useTranslations("form.languages");
  const { languages, addLanguage, removeLanguage, setLanguages } =
    useResumeStore();

  function handleAdd() {
    addLanguage({ language: "", level: "B1" });
  }

  function updateEntry(index: number, updates: Partial<LanguageEntry>) {
    const updated = languages.map((l, i) =>
      i === index ? { ...l, ...updates } : l
    );
    setLanguages(updated);
  }

  useEffect(() => {
    if (languages.length === 0) {
      addLanguage({ language: "Қазақ тілі", level: "native" });
      addLanguage({ language: "Русский", level: "C2" });
      addLanguage({ language: "English", level: "B1" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">{t("title")}</h2>
        <p className="text-gray-500">{t("description")}</p>
      </div>

      {languages.map((entry, index) => (
        <div
          key={index}
          className="flex items-end gap-3"
        >
          <div className="flex-1">
            <Input
              label={index === 0 ? t("language") : undefined}
              value={entry.language}
              onChange={(e) =>
                updateEntry(index, { language: e.target.value })
              }
            />
          </div>
          <div className="w-48">
            <Select
              label={index === 0 ? t("level") : undefined}
              options={levelOptions.map((l) => ({
                value: l,
                label: t(`levels.${l}`),
              }))}
              value={entry.level}
              onChange={(e) =>
                updateEntry(index, {
                  level: e.target.value as LanguageEntry["level"],
                })
              }
            />
          </div>
          <button
            onClick={() => removeLanguage(index)}
            className="pb-3 text-gray-400 hover:text-red-500 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}

      <Button variant="outline" onClick={handleAdd} className="w-full">
        + {t("addMore")}
      </Button>
    </div>
  );
}
