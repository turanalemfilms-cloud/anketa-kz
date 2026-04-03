"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import LanguageSwitcher from "@/components/layout/language-switcher";
import { useResumeStore } from "@/stores/resume-store";
import { templates } from "@/lib/data/templates";

interface SidebarProps {
  activeSection: string | null;
  onSectionChange: (section: string | null) => void;
  accentColor: string;
  onColorChange: (color: string) => void;
  fontFamily: string;
  onFontChange: (font: string) => void;
  selectedTemplate: string;
  onTemplateChange: (id: string) => void;
}

const COLORS = [
  "#0f766e", // teal (default)
  "#1d4ed8", // blue
  "#7c3aed", // purple
  "#be185d", // pink
  "#dc2626", // red
  "#ea580c", // orange
  "#16a34a", // green
  "#0891b2", // cyan
  "#4f46e5", // indigo
  "#374151", // gray
  "#92400e", // amber dark
  "#000000", // black
];

const FONTS = [
  { value: "Inter", label: "Inter" },
  { value: "Georgia", label: "Georgia" },
  { value: "Arial", label: "Arial" },
  { value: "Times New Roman", label: "Times New Roman" },
  { value: "Courier New", label: "Courier New" },
];

const SECTIONS = [
  { id: "certifications", icon: "certificate", label: "Сертификаттар" },
  { id: "projects", icon: "folder", label: "Жобалар" },
  { id: "awards", icon: "trophy", label: "Марапаттар" },
  { id: "volunteering", icon: "heart", label: "Волонтерлік" },
  { id: "references", icon: "users", label: "Ұсыныс хаттар" },
  { id: "hobbies", icon: "star", label: "Хобби" },
];

export default function BuilderSidebar({
  activeSection,
  onSectionChange,
  accentColor,
  onColorChange,
  fontFamily,
  onFontChange,
  selectedTemplate,
  onTemplateChange,
}: SidebarProps) {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<string>("sections");
  const { enabledSections, toggleSection, reset } = useResumeStore();

  const tabs = [
    {
      id: "sections",
      label: "Қосымша секциялар",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
        </svg>
      ),
    },
    {
      id: "templates",
      label: "Шаблондар",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z" />
        </svg>
      ),
    },
    {
      id: "color",
      label: "Түс",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
        </svg>
      ),
    },
    {
      id: "fonts",
      label: "Шрифттар",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12H12m-8.25 5.25h16.5" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="w-56 bg-white border-r border-gray-200 flex flex-col shrink-0 overflow-y-auto">
      {/* Tab buttons */}
      <nav className="flex flex-col">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(activeTab === tab.id ? "" : tab.id)}
            className={`flex items-center gap-3 px-4 py-3 text-sm font-medium border-b border-gray-100 transition-colors ${
              activeTab === tab.id
                ? "text-teal-700 bg-teal-50"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}

        {/* Reset */}
        <button
          onClick={() => {
            onColorChange("#0f766e");
            onFontChange("Inter");
            reset();
          }}
          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 hover:bg-gray-50 border-b border-gray-100 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
          </svg>
          Қалпына келтіру
        </button>
      </nav>

      {/* Tab Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Sections panel */}
        {activeTab === "sections" && (
          <div className="space-y-2">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => toggleSection(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  enabledSections.includes(section.id)
                    ? "bg-teal-50 text-teal-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span className="text-base">
                  {enabledSections.includes(section.id) ? "✓" : "+"}
                </span>
                {section.label}
              </button>
            ))}
          </div>
        )}

        {/* Templates panel */}
        {activeTab === "templates" && (
          <div className="grid grid-cols-2 gap-2">
            {templates.map((tmpl) => (
              <button
                key={tmpl.id}
                onClick={() => onTemplateChange(tmpl.id)}
                className={`aspect-[3/4] rounded-lg border-2 overflow-hidden flex flex-col transition-all ${
                  selectedTemplate === tmpl.id
                    ? "border-teal-500 ring-2 ring-teal-200"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                {/* Mini preview */}
                <div className="flex-1 flex flex-col w-full">
                  {tmpl.layout === "single" || tmpl.layout === "compact" ? (
                    <>
                      <div className="h-5 w-full" style={{ backgroundColor: tmpl.headerBg === "#ffffff" ? "#f3f4f6" : tmpl.headerBg }} />
                      <div className="flex-1 p-1.5 space-y-1" style={{ backgroundColor: tmpl.bodyBg }}>
                        <div className="h-1 w-3/4 rounded-full bg-gray-300" />
                        <div className="h-0.5 w-full rounded-full bg-gray-200" />
                        <div className="h-0.5 w-2/3 rounded-full bg-gray-200" />
                        <div className="h-0.5 w-full rounded-full bg-gray-200" />
                      </div>
                    </>
                  ) : tmpl.layout === "sidebar-right" ? (
                    <>
                      <div className="h-4 w-full" style={{ backgroundColor: tmpl.headerBg }} />
                      <div className="flex flex-1">
                        <div className="flex-1 p-1 space-y-0.5" style={{ backgroundColor: tmpl.bodyBg }}>
                          <div className="h-0.5 w-full rounded-full bg-gray-200" />
                          <div className="h-0.5 w-3/4 rounded-full bg-gray-200" />
                          <div className="h-0.5 w-full rounded-full bg-gray-200" />
                        </div>
                        <div className="w-1/3 p-1 space-y-0.5" style={{ backgroundColor: tmpl.sidebarBg }}>
                          <div className="h-0.5 w-full rounded-full" style={{ backgroundColor: tmpl.sidebarText, opacity: 0.3 }} />
                          <div className="h-0.5 w-2/3 rounded-full" style={{ backgroundColor: tmpl.sidebarText, opacity: 0.3 }} />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="h-6 w-full flex items-center gap-1 px-1" style={{ backgroundColor: tmpl.headerBg }}>
                        {tmpl.showPhoto && <div className="w-3 h-3 rounded-full border border-white/30 shrink-0" />}
                        <div className="flex-1">
                          <div className="h-0.5 w-2/3 rounded-full" style={{ backgroundColor: tmpl.headerText, opacity: 0.5 }} />
                        </div>
                      </div>
                      <div className="flex flex-1">
                        <div className="w-1/3 p-1 space-y-0.5" style={{ backgroundColor: tmpl.sidebarBg }}>
                          <div className="h-0.5 w-full rounded-full" style={{ backgroundColor: tmpl.sidebarText, opacity: 0.3 }} />
                          <div className="h-0.5 w-2/3 rounded-full" style={{ backgroundColor: tmpl.sidebarText, opacity: 0.3 }} />
                        </div>
                        <div className="flex-1 p-1 space-y-0.5" style={{ backgroundColor: tmpl.bodyBg }}>
                          <div className="h-0.5 w-full rounded-full bg-gray-200" />
                          <div className="h-0.5 w-3/4 rounded-full bg-gray-200" />
                          <div className="h-0.5 w-full rounded-full bg-gray-200" />
                        </div>
                      </div>
                    </>
                  )}
                </div>
                {/* Name */}
                <div className="px-1.5 py-1 border-t border-gray-100 bg-white">
                  <p className="text-[10px] font-medium text-gray-700 truncate">{tmpl.name}</p>
                  <p className="text-[8px] text-gray-400 truncate">{tmpl.description}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Color panel */}
        {activeTab === "color" && (
          <div className="grid grid-cols-4 gap-2">
            {COLORS.map((color) => (
              <button
                key={color}
                onClick={() => onColorChange(color)}
                className={`w-10 h-10 rounded-lg transition-all ${
                  accentColor === color
                    ? "ring-2 ring-offset-2 ring-gray-400 scale-110"
                    : "hover:scale-105"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}

        {/* Fonts panel */}
        {activeTab === "fonts" && (
          <div className="space-y-1">
            {FONTS.map((font) => (
              <button
                key={font.value}
                onClick={() => onFontChange(font.value)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  fontFamily === font.value
                    ? "bg-teal-50 text-teal-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
                style={{ fontFamily: font.value }}
              >
                {font.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Zoom controls */}
      <div className="border-t border-gray-200 px-4 py-3 flex items-center justify-center gap-3">
        <LanguageSwitcher />
      </div>
    </aside>
  );
}
