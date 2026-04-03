"use client";

import { useTranslations, useLocale } from "next-intl";
import { useResumeStore } from "@/stores/resume-store";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import { getCityOptions } from "@/lib/data/cities";
import { validateIIN, extractFromIIN } from "@/lib/validators/iin";
import { useState } from "react";

export default function PersonalInfoStep() {
  const t = useTranslations("form.personalInfo");
  const locale = useLocale();
  const { personalInfo, setPersonalInfo } = useResumeStore();
  const [iinError, setIinError] = useState("");

  const cityOptions = getCityOptions(locale);

  function handleIINChange(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 12);
    setPersonalInfo({ iin: digits });
    setIinError("");

    if (digits.length === 12) {
      if (!validateIIN(digits)) {
        setIinError("ЖСН дұрыс емес");
        return;
      }
      const extracted = extractFromIIN(digits);
      if (extracted) {
        setPersonalInfo({
          birthDate: extracted.birthDate,
          gender: extracted.gender,
        });
      }
    }
  }

  function handlePhoneChange(value: string) {
    let digits = value.replace(/\D/g, "");
    if (digits.length > 11) digits = digits.slice(0, 11);

    let formatted = "";
    if (digits.length > 0) formatted += "+" + digits[0];
    if (digits.length > 1) formatted += " " + digits.substring(1, 4);
    if (digits.length > 4) formatted += " " + digits.substring(4, 7);
    if (digits.length > 7) formatted += " " + digits.substring(7, 9);
    if (digits.length > 9) formatted += " " + digits.substring(9, 11);

    setPersonalInfo({ phone: formatted });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">{t("title")}</h2>
        <p className="text-gray-500">{t("description")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label={t("lastName")}
          value={personalInfo.lastName}
          onChange={(e) => setPersonalInfo({ lastName: e.target.value })}
          autoFocus
        />
        <Input
          label={t("firstName")}
          value={personalInfo.firstName}
          onChange={(e) => setPersonalInfo({ firstName: e.target.value })}
        />
      </div>

      <Input
        label={t("patronymic")}
        value={personalInfo.patronymic || ""}
        onChange={(e) => setPersonalInfo({ patronymic: e.target.value })}
      />

      <Input
        label={t("phone")}
        placeholder={t("phonePlaceholder")}
        value={personalInfo.phone}
        onChange={(e) => handlePhoneChange(e.target.value)}
        type="tel"
      />

      <Input
        label={t("email")}
        type="email"
        value={personalInfo.email || ""}
        onChange={(e) => setPersonalInfo({ email: e.target.value })}
      />

      <Select
        label={t("city")}
        placeholder={t("cityPlaceholder")}
        options={cityOptions}
        value={personalInfo.city}
        onChange={(e) => setPersonalInfo({ city: e.target.value })}
      />

      <Input
        label={t("iin")}
        placeholder={t("iinPlaceholder")}
        value={personalInfo.iin || ""}
        onChange={(e) => handleIINChange(e.target.value)}
        error={iinError}
        maxLength={12}
      />

      <Input
        label={t("desiredPosition")}
        value={personalInfo.desiredPosition || ""}
        onChange={(e) => setPersonalInfo({ desiredPosition: e.target.value })}
      />

      <Input
        label={t("desiredSalary")}
        type="number"
        value={personalInfo.desiredSalary || ""}
        onChange={(e) =>
          setPersonalInfo({
            desiredSalary: e.target.value ? Number(e.target.value) : undefined,
          })
        }
      />
    </div>
  );
}
