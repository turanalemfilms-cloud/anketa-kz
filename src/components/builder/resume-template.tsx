"use client";

import { useRef } from "react";
import { useResumeStore } from "@/stores/resume-store";
import { v4 as uuid } from "uuid";
import type { Education, Experience, Certification, Project, Award } from "@/types/resume";
import type { TemplateConfig } from "@/lib/data/templates";

interface Props {
  accentColor: string;
  fontFamily: string;
  template: TemplateConfig;
}

/* ── Editable inline field ── */
function E({
  value, onChange, placeholder, className = "", multi = false,
}: {
  value: string; onChange: (v: string) => void; placeholder: string; className?: string; multi?: boolean;
}) {
  const base = "bg-transparent border-none outline-none w-full placeholder:text-gray-400/60 focus:bg-black/5 rounded px-1 py-0.5 -mx-1 transition-colors leading-relaxed overflow-visible";
  if (multi)
    return <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className={`${base} resize-none ${className}`} />;
  return <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={`${base} ${className}`} style={{ height: "auto" }} />;
}

/* ── Add button ── */
function AddBtn({ onClick, color }: { onClick: () => void; color: string }) {
  return (
    <button onClick={onClick} className="w-5 h-5 rounded-full border flex items-center justify-center hover:opacity-80 transition-opacity" style={{ borderColor: color, color }}>
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
    </button>
  );
}

/* ── Remove button ── */
function RemBtn({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="absolute -right-1 -top-1 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all">
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
    </button>
  );
}

/* ── Section heading ── */
function SH({ title, style, color }: { title: string; style: string; color: string }) {
  if (style === "background")
    return <h3 className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded mb-2 text-white" style={{ backgroundColor: color }}>{title}</h3>;
  if (style === "uppercase")
    return <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-2 pb-1 border-b border-gray-300 text-gray-700">{title}</h3>;
  if (style === "minimal")
    return <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{title}</h3>;
  // default: underline
  return <h3 className="text-xs font-bold uppercase tracking-wider mb-2 pb-1 border-b-2" style={{ color, borderColor: color }}>{title}</h3>;
}

export default function ResumeTemplate({ accentColor, fontFamily, template: t }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const s = useResumeStore();

  const upEdu = (id: string, u: Partial<Education>) => s.setEducation(s.education.map((e) => (e.id === id ? { ...e, ...u } : e)));
  const upExp = (id: string, u: Partial<Experience>) => s.setExperience(s.experience.map((e) => (e.id === id ? { ...e, ...u } : e)));
  const upCert = (id: string, u: Partial<Certification>) => s.setCertifications(s.certifications.map((c) => (c.id === id ? { ...c, ...u } : c)));
  const upProj = (id: string, u: Partial<Project>) => s.setProjects(s.projects.map((p) => (p.id === id ? { ...p, ...u } : p)));
  const upAward = (id: string, u: Partial<Award>) => s.setAwards(s.awards.map((a) => (a.id === id ? { ...a, ...u } : a)));
  const upVol = (id: string, u: Partial<Experience>) => s.setVolunteering(s.volunteering.map((v) => (v.id === id ? { ...v, ...u } : v)));

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => s.setPersonalInfo({ photoUrl: ev.target?.result as string });
    r.readAsDataURL(f);
  }

  function skillKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") { e.preventDefault(); const v = (e.target as HTMLInputElement).value.trim(); if (v) { s.addSkill(v); (e.target as HTMLInputElement).value = ""; } }
  }

  /* ── Shared section blocks ── */
  const contactBlock = (
    <section>
      <SH title="Contact" style={t.headingStyle} color={accentColor} />
      <div className="space-y-2">
        {[
          { icon: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75", val: s.personalInfo.email || "", set: (v: string) => s.setPersonalInfo({ email: v }), ph: "Email" },
          { icon: "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z", val: s.personalInfo.phone, set: (v: string) => s.setPersonalInfo({ phone: v }), ph: "Phone" },
          { icon: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z", val: s.personalInfo.city, set: (v: string) => s.setPersonalInfo({ city: v }), ph: "City" },
        ].map((c, i) => (
          <div key={i} className="flex items-center gap-2">
            <svg className="w-3.5 h-3.5 opacity-50 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d={c.icon} /></svg>
            <E value={c.val} onChange={c.set} placeholder={c.ph} className="text-xs" />
          </div>
        ))}
      </div>
    </section>
  );

  const skillsBlock = (
    <section>
      <SH title="Skills" style={t.headingStyle} color={accentColor} />
      {t.skillStyle === "tags" ? (
        <div className="flex flex-wrap gap-1">
          {s.skills.map((sk) => (
            <span key={sk} className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded group" style={{ backgroundColor: accentColor + "20", color: accentColor }}>
              {sk}
              <button onClick={() => s.removeSkill(sk)} className="opacity-0 group-hover:opacity-100 hover:text-red-500">×</button>
            </span>
          ))}
        </div>
      ) : (
        <div className="space-y-1">
          {s.skills.map((sk) => (
            <div key={sk} className="flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }} />
              <span className="text-xs flex-1">{sk}</span>
              <button onClick={() => s.removeSkill(sk)} className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 text-xs">×</button>
            </div>
          ))}
        </div>
      )}
      <input type="text" placeholder="+ Skill" onKeyDown={skillKeyDown} className="text-xs mt-1 bg-transparent border-none outline-none w-full placeholder:text-gray-300 focus:text-gray-600" />
    </section>
  );

  const educationBlock = (
    <section>
      <div className="flex items-center justify-between">
        <SH title="Education" style={t.headingStyle} color={accentColor} />
        <AddBtn onClick={() => s.addEducation({ id: uuid(), institution: "", degree: "", fieldOfStudy: "", startYear: 2020, endYear: 2024, current: false })} color={accentColor} />
      </div>
      {s.education.map((edu) => (
        <div key={edu.id} className="mb-2.5 group relative">
          <RemBtn onClick={() => s.removeEducation(edu.id)} />
          <E value={edu.institution} onChange={(v) => upEdu(edu.id, { institution: v })} placeholder="Institution" className="text-xs font-medium" />
          <E value={edu.degree} onChange={(v) => upEdu(edu.id, { degree: v })} placeholder="Degree" className="text-[11px] opacity-70 italic" />
          <p className="text-[10px] opacity-50">{edu.startYear || "____"} - {edu.current ? "present" : edu.endYear || "____"}</p>
        </div>
      ))}
    </section>
  );

  const languagesBlock = (
    <section>
      <div className="flex items-center justify-between">
        <SH title="Languages" style={t.headingStyle} color={accentColor} />
        <AddBtn onClick={() => s.addLanguage({ language: "", level: "B1" })} color={accentColor} />
      </div>
      {s.languages.map((l, i) => (
        <div key={i} className="flex items-center gap-2 mb-1 group">
          <E value={l.language} onChange={(v) => s.setLanguages(s.languages.map((x, j) => j === i ? { ...x, language: v } : x))} placeholder="Language" className="text-xs flex-1" />
          <span className="text-[10px] opacity-50">{l.level}</span>
          <button onClick={() => s.removeLanguage(i)} className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 text-xs">×</button>
        </div>
      ))}
    </section>
  );

  const profileBlock = (
    <section>
      <SH title="Profile" style={t.headingStyle} color={accentColor} />
      <E value={s.aboutMe} onChange={s.setAboutMe} placeholder="Professional summary..." className="text-xs leading-relaxed" multi />
    </section>
  );

  const experienceBlock = (
    <section>
      <div className="flex items-center justify-between">
        <SH title="Experience" style={t.headingStyle} color={accentColor} />
        <AddBtn onClick={() => s.addExperience({ id: uuid(), company: "", position: "", description: "", startDate: "", current: false })} color={accentColor} />
      </div>
      {s.experience.map((exp) => (
        <div key={exp.id} className="mb-3 group relative">
          <RemBtn onClick={() => s.removeExperience(exp.id)} />
          <div className="flex justify-between items-baseline">
            <E value={exp.position} onChange={(v) => upExp(exp.id, { position: v })} placeholder="Position" className="text-xs font-semibold" />
            <span className="text-[10px] opacity-40 shrink-0 ml-1">{exp.startDate || "start"} — {exp.current ? "present" : exp.endDate || "end"}</span>
          </div>
          <E value={exp.company} onChange={(v) => upExp(exp.id, { company: v })} placeholder="Company" className="text-xs opacity-60" />
          <E value={exp.description} onChange={(v) => upExp(exp.id, { description: v })} placeholder="Responsibilities & achievements..." className="text-xs opacity-70 mt-0.5" multi />
        </div>
      ))}
      {s.experience.length === 0 && <button onClick={() => s.addExperience({ id: uuid(), company: "", position: "", description: "", startDate: "", current: false })} className="text-xs opacity-40">+ Add experience</button>}
    </section>
  );

  /* extra sections */
  const extraSections = (
    <>
      {s.enabledSections.includes("certifications") && (
        <section>
          <div className="flex items-center justify-between"><SH title="Certifications" style={t.headingStyle} color={accentColor} /><AddBtn onClick={() => s.addCertification({ id: uuid(), title: "", issuer: "", date: "", url: "" })} color={accentColor} /></div>
          {s.certifications.map((c) => (<div key={c.id} className="mb-2 group relative"><RemBtn onClick={() => s.removeCertification(c.id)} /><E value={c.title} onChange={(v) => upCert(c.id, { title: v })} placeholder="Certificate" className="text-xs font-medium" /><E value={c.issuer} onChange={(v) => upCert(c.id, { issuer: v })} placeholder="Issuer" className="text-[11px] opacity-60" /></div>))}
        </section>
      )}
      {s.enabledSections.includes("projects") && (
        <section>
          <div className="flex items-center justify-between"><SH title="Projects" style={t.headingStyle} color={accentColor} /><AddBtn onClick={() => s.addProject({ id: uuid(), title: "", url: "", date: "", description: "" })} color={accentColor} /></div>
          {s.projects.map((p) => (<div key={p.id} className="mb-2 group relative"><RemBtn onClick={() => s.removeProject(p.id)} /><E value={p.title} onChange={(v) => upProj(p.id, { title: v })} placeholder="Project" className="text-xs font-medium" /><E value={p.description} onChange={(v) => upProj(p.id, { description: v })} placeholder="Description" className="text-[11px] opacity-60" multi /></div>))}
        </section>
      )}
      {s.enabledSections.includes("awards") && (
        <section>
          <div className="flex items-center justify-between"><SH title="Awards" style={t.headingStyle} color={accentColor} /><AddBtn onClick={() => s.addAward({ id: uuid(), title: "", issuer: "", date: "" })} color={accentColor} /></div>
          {s.awards.map((a) => (<div key={a.id} className="mb-2 group relative"><RemBtn onClick={() => s.removeAward(a.id)} /><E value={a.title} onChange={(v) => upAward(a.id, { title: v })} placeholder="Award" className="text-xs font-medium" /><E value={a.issuer} onChange={(v) => upAward(a.id, { issuer: v })} placeholder="Issuer" className="text-[11px] opacity-60" /></div>))}
        </section>
      )}
      {s.enabledSections.includes("volunteering") && (
        <section>
          <div className="flex items-center justify-between"><SH title="Volunteering" style={t.headingStyle} color={accentColor} /><AddBtn onClick={() => s.addVolunteering({ id: uuid(), company: "", position: "", description: "", startDate: "", current: false })} color={accentColor} /></div>
          {s.volunteering.map((v) => (<div key={v.id} className="mb-2 group relative"><RemBtn onClick={() => s.removeVolunteering(v.id)} /><E value={v.position} onChange={(val) => upVol(v.id, { position: val })} placeholder="Role" className="text-xs font-medium" /><E value={v.company} onChange={(val) => upVol(v.id, { company: val })} placeholder="Organization" className="text-[11px] opacity-60" /></div>))}
        </section>
      )}
      {s.enabledSections.includes("hobbies") && (
        <section>
          <SH title="Hobbies" style={t.headingStyle} color={accentColor} />
          <E value={s.hobbies.join(", ")} onChange={(v) => s.setHobbies(v.split(",").map((x) => x.trim()).filter(Boolean))} placeholder="Reading, Sports..." className="text-xs" />
        </section>
      )}
      {s.enabledSections.includes("references") && (
        <section>
          <SH title="References" style={t.headingStyle} color={accentColor} />
          <E value={s.references.join("\n")} onChange={(v) => s.setReferences(v.split("\n").filter(Boolean))} placeholder="Name — Position — Contact" className="text-xs" multi />
        </section>
      )}
    </>
  );

  const photoEl = (
    <>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
      <button onClick={() => fileRef.current?.click()} className="w-28 h-28 rounded-full border-2 border-white/30 flex items-center justify-center overflow-hidden cursor-pointer" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
        {s.personalInfo.photoUrl
          ? <img src={s.personalInfo.photoUrl} alt="" className="w-full h-full object-cover" />
          : <svg className="w-7 h-7 opacity-40" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" /></svg>}
      </button>
    </>
  );

  const nameBlock = (textColor: string) => (
    <div className="flex-1 flex flex-col justify-center" style={{ color: textColor }}>
      <E value={s.personalInfo.firstName} onChange={(v) => s.setPersonalInfo({ firstName: v })} placeholder="First Name" className={`text-2xl font-light !py-1 placeholder:opacity-40`} />
      <E value={s.personalInfo.lastName} onChange={(v) => s.setPersonalInfo({ lastName: v })} placeholder="Last Name" className={`text-2xl font-bold !py-1 placeholder:opacity-40`} />
      <E value={s.personalInfo.desiredPosition || ""} onChange={(v) => s.setPersonalInfo({ desiredPosition: v })} placeholder="JOB TITLE" className="text-xs uppercase tracking-widest mt-1 opacity-70 placeholder:opacity-30" />
    </div>
  );

  /* ═══════════ LAYOUT RENDERS ═══════════ */

  // ── SINGLE COLUMN ──
  if (t.layout === "single" || t.layout === "compact") {
    const compact = t.layout === "compact";
    return (
      <div className="w-[794px] min-h-[1123px] bg-white shadow-2xl" style={{ fontFamily, borderRadius: t.borderRadius }}>
        <div className={`px-10 ${compact ? "pt-6 pb-4" : "pt-10 pb-6"} border-b border-gray-200`} style={{ backgroundColor: t.headerBg, color: t.headerText }}>
          <E value={s.personalInfo.firstName + (s.personalInfo.lastName ? " " + s.personalInfo.lastName : "")} onChange={(v) => { const parts = v.split(" "); s.setPersonalInfo({ firstName: parts[0] || "", lastName: parts.slice(1).join(" ") }); }} placeholder="Full Name" className={`${compact ? "text-xl" : "text-3xl"} font-bold !py-1 placeholder:opacity-30`} />
          <E value={s.personalInfo.desiredPosition || ""} onChange={(v) => s.setPersonalInfo({ desiredPosition: v })} placeholder="Job Title" className={`${compact ? "text-xs" : "text-sm"} opacity-60 uppercase tracking-wider placeholder:opacity-30`} />
          <div className={`flex flex-wrap gap-3 ${compact ? "mt-1 text-[10px]" : "mt-2 text-xs"} opacity-50`}>
            {s.personalInfo.email && <span>{s.personalInfo.email}</span>}
            {s.personalInfo.phone && <span>| {s.personalInfo.phone}</span>}
            {s.personalInfo.city && <span>| {s.personalInfo.city}</span>}
          </div>
        </div>
        <div className={`${compact ? "px-8 py-4 space-y-3" : "px-10 py-6 space-y-5"}`} style={{ color: t.bodyText }}>
          {profileBlock}
          {experienceBlock}
          {educationBlock}
          <div className={compact ? "grid grid-cols-2 gap-4" : ""}>
            {skillsBlock}
            {languagesBlock}
          </div>
          {extraSections}
        </div>
      </div>
    );
  }

  // ── SIDEBAR RIGHT ──
  if (t.layout === "sidebar-right") {
    return (
      <div className="w-[794px] min-h-[1123px] shadow-2xl flex flex-col" style={{ fontFamily, borderRadius: t.borderRadius }}>
        {/* Header */}
        <div className="px-8 py-6 flex items-center gap-5" style={{ backgroundColor: t.headerBg, color: t.headerText }}>
          {t.showPhoto && photoEl}
          {nameBlock(t.headerText)}
        </div>
        {/* Body */}
        <div className="flex flex-1">
          {/* Main */}
          <div className="flex-1 px-8 py-6 space-y-5" style={{ backgroundColor: t.bodyBg, color: t.bodyText }}>
            {profileBlock}
            {experienceBlock}
            {educationBlock}
            {extraSections}
          </div>
          {/* Right sidebar */}
          <div className="w-[240px] px-5 py-6 space-y-5 shrink-0" style={{ backgroundColor: t.sidebarBg, color: t.sidebarText }}>
            {contactBlock}
            {skillsBlock}
            {languagesBlock}
          </div>
        </div>
      </div>
    );
  }

  // ── DEFAULT: SIDEBAR LEFT ──
  return (
    <div className="w-[794px] min-h-[1123px] shadow-2xl overflow-hidden flex flex-col" style={{ fontFamily, borderRadius: t.borderRadius }}>
      {/* Header */}
      <div className="px-8 py-6 flex items-center gap-5" style={{ backgroundColor: t.headerBg, color: t.headerText }}>
        {t.showPhoto && photoEl}
        {nameBlock(t.headerText)}
      </div>
      {/* Body */}
      <div className="flex flex-1">
        {/* Left sidebar */}
        <div className="w-[260px] px-6 py-6 space-y-5 shrink-0" style={{ backgroundColor: t.sidebarBg, color: t.sidebarText }}>
          {contactBlock}
          {skillsBlock}
          {educationBlock}
          {languagesBlock}
        </div>
        {/* Main */}
        <div className="flex-1 px-8 py-6 space-y-5" style={{ backgroundColor: t.bodyBg, color: t.bodyText }}>
          {profileBlock}
          {experienceBlock}
          {extraSections}
        </div>
      </div>
    </div>
  );
}
