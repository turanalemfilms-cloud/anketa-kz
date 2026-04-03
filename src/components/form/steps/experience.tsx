"use client";

import { useTranslations } from "next-intl";
import { useResumeStore } from "@/stores/resume-store";
import Input from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";
import Button from "@/components/ui/button";
import { v4 as uuid } from "uuid";
import type { Experience } from "@/types/resume";

export default function ExperienceStep() {
  const t = useTranslations("form.experience");
  const { experience, addExperience, removeExperience, setExperience } =
    useResumeStore();

  function handleAdd() {
    addExperience({
      id: uuid(),
      company: "",
      position: "",
      description: "",
      startDate: "",
      current: false,
    });
  }

  function updateEntry(id: string, updates: Partial<Experience>) {
    setExperience(
      experience.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">{t("title")}</h2>
        <p className="text-gray-500">{t("description")}</p>
      </div>

      {experience.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-4">{t("noExperience")}</p>
        </div>
      )}

      {experience.map((entry, index) => (
        <div
          key={entry.id}
          className="p-5 rounded-xl border border-gray-200 space-y-4 relative"
        >
          {experience.length > 0 && (
            <button
              onClick={() => removeExperience(entry.id)}
              className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label={t("company")}
              value={entry.company}
              onChange={(e) =>
                updateEntry(entry.id, { company: e.target.value })
              }
              autoFocus={index === experience.length - 1}
            />
            <Input
              label={t("position")}
              value={entry.position}
              onChange={(e) =>
                updateEntry(entry.id, { position: e.target.value })
              }
            />
          </div>

          <Textarea
            label={t("description_field")}
            placeholder={t("descriptionPlaceholder")}
            value={entry.description}
            onChange={(e) =>
              updateEntry(entry.id, { description: e.target.value })
            }
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label={t("startDate")}
              type="month"
              value={entry.startDate}
              onChange={(e) =>
                updateEntry(entry.id, { startDate: e.target.value })
              }
            />
            <Input
              label={t("endDate")}
              type="month"
              value={entry.endDate || ""}
              onChange={(e) =>
                updateEntry(entry.id, { endDate: e.target.value })
              }
              disabled={entry.current}
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={entry.current}
              onChange={(e) =>
                updateEntry(entry.id, {
                  current: e.target.checked,
                  endDate: e.target.checked ? undefined : entry.endDate,
                })
              }
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{t("current")}</span>
          </label>
        </div>
      ))}

      <Button variant="outline" onClick={handleAdd} className="w-full">
        + {t("addMore")}
      </Button>
    </div>
  );
}
