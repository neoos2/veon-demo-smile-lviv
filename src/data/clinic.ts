// Clinic facts for the homepage. Source: veon/client.json (ids in comments) and the clinic's own pages listed there.
// Phone numbers are shown by CSS from data-v; links use the +380… format from company.contacts.phones.

export const phones = {
  free: { tel: "+380800211529", display: "0 800 211 529", label: "Безкоштовна лінія:" }, // company.contacts.phones[0]
  desk: { tel: "+380322927676", display: "(032) 292 76 76", label: "Реєстратура:" }, // company.contacts.phones[1]
} as const;
export type PhoneKey = keyof typeof phones;

export const address = "вул. Виговського, 20Б, Львів"; // company.geography
export const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вулиця Виговського, 20Б, Усмішка");

// C-017 (Ukrainian contact page)
export const hours = [
  { days: "Пн–Пт", time: "9:00–20:00" },
  { days: "Сб", time: "9:00–15:00" },
  { days: "Нд", time: "вихідний" },
] as const;

// socials (status: confirmed). TikTok — not_found, not shown.
export const socials = [
  { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/usmishka_lviv/" },
  { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/smile.lviv.ua" },
  { name: "YouTube", icon: "youtube", url: "https://www.youtube.com/@%D0%A3%D1%81%D0%BC%D1%96%D1%88%D0%BA%D0%B0-%D1%80%D0%BE%D0%B4%D0%B8%D0%BD%D0%BD%D0%B0%D1%81%D1%82%D0%BE%D0%BC%D0%B0%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D1%96%D1%8F" },
] as const;

export interface Doctor { id: string; name: string; role: string; photo: string; }
// C-003, order as on team.html
export const doctors: Doctor[] = [
  { id: "derejko-ya", name: "Дерейко Ярема Олегович", role: "головний лікар, стоматолог-хірург", photo: "p-derejko-ya" },
  { id: "derejko-n", name: "Дерейко Наталія Степанівна", role: "стоматолог-ортодонт", photo: "p-derejko-n" },
  { id: "studenna", name: "Студенна Жанна Володимирівна", role: "стоматолог-терапевт", photo: "p-studenna" },
  { id: "teklishyn", name: "Теклішин Надія Михайлівна", role: "стоматолог-терапевт", photo: "p-teklishyn" },
  { id: "luchkova", name: "Лучкова Ольга Олегівна", role: "стоматолог-терапевт", photo: "p-luchkova" },
  { id: "husynin", name: "Гусинін Артур В’ячеславович", role: "стоматолог-ортопед", photo: "p-husynin" },
  { id: "romaniv", name: "Романів Назар Михайлович", role: "стоматолог-ортопед", photo: "p-romaniv" },
  { id: "shmyhel", name: "Шмигель Надія Петрівна", role: "гігієніст", photo: "p-shmyhel" },
];
export const doc = (id: string): Doctor => {
  const d = doctors.find((x) => x.id === id);
  if (!d) throw new Error(`Unknown doctor ${id}`);
  return d;
};

export interface Stage {
  id: string;
  name: string;
  who: string;
  lead: string;
  services: string[];
  doctors: string[];
  cta: string;
}

// company.business_lines, C-007; stages per design/concept.md §5
export const stages: Stage[] = [
  {
    id: "stage-kids",
    name: "Перші зуби",
    who: "діти",
    lead: "Дитяча стоматологія без поспіху і страху. Якщо дитині потрібне складне лікування — за потреби проводимо його під загальною анестезією.",
    services: ["Дитяча стоматологія", "Безстресове лікування", "Лікування під наркозом за потреби", "Професійна гігієна"],
    doctors: [],
    cta: "Записати дитину",
  },
  {
    id: "stage-school",
    name: "Шкільні роки",
    who: "підлітки",
    lead: "Прикус простіше виправити, поки зуби ще ростуть. Ортодонт підбере металеві або керамічні брекети.",
    services: ["Ортодонтія: металеві та керамічні брекети", "Професійна гігієна"],
    doctors: ["derejko-n"],
    cta: "Записатися до ортодонта",
  },
  {
    id: "stage-expecting",
    name: "Очікування дитини",
    who: "майбутні мами",
    lead: "Зуби майбутньої мами — це турбота і про малюка. Огляд, профілактика та безпечне лікування під час вагітності.",
    services: ["Стоматологія для вагітних"],
    doctors: [],
    cta: "Записатися на огляд",
  },
  {
    id: "stage-adults",
    name: "Дорослі",
    who: "для себе",
    lead: "Лікування каналів під мікроскопом, комп’ютерна анестезія STA, відбілювання ZOOM — і лікар-отоларинголог в тому ж будинку.",
    services: [
      "Терапевтична стоматологія",
      "Ендодонтія: лікування каналів під мікроскопом",
      "Естетична стоматологія",
      "Відбілювання ZOOM",
      "Пародонтологія",
      "Професійна гігієна",
      "Безстресове лікування",
      "Лікування ЛОР-органів",
    ],
    doctors: ["studenna", "teklishyn", "luchkova", "shmyhel"],
    cta: "Записатися на прийом",
  },
  {
    id: "stage-senior",
    name: "Старший вік",
    who: "люди старшого віку",
    lead: "Імплантація, хірургія і протезування в одній клініці. Коронки й протези виготовляє наша власна зуботехнічна лабораторія.",
    services: ["Імплантологія", "Хірургічна стоматологія", "Протезування", "Зуботехнічна лабораторія"],
    doctors: ["derejko-ya", "husynin", "romaniv"],
    cta: "Записатися на консультацію",
  },
];

// products_services[0..3], C-008
export const prices = [
  { name: "Консультація лікаря-стоматолога", price: "від 500 грн" },
  { name: "Панорамний знімок (ОПТГ)", price: "500 грн" },
  { name: "Прицільний знімок", price: "200 грн" },
  { name: "КТ верхньої та нижньої щелепи", price: "1000 грн" },
  { name: "КТ однієї щелепи", price: "800 грн" },
  { name: "КТ лицевого черепа", price: "1700 грн" },
  { name: "КТ придаткових пазух носа", price: "850 грн" },
  { name: "3D-фото обличчя Pro-face", price: "500 грн" },
];

// C-018: list from the clinic's contact page (contact_.html), the source of the fact
export const insurers = [
  "АТ «СК «АХА Страхування»",
  "ПАТ «Страхова компанія «Українська страхова група»",
  "ПАТ «Страхове товариство «Іллічівське»",
  "ПАТ «Страхова компанія «ПРОВІДНА»",
  "ПрАТ «СК «АЛЬФА СТРАХУВАННЯ»",
  "ПАТ «Українська страхова компанія «КНЯЖА ВІЄННА ІНШУРАНС ГРУП»",
  "ПП «РБК-ЦЕНТР»: СК «АВАНГАРД», СК «АРСЕНАЛ СТРАХУВАННЯ», СК «ПРОВІТА», СК «ЕТАЛОН»",
  "ТОВ «ВАШ АСИСТАНС»",
  "ПАТ «Страхова група «ТАС»",
  "ТОВ «СОС СЕРВІС УКРАЇНА»",
  "ЗАТ «УАСК АСКА»",
  "ЗАТ «АСК «ІНГО Україна»",
];

// C-001, C-005
export const history = [
  { year: "1989", text: "Родина Дерейко відкриває стоматологічну клініку у Львові." },
  { year: "2002", text: "Центр очолює Дерейко Ярема Олегович — друге покоління родини." },
  { year: "2014", text: "МОЗ України присвоює клініці першу акредитаційну категорію." },
];
