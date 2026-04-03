"use client";

import { useTranslations } from "next-intl";
import { useResumeStore } from "@/stores/resume-store";

export default function AboutMeStep() {
  const t = useTranslations("form.aboutMe");
  const { aboutMe, setAboutMe } = useResumeStore();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">{t("title")}</h2>
        <p className="text-gray-500">{t("description")}</p>
      </div>

      <div>
        <textarea
          value={aboutMe}
          onChange={(e) => setAboutMe(e.target.value)}
          placeholder={t("placeholder")}
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-base placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-y min-h-[200px]"
          maxLength={2000}
          autoFocus
        />
        <div className="text-right text-sm text-gray-400 mt-1">
          {aboutMe.length}/2000 {t("charCount")}
        </div>
      </div>
    </div>
  );
}
