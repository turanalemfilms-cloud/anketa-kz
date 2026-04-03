"use client";

import { useState, useRef, useCallback } from "react";
import { useTranslations } from "next-intl";
import BuilderSidebar from "@/components/builder/sidebar";
import ResumeTemplate from "@/components/builder/resume-template";
import BuilderHeader from "@/components/builder/header";
import AiBriefModal from "@/components/builder/ai-brief-modal";
import { templates } from "@/lib/data/templates";

export default function BuilderPage() {
  const t = useTranslations();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [showAiBrief, setShowAiBrief] = useState(false);
  const [zoom, setZoom] = useState(100);
  const resumeRef = useRef<HTMLDivElement>(null);

  const tmpl = templates.find((t) => t.id === selectedTemplate) || templates[1];

  // Override accent color / font from template, allow manual override
  const [colorOverride, setColorOverride] = useState<string | null>(null);
  const [fontOverride, setFontOverride] = useState<string | null>(null);

  const accentColor = colorOverride || tmpl.sidebarBg;
  const fontFamily = fontOverride || tmpl.fontBody;

  function handleTemplateChange(id: string) {
    setSelectedTemplate(id);
    setColorOverride(null);
    setFontOverride(null);
  }

  const handleDownload = useCallback(async () => {
    const el = resumeRef.current;
    if (!el) return;

    const html2canvas = (await import("html2canvas-pro")).default;
    const { jsPDF } = await import("jspdf");

    const canvas = await html2canvas(el, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfW = pdf.internal.pageSize.getWidth();
    const pdfH = (canvas.height * pdfW) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfW, pdfH);
    pdf.save("resume.pdf");
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-100 overflow-hidden">
      <BuilderHeader
        onAiBrief={() => setShowAiBrief(true)}
        onDownload={handleDownload}
        zoom={zoom}
        onZoomChange={setZoom}
      />

      <div className="flex flex-1 overflow-hidden">
        <BuilderSidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          accentColor={accentColor}
          onColorChange={setColorOverride}
          fontFamily={fontFamily}
          onFontChange={setFontOverride}
          selectedTemplate={selectedTemplate}
          onTemplateChange={handleTemplateChange}
        />

        <div className="flex-1 overflow-auto flex justify-center py-6 px-4">
          <div
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: "top center",
            }}
          >
            <div ref={resumeRef}>
              <ResumeTemplate
                accentColor={accentColor}
                fontFamily={fontFamily}
                template={tmpl}
              />
            </div>
          </div>
        </div>
      </div>

      {showAiBrief && (
        <AiBriefModal onClose={() => setShowAiBrief(false)} />
      )}
    </div>
  );
}
