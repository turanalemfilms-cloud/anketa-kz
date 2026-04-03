export const skillCategories = {
  it: [
    "JavaScript", "TypeScript", "Python", "Java", "C#", "PHP", "Go", "SQL",
    "React", "Next.js", "Vue.js", "Angular", "Node.js", "Django", "Laravel",
    "PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "Kubernetes", "AWS",
    "Git", "CI/CD", "REST API", "GraphQL", "Linux", "HTML/CSS", "Figma",
  ],
  finance: [
    "1С:Бухгалтерия", "1С:Зарплата", "Excel", "SAP", "МСФО/IFRS", "НСБУ",
    "Налоговый учет", "Аудит", "Финансовый анализ", "Бюджетирование",
    "Управленческий учет", "Казначейство", "Банковское дело",
  ],
  management: [
    "Управление проектами", "Scrum", "Agile", "Kanban", "MS Project",
    "Jira", "Стратегическое планирование", "Бизнес-анализ", "KPI",
    "Управление командой", "Делегирование", "Тайм-менеджмент",
  ],
  sales: [
    "CRM", "Salesforce", "Битрикс24", "B2B продажи", "B2C продажи",
    "Переговоры", "Холодные звонки", "Работа с возражениями",
    "Клиентский сервис", "Account Management", "Маркетинг",
    "SMM", "Контекстная реклама", "SEO", "Email маркетинг",
  ],
  languages: [
    "Қазақ тілі", "Русский язык", "English", "Türkçe", "Deutsch",
    "中文", "العربية", "Français",
  ],
  soft: [
    "Коммуникация", "Командная работа", "Критическое мышление",
    "Решение проблем", "Адаптивность", "Лидерство", "Креативность",
    "Аналитическое мышление", "Обучаемость", "Стрессоустойчивость",
  ],
  other: [
    "MS Office", "Google Workspace", "Водительское удостоверение категории B",
    "Делопроизводство", "Кадровое делопроизводство", "Логистика",
    "Закупки", "Тендеры", "ГИП", "AutoCAD", "SketchUp", "Photoshop",
  ],
};

export const allSkills = Object.values(skillCategories).flat();

export function searchSkills(query: string): string[] {
  const lower = query.toLowerCase();
  return allSkills.filter((skill) => skill.toLowerCase().includes(lower));
}
