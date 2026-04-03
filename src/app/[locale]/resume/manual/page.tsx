"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import FormContainer from "@/components/form/form-container";
import PersonalInfoStep from "@/components/form/steps/personal-info";
import EducationStep from "@/components/form/steps/education";
import ExperienceStep from "@/components/form/steps/experience";
import SkillsStep from "@/components/form/steps/skills";
import LanguagesStep from "@/components/form/steps/languages";
import AboutMeStep from "@/components/form/steps/about-me";
import AtsToggleStep from "@/components/form/steps/ats-toggle";
import { useResumeStore } from "@/stores/resume-store";

export default function ManualResumePage() {
  const t = useTranslations("form");
  const router = useRouter();
  const getResumeData = useResumeStore((s) => s.getResumeData);

  const steps = [
    <PersonalInfoStep key="personal" />,
    <EducationStep key="education" />,
    <ExperienceStep key="experience" />,
    <SkillsStep key="skills" />,
    <LanguagesStep key="languages" />,
    <AboutMeStep key="about" />,
    <AtsToggleStep key="ats" />,
  ];

  const stepTitles = [
    t("personalInfo.title"),
    t("education.title"),
    t("experience.title"),
    t("skills.title"),
    t("languages.title"),
    t("aboutMe.title"),
    t("atsToggle.title"),
  ];

  function handleComplete() {
    const data = getResumeData();
    // Store in sessionStorage for preview page
    sessionStorage.setItem("resumeData", JSON.stringify(data));
    sessionStorage.setItem("creationMethod", "MANUAL");
    router.push("/resume/preview");
  }

  return (
    <FormContainer
      steps={steps}
      stepTitles={stepTitles}
      onComplete={handleComplete}
    />
  );
}
