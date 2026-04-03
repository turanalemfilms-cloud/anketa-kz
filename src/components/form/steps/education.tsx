"use client";

import { useTranslations } from "next-intl";
import { useResumeStore } from "@/stores/resume-store";
import { useEffect } from "react";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import Button from "@/components/ui/button";
import { v4 as uuid } from "uuid";
import type { Education } from "@/types/resume";

export default function EducationStep() {
  const t = useTranslations("form.education");
  const { education, addEducation, removeEducation, setEducation } =
    useResumeStore();

  const degreeOptions = [
    { value: "bachelor", label: t("degrees.bachelor") },
    { value: "master", label: t("degrees.master") },
    { value: "phd", label: t("degrees.phd") },
    { value: "college", label: t("degrees.college") },
    { value: "school", label: t("degrees.school") },
    { value: "course", label: t("degrees.course") },
  ];

  function handleAdd() {
    addEducation({
      id: uuid(),
      institution: "",
      degree: "",
      fieldOfStudy: "",
      startYear: new Date().getFullYear() - 4,
      endYear: new Date().getFullYear(),
      current: false,
    });
  }

  function updateEntry(id: string, updates: Partial<Education>) {
    setEducation(
      education.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );
  }

  useEffect(() => {
    if (education.length === 0) {
      handleAdd();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">{t("title")}</h2>
        <p className="text-gray-500">{t("description")}</p>
      </div>

      {education.map((entry, index) => (
        <div
          key={entry.id}
          className="p-5 rounded-xl border border-gray-200 space-y-4 relative"
        >
          {education.length > 1 && (
            <button
              onClick={() => removeEducation(entry.id)}
              className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          <Input
            label={t("institution")}
            value={entry.institution}
            onChange={(e) =>
              updateEntry(entry.id, { institution: e.target.value })
            }
            autoFocus={index === education.length - 1}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label={t("degree")}
              options={degreeOptions}
              value={entry.degree}
              onChange={(e) =>
                updateEntry(entry.id, { degree: e.target.value })
              }
              placeholder="-"
            />
            <Input
              label={t("fieldOfStudy")}
              value={entry.fieldOfStudy}
              onChange={(e) =>
                updateEntry(entry.id, { fieldOfStudy: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label={t("startYear")}
              type="number"
              value={entry.startYear}
              onChange={(e) =>
                updateEntry(entry.id, { startYear: Number(e.target.value) })
              }
            />
            <Input
              label={t("endYear")}
              type="number"
              value={entry.endYear || ""}
              onChange={(e) =>
                updateEntry(entry.id, {
                  endYear: e.target.value ? Number(e.target.value) : undefined,
                })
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
                  endYear: e.target.checked ? undefined : entry.endYear,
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
