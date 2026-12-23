export const TEL = { label: "+38 (067) 67 77 772", href: "tel:+380676777772" };
export const NOTE = "Розділ у розробці";
export interface House { id: string; name: string; short: string; addr: string; price: number; status: string; w: number; h: number; render: boolean }
export const houses: House[] = [
  { id: "s10", name: "GLOBUS S-10", short: "S-10", addr: "Сокільники, вул. Генерала Тарнавського, 4", price: 1100, status: "Старт продажу", w: 640, h: 480, render: true },
  { id: "ecl", name: "GLOBUS Ecliptica", short: "Ecliptica", addr: "Сокільники-Львів, вул. Львівська бічна, 1", price: 1250, status: "Будується", w: 640, h: 480, render: true },
  { id: "8020", name: "GLOBUS 8020", short: "8020", addr: "вул. Жасминова", price: 1660, status: "Старт бронювання", w: 640, h: 608, render: true },
  { id: "bal", name: "GLOBUS Balance", short: "Balance", addr: "вул. Садова, 2А", price: 1800, status: "Будується", w: 640, h: 640, render: true },
  { id: "el2", name: "GLOBUS Elite 2", short: "Elite 2", addr: "вул. Юрія Руфа, 45", price: 2900, status: "Введено в експлуатацію", w: 640, h: 992, render: true },
  { id: "el", name: "GLOBUS Elite", short: "Elite", addr: "вул. Юрія Руфа, 45", price: 2900, status: "Готові квартири", w: 640, h: 992, render: false },
  { id: "prem", name: "GLOBUS Premium", short: "Premium", addr: "вул. Героїв Маріуполя, 17", price: 2900, status: "Готові квартири", w: 640, h: 992, render: true },
  { id: "cp", name: "GLOBUS Central Park", short: "Central Park", addr: "вул. Мечникова, 16з, 16ж", price: 2900, status: "Готові квартири", w: 516, h: 800, render: true },
];
export const groups = [
  { t: "Щойно стартували", rows: [
    { img: "s10", n: "GLOBUS S-10", a: "Сокільники, вул. Генерала Тарнавського, 4", d: "Старт продажу", p: "від 1100 $/м²" },
    { img: "8020", n: "GLOBUS 8020", a: "вул. Жасминова", d: "Старт бронювання", p: "від 1660 $/м²" },
  ] },
  { t: "Будуються", rows: [
    { img: "ecl", n: "GLOBUS Ecliptica", a: "Сокільники-Львів, вул. Львівська бічна, 1", d: "7–8 поверхів, 166 квартир, паркінг на 91 місце", p: "від 1250 $/м²" },
    { img: "bal", n: "GLOBUS Balance", a: "вул. Садова, 2А", d: "148 квартир, підземний паркінг на 99 місць", p: "від 1800 $/м²" },
    { img: "wc", n: "Washington City", a: "вул. Джорджа Вашингтона, 1", d: "У продажу комерційні приміщення", p: "від 2300 $/м²" },
  ] },
  { t: "Готові", rows: [
    { img: "mer", n: "GLOBUS Meridian", a: "вул. Малинова, 10", d: "Останній пентхаус", p: "2316 $/м²" },
    { img: "el2", n: "GLOBUS Elite 2", a: "вул. Юрія Руфа, 45", d: "6 поверхів, 51 квартира", p: "від 2900 $/м²" },
    { img: "el", n: "GLOBUS Elite", a: "вул. Юрія Руфа, 45", d: "Клубний будинок із мансардами", p: "від 2900 $/м²" },
    { img: "prem", n: "GLOBUS Premium", a: "вул. Героїв Маріуполя, 17", d: "Панорамні вікна на всю висоту поверху", p: "від 2900 $/м²" },
    { img: "cp", n: "GLOBUS Central Park", a: "вул. Мечникова, 16з, 16ж", d: "Два 6-поверхові будинки", p: "від 2900 $/м²" },
  ] },
];
export const terms = [
  { first: "30%", n: "GLOBUS Ecliptica", t: "розтермінування на 2 роки" },
  { first: "50%", n: "Elite, Elite 2, Premium", t: "розтермінування на 6 місяців" },
  { first: "50%", n: "Washington City, комерція", t: "розтермінування на 1 рік" },
];
export const diary = [
  { img: "d-ecl", date: "16.11.2026", n: "GLOBUS Ecliptica", w: ["Перша секція: завершено перекриття над 6-м поверхом", "Друга секція: забетоновано вертикальні конструкції паркінгу"], alt: "Монолітний каркас GLOBUS Ecliptica, баштовий кран і цегляні стіни нижніх поверхів" },
  { img: "d-bal", date: "12.10.2026", n: "GLOBUS Balance", w: ["Завершено фасадні роботи", "Забетоновано тераси", "У коридорах укладають плитку"], alt: "Готовий світлий фасад GLOBUS Balance" },
  { img: "d-el2", date: "08.10.2026", n: "GLOBUS Elite 2", w: ["Завершено благоустрій", "Паркінг готовий, поставлено браму", "Встановлено лічильники"], alt: "Підземний паркінг GLOBUS Elite 2 із жовтими колонами" },
  { img: "d-wc", date: "08.10.2026", n: "Washington City", w: ["3-й будинок: почали монтаж газових труб", "4-й будинок: змонтовано насосну станцію, монтують світло в паркінгу", "Кладуть бруківку"], alt: "Сходова клітка Washington City з новими перилами" },
];
export const built = [
  { img: "b-pan", w: 1200, h: 1060, n: "GLOBUS Panorama", a: "вул. Пасічна, 49а" },
  { img: "b-park1", w: 1200, h: 800, n: "GLOBUS Park 1", a: "Сокільники, вул. Героїв Майдану, 19а, 19б" },
];
export const builtMore = [
  { n: "GLOBUS Park 2", a: "Сокільники, вул. Героїв Майдану, 17а, 17б, 17в" },
  { n: "GLOBUS Comfort", a: "вул. Демнянська, 3" },
];
