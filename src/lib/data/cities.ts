export const kazakhstanCities = [
  { value: "almaty", label: { kk: "Алматы", ru: "Алматы", en: "Almaty" } },
  { value: "astana", label: { kk: "Астана", ru: "Астана", en: "Astana" } },
  { value: "shymkent", label: { kk: "Шымкент", ru: "Шымкент", en: "Shymkent" } },
  { value: "karaganda", label: { kk: "Қарағанды", ru: "Караганда", en: "Karaganda" } },
  { value: "aktobe", label: { kk: "Ақтөбе", ru: "Актобе", en: "Aktobe" } },
  { value: "taraz", label: { kk: "Тараз", ru: "Тараз", en: "Taraz" } },
  { value: "pavlodar", label: { kk: "Павлодар", ru: "Павлодар", en: "Pavlodar" } },
  { value: "oskemen", label: { kk: "Өскемен", ru: "Усть-Каменогорск", en: "Oskemen" } },
  { value: "semey", label: { kk: "Семей", ru: "Семей", en: "Semey" } },
  { value: "atyrau", label: { kk: "Атырау", ru: "Атырау", en: "Atyrau" } },
  { value: "kostanay", label: { kk: "Қостанай", ru: "Костанай", en: "Kostanay" } },
  { value: "kyzylorda", label: { kk: "Қызылорда", ru: "Кызылорда", en: "Kyzylorda" } },
  { value: "oral", label: { kk: "Орал", ru: "Уральск", en: "Oral" } },
  { value: "petropavl", label: { kk: "Петропавл", ru: "Петропавловск", en: "Petropavl" } },
  { value: "aktau", label: { kk: "Ақтау", ru: "Актау", en: "Aktau" } },
  { value: "taldykorgan", label: { kk: "Талдықорған", ru: "Талдыкорган", en: "Taldykorgan" } },
  { value: "kokshetau", label: { kk: "Көкшетау", ru: "Кокшетау", en: "Kokshetau" } },
  { value: "turkistan", label: { kk: "Түркістан", ru: "Туркестан", en: "Turkistan" } },
  { value: "zhezkazgan", label: { kk: "Жезқазған", ru: "Жезказган", en: "Zhezkazgan" } },
  { value: "temirtau", label: { kk: "Теміртау", ru: "Темиртау", en: "Temirtau" } },
  { value: "ekibastuz", label: { kk: "Екібастұз", ru: "Экибастуз", en: "Ekibastuz" } },
  { value: "rudny", label: { kk: "Рудный", ru: "Рудный", en: "Rudny" } },
  { value: "zhanaozen", label: { kk: "Жаңаөзен", ru: "Жанаозен", en: "Zhanaozen" } },
  { value: "kentau", label: { kk: "Кентау", ru: "Кентау", en: "Kentau" } },
  { value: "balkhash", label: { kk: "Балқаш", ru: "Балхаш", en: "Balkhash" } },
  { value: "satpaev", label: { kk: "Сәтбаев", ru: "Сатпаев", en: "Satpaev" } },
  { value: "ridder", label: { kk: "Риддер", ru: "Риддер", en: "Ridder" } },
];

export function getCityOptions(locale: string) {
  return kazakhstanCities.map((city) => ({
    value: city.value,
    label: city.label[locale as keyof typeof city.label] || city.label.ru,
  }));
}
