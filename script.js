const ACCENT_HEX = {
  indigo: "#6366F1",
  emerald: "#10B981",
  gold: "#F59E0B",
  cyan: "#06B6D4",
};

const FALLBACK_AVATAR =
  "https://placehold.co/400x400/171D2D/F8FAFC?text=Mentor";

const INSTRUCTORS = [
  {
    id: "jasur",
    name: "Jasur Karimov",
    role: "Senior JavaScript & React Engineer",
    courses: ["js", "react"],
    exp: "8+ yil tajriba",
    rating: "4.9",
    students: "4,420+",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    skills: ["JavaScript", "React JS", "DOM & Events", "Clean Code"],
  },
  {
    id: "malika",
    name: "Malika Tursunova",
    role: "Senior UI/UX & Frontend Architect",
    courses: ["html", "css"],
    exp: "7+ yil tajriba",
    rating: "5.0",
    students: "3,650+",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    skills: ["HTML5", "CSS3 Grid/Flex", "Color Theory", "Accessibility"],
  },
  {
    id: "sardor",
    name: "Sardor Rahimov",
    role: "Senior Python & Backend Engineer",
    courses: ["python"],
    exp: "6+ yil tajriba",
    rating: "4.9",
    students: "3,120+",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    skills: ["Python 3", "Algoritmlar", "Backend", "OOP"],
  },
  {
    id: "dilnoza",
    name: "Dilnoza Akramova",
    role: "Senior English Mentor, IELTS 8.5 / C2",
    courses: ["en"],
    exp: "9+ yil tajriba",
    rating: "5.0",
    students: "5,180+",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    skills: ["IELTS 8.5", "CEFR C2", "Academic Writing", "IT English"],
  },
  {
    id: "rustam",
    name: "Rustam Alimov",
    role: "Senior Rus & Nemis Tili Filologi, TestDaF C1",
    courses: ["ru", "de"],
    exp: "8+ yil tajriba",
    rating: "4.9",
    students: "2,940+",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    skills: ["TestDaF C1", "Rus Grammatikasi", "Deutsch B2/C1", "Fonetika"],
  },
  {
    id: "kamola",
    name: "Kamola Saidova",
    role: "Senior Fransuz Tili Ustozi, DALF C1",
    courses: ["fr"],
    exp: "7+ yil tajriba",
    rating: "4.9",
    students: "2,190+",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    skills: ["DALF C1", "Fransuz Fonetikasi", "Suhbat", "Grammatika"],
  },
];

const COURSES = [
  {
    id: "js",
    cat: "it",
    title: "JavaScript (1–20-mavzular)",
    short: "JavaScript",
    level: "Boshlang'ich",
    hours: "26 soat",
    icon: "fa-brands fa-js",
    gradient: "linear-gradient(135deg,#F59E0B,#D97706)",
    instructorId: "jasur",
    desc: "1-darsdan 20-darsgacha to'liq yo'l xaritasi: o'zgaruvchilar, shartlar, sikllar, funksiyalar, Array/Object, DOM, Events, Forms, LocalStorage va ES6.",
  },
  {
    id: "html",
    cat: "it",
    title: "HTML5 To'liq Kursi",
    short: "HTML5",
    level: "Boshlang'ich",
    hours: "12 soat",
    icon: "fa-brands fa-html5",
    gradient: "linear-gradient(135deg,#F97316,#EA580C)",
    instructorId: "malika",
    desc: "Hujjat tuzilishi, matnlar, havolalar, ro'yxatlar, jadvallar, semantik teglar, formalar, audio/video, iframe, SEO va ARIA.",
  },
  {
    id: "css",
    cat: "it",
    title: "CSS3 & Senior UI Dizayn",
    short: "CSS3",
    level: "O'rta",
    hours: "18 soat",
    icon: "fa-brands fa-css3-alt",
    gradient: "linear-gradient(135deg,#06B6D4,#0284C7)",
    instructorId: "malika",
    desc: "Selektorlar, ranglar, Box Model, Display/Position, Flexbox, CSS Grid, Responsive Media Queries, Animatsiyalar va Dark Mode.",
  },
  {
    id: "python",
    cat: "it",
    title: "Python Dasturlash Asoslari",
    short: "Python",
    level: "Boshlang'ich",
    hours: "16 soat",
    icon: "fa-brands fa-python",
    gradient: "linear-gradient(135deg,#3B82F6,#2563EB)",
    instructorId: "sardor",
    desc: "Print/input, ma'lumot turlari, if/elif/else, for/while sikllari, def va lambda funksiyalar, List/Tuple, Dict/Set va OOP asoslari.",
  },
  {
    id: "react",
    cat: "it",
    title: "React JS Zamonaviy Frontend",
    short: "React",
    level: "Yuqori",
    hours: "20 soat",
    icon: "fa-brands fa-react",
    gradient: "linear-gradient(135deg,#0EA5E9,#6366F1)",
    instructorId: "jasur",
    desc: "Virtual DOM, JSX qoidalari, Komponentlar va Props, useState, Event/Forma, map() va Keys, useEffect hamda React Router SPA.",
  },
  {
    id: "en",
    cat: "lang",
    title: "Ingliz tili — English",
    short: "English",
    level: "Boshlang'ich",
    hours: "30 soat",
    icon: "fa-solid fa-globe",
    gradient: "linear-gradient(135deg,#6366F1,#4F46E5)",
    instructorId: "dilnoza",
    desc: "To Be, Present/Past/Future zamonlar, Present Perfect, Modal fe'llar, Conditionals, IELTS Essay va IT Speaking iboralari.",
  },
  {
    id: "ru",
    cat: "lang",
    title: "Rus tili — Русский язык",
    short: "Rus tili",
    level: "Boshlang'ich",
    hours: "24 soat",
    icon: "fa-solid fa-book",
    gradient: "linear-gradient(135deg,#EF4444,#DC2626)",
    instructorId: "rustam",
    desc: "Kirill alifbosi, salomlashish, otlar jinsi, 6 ta kelishik (Падежи), fe'l zamonlari, sifat/sonlar va kundalik dialoglar.",
  },
  {
    id: "de",
    cat: "lang",
    title: "Nemis tili — Deutsch",
    short: "Nemis tili",
    level: "O'rta",
    hours: "26 soat",
    icon: "fa-solid fa-earth-europe",
    gradient: "linear-gradient(135deg,#10B981,#059669)",
    instructorId: "rustam",
    desc: "Umlaut va o'qish, der/die/das artikllari, sein/haben, Präsens va V2 qoidasi, Nominativ/Akkusativ/Dativ, Modal fe'llar va Perfekt.",
  },
  {
    id: "fr",
    cat: "lang",
    title: "Fransuz tili — Français",
    short: "Fransuz tili",
    level: "O'rta",
    hours: "24 soat",
    icon: "fa-solid fa-landmark",
    gradient: "linear-gradient(135deg,#8B5CF6,#7C3AED)",
    instructorId: "kamola",
    desc: "Aksentlar va talaffuz, Se présenter, artikllar, Être/Avoir, -ER fe'llar, ne...pas inkor, Passé Composé va sayohat muloqoti.",
  },
];

function makeIT(
  cid,
  num,
  title,
  dur,
  desc,
  headers,
  rows,
  code,
  q,
  opts,
  ans,
  exp,
) {
  return {
    id: `${cid}-${num}`,
    cid: cid,
    num: num,
    title: title,
    dur: dur,
    desc: desc,
    headers: headers,
    rows: rows,
    code: code,
    quiz: { q: q, opts: opts, ans: ans, exp: exp },
  };
}

function makeLang(
  cid,
  num,
  title,
  dur,
  desc,
  headers,
  rows,
  phrases,
  cards,
  q,
  opts,
  ans,
  exp,
) {
  return {
    id: `${cid}-${num}`,
    cid: cid,
    num: num,
    title: title,
    dur: dur,
    desc: desc,
    headers: headers,
    rows: rows,
    phrases: phrases,
    cards: cards,
    quiz: { q: q, opts: opts, ans: ans, exp: exp },
  };
}

const LESSONS = {
  js: [
    makeIT(
      "js",
      1,
      "JavaScriptga kirish va o'rnatish",
      "15 daq",
      "JavaScript veb-sahifalarni interaktiv va jonli qiladigan dasturlash tilidir. Uni Browser Console (F12), HTML ichidagi script tegi yoki alohida .js fayl orqali ishga tushirish mumkin.",
      ["Usul", "Izoh", "Qiyinlik"],
      [
        [
          "Browser Console",
          "Chrome DevTools (F12) ichida tez sinash",
          "Juda oson",
        ],
        ["<script> tegi", "HTML hujjat ichida yozish", "Oson"],
        ["External .js", "Alohida fayl yaratib ulash", "O'rta"],
      ],
      'console.log("Salom JavaScript!");\nconsole.log("IlmCode & Lingua Pro tayyor!");',
      "JavaScript kodini brauzerda sinashning eng oson usuli qaysi?",
      ["Browser Console (F12)", "Word dasturi", "Paint"],
      0,
      "Chrome DevTools Console orqali kodni darhol ishga tushirish mumkin.",
    ),
    makeIT(
      "js",
      2,
      "Variables va Data Types",
      "20 daq",
      "O'zgaruvchi (Variable) ma'lumot saqlovchi qutidir. Zamonaviy JS da o'zgaradigan qiymat uchun let, o'zgarmas qiymat uchun const ishlatiladi.",
      ["Turi", "Misol", "Vazifasi"],
      [
        ["String", '"Akbarali"', "Matn"],
        ["Number", "20, 3.14", "Son"],
        ["Boolean", "true / false", "Mantiqiy"],
        ["Array / Object", "[1,2], {a:1}", "Murakkab ma'lumot"],
      ],
      'let ism = "Akbarali";\nconst davlat = "Uzbekistan";\nlet yosh = 20;\nlet isStudent = true;\nconsole.log(ism, yosh, davlat, isStudent);',
      "O'zgarmas qiymatlar uchun qaysi kalit so'z ishlatiladi?",
      ["var", "let", "const"],
      2,
      "const bilan yaratilgan o'zgaruvchiga qayta qiymat berib bo'lmaydi.",
    ),
    makeIT(
      "js",
      3,
      "Operators va Expressions",
      "20 daq",
      "Operatorlar qiymatlar ustida arifmetik (+ - * / %), tayinlash (= += -=), solishtirish (=== !== > <) va mantiqiy (&& || !) amallarni bajaradi.",
      ["Operator", "Ma'nosi", "Misol"],
      [
        ["+", "Qo'shish", "5 + 3 = 8"],
        ["%", "Qoldiq", "7 % 2 = 1"],
        ["===", "Qat'iy tenglik", '5 === "5" (false)'],
        ["&& / ||", "VA / YOKI", "true && false (false)"],
      ],
      'let a = 10;\nlet b = 3;\nconsole.log("Yig\'indi:", a + b);\nconsole.log("Qoldiq:", a % b);\nconsole.log("Qat\'iy teng:", 10 === "10");',
      '10 === "10" ifodasining natijasi nima?',
      ["true", "false", "1010"],
      1,
      "=== qiymat bilan birga ma'lumot turini ham tekshiradi.",
    ),
    makeIT(
      "js",
      4,
      "If Statements va Conditions",
      "25 daq",
      "if, else if va else shartlar asosida qaror qabul qiladi. Falsy qiymatlar: false, 0, '', null, undefined, NaN. Qisqa shart uchun Ternary (?:) ishlatiladi.",
      ["Tuzilma", "Qachon ishlaydi", "Misol"],
      [
        ["if", "Shart rost bo'lsa", "if (age >= 18)"],
        ["else if", "Qo'shimcha shart", "else if (score >= 80)"],
        ["Ternary ?:", "Qisqa if/else", 'age >= 18 ? "Ha" : "Yo\'q"'],
      ],
      'let score = 86;\nif (score >= 90) {\n  console.log("A - A\'lo");\n} else if (score >= 80) {\n  console.log("B - Yaxshi");\n} else {\n  console.log("Qoniqarli");\n}\nlet status = score >= 60 ? "O\'tdi" : "O\'tmadi";\nconsole.log(status);',
      "Quyidagilardan qaysi biri Falsy qiymat EMAS?",
      ["0", '""', '"Salom"'],
      2,
      "Bo'sh bo'lmagan har qanday string Truthy hisoblanadi.",
    ),
    makeIT(
      "js",
      5,
      "Switch Statement",
      "18 daq",
      "switch bitta qiymatni bir nechta aniq case qiymatlari bilan qat'iy tenglik (===) bo'yicha tekshiradi. break yozilmasa fall-through sodir bo'ladi.",
      ["Kalit so'z", "Vazifasi", "Izoh"],
      [
        ["switch(x)", "Tekshirishni boshlaydi", "Aniq qiymatlar uchun"],
        ["case val:", "Variantni solishtiradi", "=== asosida"],
        [
          "break / default",
          "To'xtatadi / Mos kelmasa",
          "Har case oxirida break",
        ],
      ],
      'let day = 3;\nswitch (day) {\n  case 1: console.log("Dushanba"); break;\n  case 2: console.log("Seshanba"); break;\n  case 3: console.log("Chorshanba"); break;\n  default: console.log("Boshqa kun");\n}',
      "Hech qaysi case mos kelmasa qaysi blok ishlaydi?",
      ["else", "default", "stop"],
      1,
      "default bloki hech bir case mos kelmaganda bajariladi.",
    ),
    makeIT(
      "js",
      6,
      "Loops: for, while, do...while",
      "20 daq",
      "Sikllar bir xil kodni ko'p marta takrorlash uchun ishlatiladi: for (soni ma'lum), while (shart asosida), do...while (kamida 1 marta).",
      ["Sikl", "Qachon ishlatiladi", "Xususiyati"],
      [
        ["for", "Takrorlanish soni aniq", "Boshlanish, shart, qadam"],
        ["while", "Shart true bo'lguncha", "Qadamni unutmaslik kerak"],
        [
          "do...while",
          "Kamida 1 marta ishlashi shart",
          "Avval bajar, keyin tekshir",
        ],
      ],
      'for (let i = 1; i <= 4; i++) {\n  console.log("For qadam:", i);\n}\nlet n = 3;\nwhile (n > 0) {\n  console.log("While:", n);\n  n--;\n}',
      "Shart false bo'lsa ham kamida 1 marta bajariladigan sikl qaysi?",
      ["for", "while", "do...while"],
      2,
      "do...while avval blokni bajaradi, so'ng shartni tekshiradi.",
    ),
    makeIT(
      "js",
      7,
      "Functions (Funksiyalar)",
      "20 daq",
      "Funksiya ma'lum bir vazifani bajaruvchi qayta ishlatiladigan kodlar to'plamidir. Parametrlar orqali qiymat oladi va return bilan natija qaytaradi.",
      ["Qism", "Vazifasi", "Misol"],
      [
        ["function", "Funksiya e'lon qilish", "function add(a, b)"],
        ["Parametr", "Kiruvchi qiymat", "(a, b)"],
        ["return", "Natija qaytarish", "return a + b;"],
      ],
      'function salom(ism) {\n  return "Salom, " + ism + "!";\n}\nfunction kopaytir(a, b) {\n  return a * b;\n}\nconsole.log(salom("Dilnoza"));\nconsole.log("Natija:", kopaytir(6, 7));',
      "Funksiyadan qiymat qaytarish uchun qaysi kalit so'z kerak?",
      ["return", "output", "send"],
      0,
      "return funksiya natijasini tashqariga qaytaradi.",
    ),
    makeIT(
      "js",
      8,
      "Scope va Hoisting",
      "25 daq",
      "Scope o'zgaruvchining ko'rinish hududini (Global, Function, Block) belgilaydi. let/const Block Scope va TDZ ga ega, function declaration esa hoisting qilinadi.",
      ["Kalit so'z", "Scope turi", "Oldin chaqirilsa"],
      [
        ["var", "Function Scope", "undefined"],
        ["let / const", "Block Scope { }", "ReferenceError (TDZ)"],
        ["function", "Scope ichida", "Ishlaydi (Hoisted)"],
      ],
      'const maktab = "IlmCode";\nfunction dars() {\n  let mavzu = "Scope";\n  if (true) {\n    let ichki = "Block Scope";\n    console.log(maktab, "-", mavzu, "-", ichki);\n  }\n}\ndars();',
      "let va const qaysi scope turiga tegishli?",
      ["Global Scope", "Block Scope", "Hech qaysi"],
      1,
      "let va const faqat { } blok ichida mavjud bo'ladi.",
    ),
    makeIT(
      "js",
      9,
      "Arrays Asoslari",
      "22 daq",
      "Array bir nechta qiymatlarni 0 dan boshlanuvchi indeks bo'yicha saqlaydi. push, pop, unshift, shift, includes, indexOf va for...of asosiy vositalardir.",
      ["Metod", "Vazifasi", "Misol"],
      [
        ["push() / pop()", "Oxiriga qo'shish / o'chirish", 'arr.push("JS")'],
        [
          "unshift() / shift()",
          "Boshiga qo'shish / o'chirish",
          'arr.unshift("HTML")',
        ],
        ["length", "Elementlar soni", "arr.length"],
      ],
      'const tillar = ["HTML", "CSS", "JavaScript"];\ntillar.push("Python");\nconsole.log("Soni:", tillar.length);\nfor (const til of tillar) {\n  console.log("Til:", til);\n}',
      "Massiv oxiriga yangi element qo'shuvchi metod qaysi?",
      ["pop()", "push()", "shift()"],
      1,
      "push() massiv oxiriga element qo'shadi.",
    ),
    makeIT(
      "js",
      10,
      "Objects (Obyektlar)",
      "25 daq",
      "Object ma'lumotlarni key-value ko'rinishida saqlaydi. Dot va Bracket notation, metodlarda this kalit so'zi hamda Object.keys/values/entries muhimdir.",
      ["Usul", "Vazifasi", "Misol"],
      [
        ["Dot / Bracket", "Qiymat olish", 'user.name / user["name"]'],
        ["this", "Joriy obyektga murojaat", "this.name"],
        ["Object.keys()", "Barcha kalitlar massivi", "Object.keys(user)"],
      ],
      'const student = {\n  name: "Akbarali",\n  age: 20,\n  tanish: function() { console.log("Men " + this.name); }\n};\nstudent.tanish();\nconsole.log("Kalitlar:", Object.keys(student));',
      "Obyektning barcha qiymatlarini massiv qilib qaytaruvchi metod qaysi?",
      ["Object.values()", "Object.keys()", "Object.list()"],
      0,
      "Object.values() barcha qiymatlarni array ko'rinishida qaytaradi.",
    ),
    makeIT(
      "js",
      11,
      "String Methods",
      "20 daq",
      "Matnlar bilan ishlash metodlari: length, toUpperCase, toLowerCase, trim, includes, startsWith, endsWith, slice, replace, replaceAll va split.",
      ["Metod", "Vazifasi", "Misol"],
      [
        ["trim()", "Bo'sh joylarni olib tashlash", '" ali ".trim()'],
        ["slice(a,b)", "Bo'lak kesib olish", '"JavaScript".slice(0,4)'],
        ["split()", "String -> Array", '"a,b,c".split(",")'],
      ],
      'let matn = "   ilmcode pro   ";\nlet toza = matn.trim().toUpperCase();\nconsole.log(toza);\nconsole.log("JS bormi:", "Men JS o\'rganyapman".includes("JS"));\nconsole.log("Split:", "HTML CSS JS".split(" "));',
      "Matn boshi va oxiridagi ortiqcha bo'sh joylarni nima olib tashlaydi?",
      ["slice()", "trim()", "split()"],
      1,
      "trim() satr chetlaridagi bo'shliqlarni tozalaydi.",
    ),
    makeIT(
      "js",
      12,
      "Array Methods (Chuqurlashtirilgan)",
      "28 daq",
      "Real loyihalarda forEach, map, filter, find, some, every, sort va reduce metodlari ma'lumotlarni qayta ishlashda eng ko'p qo'llaniladi.",
      ["Metod", "Vazifasi", "Natija"],
      [
        ["map()", "Har elementni o'zgartirish", "Yangi Array"],
        ["filter()", "Shartga moslarini ajratish", "Yangi Array"],
        ["reduce()", "Bitta qiymatga yig'ish", "Yagona qiymat"],
      ],
      'const sonlar = [10, 25, 40, 15];\nconst katta = sonlar.filter(s => s > 20);\nconst ikki = sonlar.map(s => s * 2);\nconst jami = sonlar.reduce((sum, s) => sum + s, 0);\nconsole.log("Katta:", katta);\nconsole.log("2x:", ikki);\nconsole.log("Jami:", jami);',
      "Shartga mos barcha elementlardan yangi massiv yaratuvchi metod qaysi?",
      ["find()", "filter()", "forEach()"],
      1,
      "filter() shartga mos barcha elementlarni yangi massivga yig'adi.",
    ),
    makeIT(
      "js",
      13,
      "DOM Basics",
      "25 daq",
      "DOM (Document Object Model) JavaScript orqali HTML sahifani boshqarish ko'prigidir: textContent, innerHTML, style, classList, createElement va appendChild.",
      ["Property / Metod", "Vazifasi", "Misol"],
      [
        ["textContent", "Matnni o'zgartirish", 'el.textContent = "Salom"'],
        [
          "classList",
          "Class qo'shish/almashtirish",
          'el.classList.toggle("active")',
        ],
        [
          "createElement",
          "Yangi HTML teg yaratish",
          'document.createElement("p")',
        ],
      ],
      'const box = document.createElement("div");\nbox.textContent = "DOM orqali yaratilgan blok!";\nbox.style.padding = "12px";\nbox.style.background = "#6366F1";\nbox.style.color = "#fff";\nbox.style.borderRadius = "8px";\ndocument.body.appendChild(box);',
      "Elementga CSS classini bor bo'lsa o'chirib, yo'q bo'lsa qo'shadigan metod qaysi?",
      ["classList.add()", "classList.toggle()", "classList.remove()"],
      1,
      "classList.toggle() class holatini almashtiradi.",
    ),
    makeIT(
      "js",
      14,
      "Elementlarni Tanlash",
      "20 daq",
      "HTML elementlarini ID, class, tag yoki CSS selektorlar orqali tanlash: getElementById, getElementsByClassName, getElementsByTagName, querySelector, querySelectorAll.",
      ["Metod", "Tanlash turi", "Nechta qaytaradi"],
      [
        ["getElementById()", "ID orqali", "1 ta element"],
        ["querySelector()", "CSS selektor", "Birinchi mos element"],
        ["querySelectorAll()", "CSS selektor", "Barcha mos elementlar"],
      ],
      'const h = document.createElement("h3");\nh.id = "sarlavha";\nh.textContent = "Eski sarlavha";\ndocument.body.appendChild(h);\nconst topildi = document.querySelector("#sarlavha");\ntopildi.textContent = "querySelector bilan o\'zgartirildi!";\nconsole.log(topildi.textContent);',
      "CSS selektor orqali barcha mos elementlarni qaytaruvchi metod qaysi?",
      ["querySelector()", "querySelectorAll()", "getElementById()"],
      1,
      "querySelectorAll() mos kelgan barcha elementlar ro'yxatini qaytaradi.",
    ),
    makeIT(
      "js",
      15,
      "Events (Hodisalar)",
      "25 daq",
      "Foydalanuvchi harakatlari addEventListener() orqali ushlanadi: click, mouseover, keydown, input, change, submit va DOMContentLoaded.",
      ["Event", "Qachon ishlaydi", "Misol"],
      [
        ["click", "Element bosilganda", 'btn.addEventListener("click", fn)'],
        ["input", "Har bir belgi yozilganda", "Jonli qidiruv"],
        ["keydown", "Klaviatura tugmasi bosilganda", "event.key"],
      ],
      'const btn = document.createElement("button");\nbtn.textContent = "Meni bosing";\nbtn.style.padding = "8px 14px";\nlet son = 0;\nbtn.addEventListener("click", function() {\n  son++;\n  btn.textContent = "Bosildi: " + son + " marta";\n});\ndocument.body.appendChild(btn);',
      "Elementga hodisa tinglovchisini qo'shish uchun qaysi metod ishlatiladi?",
      ["addEventListener()", "onEvent()", "listenClick()"],
      0,
      "addEventListener() zamonaviy va eng to'g'ri usuldir.",
    ),
    makeIT(
      "js",
      16,
      "Forms va Validation",
      "25 daq",
      "Form yuborilganda event.preventDefault() sahifa qayta yuklanishini to'xtatadi. Input qiymatlari .value orqali olinadi va if/return bilan tekshiriladi.",
      ["Tushuncha", "Vazifasi", "Misol"],
      [
        [
          "preventDefault()",
          "Sahifa reloadni to'xtatish",
          "event.preventDefault()",
        ],
        [".value", "Input matnini olish", "input.value.trim()"],
        ["return", "Xato bo'lsa to'xtatish", 'if (name === "") return;'],
      ],
      'function tekshir(ism, parol, yosh) {\n  if (ism === "") return "Ism bo\'sh!";\n  if (parol.length < 6) return "Parol qisqa!";\n  if (yosh < 1 || yosh > 100) return "Yosh xato!";\n  return "Hammasi to\'g\'ri!";\n}\nconsole.log(tekshir("Akbarali", "123456", 20));',
      "Form submit bo'lganda sahifa yangilanishini nima to'xtatadi?",
      ["event.preventDefault()", "event.stop()", "return false"],
      0,
      "event.preventDefault() standart brauzer harakatini bekor qiladi.",
    ),
    makeIT(
      "js",
      17,
      "Local Storage",
      "20 daq",
      "localStorage ma'lumotlarni brauzerda saqlaydi: setItem, getItem, removeItem, clear. Obyekt va massivlar JSON.stringify() va JSON.parse() bilan saqlanadi.",
      ["Metod", "Vazifasi", "Misol"],
      [
        [
          "setItem(k,v)",
          "Ma'lumot saqlash",
          'localStorage.setItem("theme","dark")',
        ],
        ["getItem(k)", "Ma'lumot olish", 'localStorage.getItem("theme")'],
        ["JSON.stringify/parse", "Obyekt <-> String", "JSON.parse(str)"],
      ],
      'const user = { name: "Akbarali", level: "Senior" };\nconst matn = JSON.stringify(user);\nconsole.log("JSON matn:", matn);\nconst obyekt = JSON.parse(matn);\nconsole.log("Qayta obyekt:", obyekt.name);',
      "JavaScript obyektini localStorage uchun matnga aylantiruvchi metod qaysi?",
      ["JSON.parse()", "JSON.stringify()", "JSON.save()"],
      1,
      "JSON.stringify() obyektni JSON matniga o'tkazadi.",
    ),
    makeIT(
      "js",
      18,
      "ES6: Arrow Functions (=>)",
      "15 daq",
      "Arrow function funksiyani ixcham yozish usulidir. Bitta ifoda bo'lsa {} va return yozilmasdan avtomatik qiymat qaytariladi.",
      ["Turi", "Sintaksis", "Izoh"],
      [
        ["Oddiy", "const fn = () => { ... }", "Standart arrow"],
        [
          "Parametrli",
          "const greet = name => ...",
          "1 parametrda qavs shart emas",
        ],
        ["Qisqa return", "const add = (a, b) => a + b", "Avtomatik return"],
      ],
      'const salom = ism => "Salom, " + ism;\nconst kvadrat = x => x * x;\nconsole.log(salom("Malika"));\nconsole.log("5 kvadrati:", kvadrat(5));',
      "const f = (a, b) => a + b; uchun f(4, 6) natijasi nima?",
      ["10", "undefined", "46"],
      0,
      "Qisqa arrow function 4 + 6 = 10 ni avtomatik qaytaradi.",
    ),
    makeIT(
      "js",
      19,
      "Template Literals",
      "15 daq",
      "Backtick (` `) belgisi yordamida matn ichiga ${} orqali o'zgaruvchi, arifmetik amal va ko'p qatorli matnlarni oson joylash mumkin.",
      ["Imkoniyat", "Misol", "Natija"],
      [
        ["O'zgaruvchi", "`Salom, ${ism}`", "Salom, Ali"],
        ["Hisoblash", "`Jami: ${5 + 3}`", "Jami: 8"],
        ["Ko'p qator", "Enter bilan yozish", "Yangi qator saqlanadi"],
      ],
      'const talaba = "Sardor";\nconst kurs = "JavaScript";\nconst yosh = 19;\nconsole.log(`Talaba: ${talaba}\nKurs: ${kurs}\nKeyingi yil: ${yosh + 1} yosh`);',
      "Template Literals qaysi tirnoq belgisi bilan yoziladi?",
      ['" "', "' '", "` `"],
      2,
      "Template Literals faqat backtick (` `) bilan ishlaydi.",
    ),
    makeIT(
      "js",
      20,
      "Destructuring",
      "20 daq",
      "Destructuring array va object ichidagi qiymatlarni alohida o'zgaruvchilarga oson ajratib oladi. Qayta nomlash va default qiymat berish mumkin.",
      ["Turi", "Misol", "Izoh"],
      [
        ["Array", "const [a, b] = [10, 20]", "Tartib bo'yicha"],
        ["Object", "const { name, age } = user", "Kalit nomi bo'yicha"],
        ["Default", 'const { city = "Samarqand" } = {}', "Yo'q bo'lsa default"],
      ],
      'const mevalar = ["Olma", "Banan", "Anor"];\nconst [birinchi, ikkinchi] = mevalar;\nconsole.log(birinchi, ikkinchi);\nconst user = { name: "Kamola", role: "Mentor" };\nconst { name: ism, city = "Samarqand" } = user;\nconsole.log(ism, "-", city);',
      'const { city = "Samarqand" } = {}; natijada city nima bo\'ladi?',
      ["undefined", "Samarqand", "null"],
      1,
      "Obyektda city yo'qligi sababli default qiymat olinadi.",
    ),
  ],

  html: [
    makeIT(
      "html",
      1,
      "HTML hujjat tuzilishi",
      "15 daq",
      "HTML5 hujjati <!DOCTYPE html> bilan boshlanadi. <head> sahifa sozlamalarini, <body> esa foydalanuvchiga ko'rinadigan kontentni saqlaydi.",
      ["Teg", "Vazifasi", "Joylashuvi"],
      [
        ["<!DOCTYPE html>", "HTML5 standarti", "Eng yuqorida"],
        ["<head>", "Title, Meta, CSS", "Ko'rinmaydi"],
        ["<body>", "Asosiy kontent", "Ekranda ko'rinadi"],
      ],
      "<h1>Salom, HTML5!</h1>\n<p>Bu mening birinchi zamonaviy veb-sahifam.</p>",
      "HTML5 hujjati qaysi deklaratsiya bilan boshlanadi?",
      ["<!DOCTYPE html>", "<html>", "<head>"],
      0,
      "<!DOCTYPE html> brauzerga HTML5 ekanini bildiradi.",
    ),
    makeIT(
      "html",
      2,
      "Matn va sarlavhalar",
      "15 daq",
      "h1-h6 sarlavhalar iyerarxiyasini, p paragrafni, strong muhimlikni, em esa urg'uni bildiradi.",
      ["Teg", "Vazifasi", "Misol"],
      [
        ["<h1> - <h6>", "Sarlavhalar", "<h1>Asosiy</h1>"],
        ["<p>", "Paragraf", "<p>Matn</p>"],
        ["<strong> / <em>", "Muhim / Urg'u", "<strong>Diqqat</strong>"],
      ],
      "<h2>Frontend Dasturlash</h2>\n<p><strong>HTML5</strong> veb-sahifaning <em>asosiy skeleti</em> hisoblanadi.</p>",
      "Eng asosiy va katta sarlavha tegi qaysi?",
      ["<h6>", "<h1>", "<p>"],
      1,
      "<h1> sahifaning bosh sarlavhasidir.",
    ),
    makeIT(
      "html",
      3,
      "Havolalar va rasmlar",
      "18 daq",
      "<a> tegi sahifalararo havola yaratadi, <img> esa rasm joylaydi (alt atributi SEO va accessibility uchun shart).",
      ["Teg", "Asosiy atributlar", "Vazifasi"],
      [
        ["<a>", "href, target", "Havola yaratish"],
        ["<img>", "src, alt", "Rasm chiqarish"],
        ["<figure>", "<figcaption>", "Rasm va izoh"],
      ],
      '<a href="https://developer.mozilla.org" target="_blank">MDN Hujjatlari</a>\n<p>Rasmlar uchun har doim <b>alt</b> yozing.</p>',
      "<img> tegida rasm yuklanmasa ko'rinadigan matn qaysi atributda yoziladi?",
      ["alt", "src", "href"],
      0,
      "alt atributi rasm tavsifini beradi.",
    ),
    makeIT(
      "html",
      4,
      "Ro'yxatlar (ul, ol, dl)",
      "15 daq",
      "ul tartibsiz, ol raqamli, dl esa atama va ta'rif ro'yxatlarini yaratadi.",
      ["Teg", "Turi", "Ichki teg"],
      [
        ["<ul>", "Tartibsiz", "<li>"],
        ["<ol>", "Raqamlangan", "<li>"],
        ["<dl>", "Ta'rif ro'yxati", "<dt>, <dd>"],
      ],
      "<h3>O'rganish rejasi</h3>\n<ol>\n  <li>HTML5</li>\n  <li>CSS3</li>\n  <li>JavaScript</li>\n</ol>",
      "Raqamlangan ro'yxat yaratuvchi teg qaysi?",
      ["<ul>", "<ol>", "<dl>"],
      1,
      "<ol> (Ordered List) raqamli ro'yxat tuzadi.",
    ),
    makeIT(
      "html",
      5,
      "Jadvallar (table)",
      "18 daq",
      "Jadvallar <table>, <thead>, <tbody>, <tr> (qator), <th> (sarlavha) va <td> (katak) teglaridan tuziladi.",
      ["Teg", "Vazifasi", "Izoh"],
      [
        ["<tr>", "Jadval qatori", "Table Row"],
        ["<th>", "Ustun sarlavhasi", "Qalin matn"],
        ["<td>", "Ma'lumot katagi", "Table Data"],
      ],
      '<table border="1" cellpadding="8" style="border-collapse:collapse;width:100%">\n  <tr><th>Kurs</th><th>Darslar</th></tr>\n  <tr><td>JavaScript</td><td>20 ta</td></tr>\n</table>',
      "Jadval ustun sarlavhasi qaysi teg bilan yoziladi?",
      ["<td>", "<th>", "<tr>"],
      1,
      "<th> jadval sarlavha katagini bildiradi.",
    ),
    makeIT(
      "html",
      6,
      "Semantik teglar",
      "20 daq",
      "header, nav, main, section, article, aside va footer teglari sahifaga aniq tuzilma va SEO ustunligi beradi.",
      ["Teg", "Ma'nosi", "Vazifasi"],
      [
        ["<header>/<nav>", "Bosh qism / Menyu", "Navigatsiya"],
        ["<main>/<article>", "Asosiy kontent", "Maqola va bo'lim"],
        ["<footer>", "Pastki qism", "Mualliflik huquqi"],
      ],
      '<header style="background:#111520;color:#fff;padding:10px;border-radius:8px;">Header &amp; Nav</header>\n<main style="padding:12px;background:#eef2ff;margin:8px 0;border-radius:8px;">Asosiy maqola</main>\n<footer>IlmCode &amp; Lingua Pro</footer>',
      "Sahifaning asosiy kontentini bildiruvchi semantik teg qaysi?",
      ["<div>", "<main>", "<span>"],
      1,
      "<main> asosiy kontentni ifodalaydi.",
    ),
    makeIT(
      "html",
      7,
      "Formalar va Input turlari",
      "22 daq",
      "Formalar foydalanuvchidan ma'lumot yig'adi: text, email, password, number, checkbox, radio, select va textarea.",
      ["Input turi", "Vazifasi", "Atribut"],
      [
        ["email", "Email kiritish", "required"],
        ["password", "Yashirin parol", "minlength"],
        ["select", "Ro'yxatdan tanlash", "<option>"],
      ],
      '<form style="display:grid;gap:8px;max-width:260px;">\n  <input type="text" placeholder="Ismingiz" required>\n  <input type="email" placeholder="Emailingiz" required>\n  <button type="submit">Yuborish</button>\n</form>',
      "Parolni yulduzcha/nuqta ko'rinishida yashiruvchi input turi qaysi?",
      ["text", "password", "hidden"],
      1,
      'type="password" belgilarini yashiradi.',
    ),
    makeIT(
      "html",
      8,
      "Audio va Video media",
      "16 daq",
      "HTML5 da tashqi plaginlarsiz <audio controls> va <video controls> teglari orqali media joylash mumkin.",
      ["Teg", "Atributlar", "Vazifasi"],
      [
        ["<audio>", "controls, loop", "Ovoz ijrosi"],
        ["<video>", "controls, poster", "Video ijrosi"],
        ["<source>", "src, type", "Format tanlash"],
      ],
      '<div style="padding:14px;background:#0f172a;color:#fff;border-radius:10px;">\n  <strong>HTML5 Media</strong>\n  <p style="font-size:12px;color:#94a3b8;">&lt;video controls width="100%"&gt;&lt;/video&gt;</p>\n</div>',
      "Audio/video pleyerda Play/Pause tugmalarini chiqaruvchi atribut qaysi?",
      ["controls", "play", "show"],
      0,
      "controls atributi boshqaruv panelini ko'rsatadi.",
    ),
    makeIT(
      "html",
      9,
      "Iframe va Embed",
      "15 daq",
      "<iframe> boshqa veb-sahifa, xarita yoki video pleyerni joriy sahifa ichiga joylashtiradi.",
      ["Atribut", "Vazifasi", "Xavfsizlik"],
      [
        ["src", "Manzil URL", "HTTPS tavsiya etiladi"],
        ["srcdoc", "Ichki HTML kod", "Jonli preview uchun"],
        ["sandbox", "Cheklovlar", "Xavfsizlikni oshiradi"],
      ],
      '<div style="border:2px dashed #6366F1;padding:16px;border-radius:10px;text-align:center;">\n  <strong>Iframe Sandbox</strong> — xavfsiz tashqi kontent konteyneri\n</div>',
      "Iframe ichida to'g'ridan-to'g'ri HTML kod ko'rsatish atributi qaysi?",
      ["srcdoc", "href", "alt"],
      0,
      "srcdoc iframe ichiga HTML satrini yuklaydi.",
    ),
    makeIT(
      "html",
      10,
      "SEO Meta teglar va Accessibility (ARIA)",
      "20 daq",
      "Meta description, viewport, favicon va aria-label atributlari qidiruv tizimlari hamda barcha foydalanuvchilar uchun qulaylik yaratadi.",
      ["Element", "Vazifasi", "Ahamiyati"],
      [
        ["meta viewport", "Mobil moslashuv", "Responsive dizayn"],
        ["meta description", "Sayt tavsifi", "Google SEO"],
        ["aria-label", "Ekran o'quvchi nomi", "Accessibility"],
      ],
      '<button aria-label="Menyuni ochish" style="padding:10px 16px;background:#6366F1;color:#fff;border:none;border-radius:8px;">Menyu</button>',
      "Mobil qurilmalarda sahifa masshtabini to'g'rilovchi meta teg qaysi?",
      ["viewport", "author", "charset"],
      0,
      "meta name='viewport' responsive dizayn uchun majburiy.",
    ),
  ],

  css: [
    makeIT(
      "css",
      1,
      "CSS ulash va Selektorlar",
      "16 daq",
      "CSS HTMLga uslub beradi. Selektorlar ustuvorligi: Inline > #id > .class > tag.",
      ["Selektor", "Misol", "Ustuvorlik"],
      [
        ["Tag", "p { color: gray; }", "Past"],
        ["Class", ".btn { color: blue; }", "O'rta"],
        ["ID", "#hero { color: red; }", "Yuqori"],
      ],
      '<style>.box{padding:14px;background:#6366F1;color:#fff;border-radius:10px;font-family:sans-serif;}</style>\n<div class="box">Salom, CSS3 Selektorlar!</div>',
      "Qaysi CSS selektorning ustuvorligi eng yuqori?",
      ["p", ".card", "#main"],
      2,
      "ID selektori class va tagdan ustun turadi.",
    ),
    makeIT(
      "css",
      2,
      "Ranglar va Tipografiya",
      "18 daq",
      "HEX, RGB, HSL rang formatlari, 60-30-10 rang qoidasi hamda rem va clamp() tipografiyasi professional ko'rinish beradi.",
      ["Tushuncha", "Misol", "Afzalligi"],
      [
        ["HEX / HSL", "#6366F1 / hsl(239,84%,67%)", "Aniq rang boshqaruvi"],
        ["Gradient", "linear-gradient(135deg,...)", "Zamonaviy fon"],
        ["rem", "font-size: 1.25rem", "Moslashuvchan o'lcham"],
      ],
      '<div style="padding:20px;border-radius:12px;background:linear-gradient(135deg,#6366F1,#06B6D4);color:#fff;font-family:sans-serif;">\n  <h3 style="margin:0;">Color-Hunter Gradient</h3>\n</div>',
      "Root html shriftiga nisbatan o'lchanadigan birlik qaysi?",
      ["px", "rem", "pt"],
      1,
      "rem root element font-size qiymatiga bog'liq.",
    ),
    makeIT(
      "css",
      3,
      "Box Model (margin, border, padding)",
      "18 daq",
      "Har bir element Content, Padding, Border va Margin qatlamlaridan iborat. box-sizing: border-box o'lchamlarni aniq saqlaydi.",
      ["Qatlam", "Vazifasi", "Misol"],
      [
        ["padding", "Ichki bo'shliq", "padding: 16px"],
        ["border", "Chegara chizig'i", "border: 2px solid #6366F1"],
        ["margin", "Tashqi masofa", "margin: 20px auto"],
      ],
      '<div style="box-sizing:border-box;width:220px;margin:12px auto;padding:16px;border:3px solid #10B981;border-radius:10px;text-align:center;font-family:sans-serif;">Box Model (220px)</div>',
      "Padding va borderni umumiy width ichiga kirituvchi qoida qaysi?",
      ["box-sizing: border-box", "display: block", "margin: 0"],
      0,
      "border-box o'lcham hisoblashni osonlashtiradi.",
    ),
    makeIT(
      "css",
      4,
      "Display va Positioning",
      "20 daq",
      "block, inline, inline-block hamda relative, absolute, fixed, sticky va z-index elementlar joylashuvini boshqaradi.",
      ["Position", "Xususiyati", "Qo'llanilishi"],
      [
        ["relative", "O'z joyiga nisbatan", "Absolute uchun ota blok"],
        ["absolute", "Eng yaqin relative ga", "Badge va ikonka"],
        ["sticky / fixed", "Skrollga bog'langan", "Navbar"],
      ],
      '<div style="position:relative;height:90px;background:#eef2ff;border-radius:10px;padding:14px;font-family:sans-serif;">Relative blok<span style="position:absolute;top:10px;right:10px;background:#F59E0B;color:#fff;padding:2px 8px;border-radius:99px;font-size:11px;">PRO</span></div>',
      "Skroll qilinganda ham ekranda qotib turuvchi position qaysi?",
      ["fixed", "static", "relative"],
      0,
      "fixed elementni viewportga mahkamlaydi.",
    ),
    makeIT(
      "css",
      5,
      "Flexbox mukammal qo'llanma",
      "22 daq",
      "Flexbox bir o'lchamli (qator yoki ustun) joylashuv tizimidir: justify-content, align-items, flex-wrap va gap.",
      ["Xususiyat", "Vazifasi", "Qiymatlar"],
      [
        ["justify-content", "Asosiy o'q tekislash", "center, space-between"],
        ["align-items", "Ko'ndalang o'q", "center, stretch"],
        ["gap", "Elementlar orasi", "12px, 20px"],
      ],
      '<div style="display:flex;gap:10px;padding:14px;background:#111520;border-radius:10px;color:#fff;font-family:sans-serif;">\n  <div style="flex:1;padding:12px;background:#6366F1;border-radius:8px;text-align:center;">Flex 1</div>\n  <div style="flex:1;padding:12px;background:#10B981;border-radius:8px;text-align:center;">Flex 2</div>\n</div>',
      "Flex elementlari orasiga masofa qo'yuvchi xususiyat qaysi?",
      ["gap", "float", "clear"],
      0,
      "gap elementlar orasida teng bo'shliq yaratadi.",
    ),
    makeIT(
      "css",
      6,
      "CSS Grid Layout",
      "22 daq",
      "CSS Grid 2 o'lchamli (qator va ustun) layout tizimidir: grid-template-columns, repeat() va fr birligi.",
      ["Xususiyat", "Misol", "Izoh"],
      [
        ["grid-template-columns", "repeat(3, 1fr)", "3 ta teng ustun"],
        ["fr birligi", "2fr 1fr", "Bo'sh joy ulushi"],
        ["auto-fit", "minmax(250px, 1fr)", "Avto-responsive"],
      ],
      '<div style="display:grid;grid-template-columns:2fr 1fr;gap:10px;color:#fff;font-family:sans-serif;">\n  <div style="background:#6366F1;padding:16px;border-radius:8px;">2fr Asosiy</div>\n  <div style="background:#06B6D4;padding:16px;border-radius:8px;">1fr Yon</div>\n</div>',
      "CSS Grid da bo'sh joy ulushini bildiruvchi birlik qaysi?",
      ["fr", "cm", "pt"],
      0,
      "fr (fraction) mavjud joy ulushini belgilaydi.",
    ),
    makeIT(
      "css",
      7,
      "Responsive Design va Media Queries",
      "20 daq",
      "@media so'rovlari yordamida mobil, planshet va desktop ekranlar uchun moslashuvchan dizayn yaratiladi.",
      ["Breakpoint", "Qurilma", "Misol"],
      [
        ["max-width: 600px", "Telefon", "1 ustunli grid"],
        ["max-width: 1024px", "Planshet", "2 ustunli grid"],
        ["min-width: 1200px", "Desktop", "To'liq layout"],
      ],
      '<style>.r{padding:16px;background:#06B6D4;color:#fff;border-radius:10px;text-align:center;font-family:sans-serif;} @media(max-width:400px){.r{background:#EF4444;}}</style>\n<div class="r">Responsive Blok</div>',
      "Ekran o'lchamiga qarab stillarni o'zgartiruvchi qoida qaysi?",
      ["@media", "@keyframes", "@import"],
      0,
      "@media responsive dizaynning asosidir.",
    ),
    makeIT(
      "css",
      8,
      "Pseudo-class va Pseudo-elementlar",
      "18 daq",
      ":hover, :focus, :nth-child() element holatlarini, ::before va ::after esa qo'shimcha bezaklarni yaratadi.",
      ["Turi", "Misol", "Vazifasi"],
      [
        [":hover", "a:hover", "Sichqoncha ustida"],
        [":focus", "input:focus", "Fokusda"],
        ["::after", ".nav::after", "Pastki chiziq bezagi"],
      ],
      '<style>.b{padding:10px 18px;background:#6366F1;color:#fff;border:none;border-radius:8px;cursor:pointer;transition:0.2s;} .b:hover{background:#4F46E5;transform:scale(1.06);}</style>\n<button class="b">Ustiga olib boring</button>',
      "Input tanlanganda ishlaydigan pseudo-class qaysi?",
      [":focus", "::before", ":link"],
      0,
      ":focus element fokusda bo'lganda faollashadi.",
    ),
    makeIT(
      "css",
      9,
      "Transitions va Keyframe Animations",
      "20 daq",
      "transition silliq o'tish beradi, @keyframes esa murakkab va uzluksiz animatsiyalar yaratadi.",
      ["Xususiyat", "Misol", "Vazifasi"],
      [
        ["transition", "all 0.25s ease", "Silliq o'zgarish"],
        ["transform", "translateY(-4px)", "Harakatlantirish"],
        ["@keyframes", "0% -> 100%", "Animatsiya bosqichlari"],
      ],
      '<style>@keyframes pulse{0%,100%{transform:scale(1);}50%{transform:scale(1.15);}} .dot{width:46px;height:46px;margin:20px auto;border-radius:50%;background:#10B981;animation:pulse 1.4s infinite;}</style>\n<div class="dot"></div>',
      "Animatsiya kadrlarini belgilovchi CSS qoidasi qaysi?",
      ["@keyframes", "@media", "@page"],
      0,
      "@keyframes animatsiya bosqichlarini yozadi.",
    ),
    makeIT(
      "css",
      10,
      "CSS Variables (:root) va Dark Mode",
      "20 daq",
      ":root ichida --o'zgaruvchi e'lon qilib, var() bilan ishlatish Dark/Light mavzularini bir qatorda boshqarish imkonini beradi.",
      ["Sintaksis", "Misol", "Afzalligi"],
      [
        [":root", "--accent: #6366F1;", "Global o'zgaruvchi"],
        ["var()", "color: var(--accent);", "Qiymatni chaqirish"],
        ["[data-theme]", "Dark / Light almashish", "Tezkor rejim"],
      ],
      '<style>:root{--c:#F59E0B;} .card{padding:14px;border-left:4px solid var(--c);background:#111520;color:#fff;border-radius:8px;font-family:sans-serif;}</style>\n<div class="card">CSS Variables + Dark Mode</div>',
      "CSS o'zgaruvchisini chaqirish funksiyasi qaysi?",
      ["var()", "get()", "val()"],
      0,
      "var(--nomi) custom property qiymatini oladi.",
    ),
  ],

  python: [
    makeIT(
      "python",
      1,
      "Python kirish va print/input",
      "15 daq",
      "Python o'qilishi juda oson va kuchli dasturlash tili. print() ekranga chiqaradi, input() esa foydalanuvchidan ma'lumot oladi.",
      ["Funksiya", "Vazifasi", "Misol"],
      [
        ["print()", "Natija chiqarish", 'print("Salom Python")'],
        ["input()", "Ma'lumot kiritish", 'ism = input("Ism: ")'],
        ["# izoh", "Kodga tushuntirish", "# Bir qatorli izoh"],
      ],
      'ism = "Akbarali"\nprint("Salom,", ism)\nprint("Python o\'rganishni boshladik!")',
      "Python da ekranga ma'lumot chiqaruvchi funksiya qaysi?",
      ["console.log()", "print()", "echo()"],
      1,
      "print() Python da konsolga chiqaradi.",
    ),
    makeIT(
      "python",
      2,
      "O'zgaruvchilar va ma'lumot turlari",
      "18 daq",
      "Python da o'zgaruvchi turi avtomatik aniqlanadi: str, int, float, bool. type() funksiyasi turni ko'rsatadi.",
      ["Tur", "Misol", "Izoh"],
      [
        ["str", '"Samarqand"', "Matn"],
        ["int / float", "20, 3.14", "Butun va kasr son"],
        ["bool", "True / False", "Bosh harf bilan"],
      ],
      "yosh = 20\nnarx = 19.99\ntalaba = True\nprint(type(yosh), type(narx), type(talaba))",
      "Python da mantiqiy rost qiymati qanday yoziladi?",
      ["true", "True", "TRUE"],
      1,
      "Python da True va False katta harf bilan yoziladi.",
    ),
    makeIT(
      "python",
      3,
      "Shart operatorlari (if/elif/else)",
      "18 daq",
      "Python da bloklar qavslar bilan emas, 4 bo'shliq (indentation) bilan ajratiladi. Qo'shimcha shart elif deb yoziladi.",
      ["Operator", "Vazifasi", "Misol"],
      [
        ["if", "Birinchi shart", "if ball >= 90:"],
        ["elif", "Aks holda agar", "elif ball >= 70:"],
        ["else", "Boshqa holat", "else:"],
      ],
      'ball = 85\nif ball >= 90:\n    print("A\'lo")\nelif ball >= 70:\n    print("Yaxshi")\nelse:\n    print("Qayta urining")',
      "Python da 'else if' o'rniga qaysi kalit so'z ishlatiladi?",
      ["elseif", "elif", "if else"],
      1,
      "Python da qisqartirilgan elif ishlatiladi.",
    ),
    makeIT(
      "python",
      4,
      "Sikllar (for va while)",
      "20 daq",
      "for sikli range() yoki ro'yxatlar bo'ylab, while esa shart True bo'lib turganda takrorlanadi.",
      ["Sikl", "Misol", "Natija"],
      [
        ["for + range", "for i in range(1, 5):", "1, 2, 3, 4"],
        ["while", "while n > 0:", "Shart tugaguncha"],
        ["break", "Siklni to'xtatish", "Darhol chiqish"],
      ],
      'for i in range(1, 5):\n    print("Qadam:", i)',
      "range(1, 4) qaysi sonlarni hosil qiladi?",
      ["1, 2, 3", "1, 2, 3, 4", "0, 1, 2"],
      0,
      "range oxirgi sonni kiritmaydi: 1, 2, 3.",
    ),
    makeIT(
      "python",
      5,
      "Funksiyalar (def, return, lambda)",
      "20 daq",
      "def kalit so'zi bilan funksiya yaratiladi. Bir qatorli nomsiz funksiyalar uchun lambda ishlatiladi.",
      ["Turi", "Misol", "Vazifasi"],
      [
        ["def", "def add(a, b): return a + b", "Oddiy funksiya"],
        ["lambda", "sq = lambda x: x * x", "Qisqa funksiya"],
        ["return", "return natija", "Qiymat qaytarish"],
      ],
      'def salom(ism):\n    return f"Salom, {ism}!"\n\nkvadrat = lambda x: x * x\nprint(salom("Sardor"), kvadrat(6))',
      "Python da funksiya yaratish kalit so'zi qaysi?",
      ["function", "def", "func"],
      1,
      "Python da def kalit so'zi ishlatiladi.",
    ),
    makeIT(
      "python",
      6,
      "Ro'yxatlar va Kortejlar (List/Tuple)",
      "20 daq",
      "List ([]) o'zgaruvchan ro'yxat, Tuple (()) esa o'zgarmas to'plamdir.",
      ["Turi", "Belgi", "O'zgaradimi?"],
      [
        ["List", "[1, 2, 3]", "Ha (append, pop)"],
        ["Tuple", "(1, 2, 3)", "Yo'q (tezroq)"],
        ["Indeks", "arr[0], arr[-1]", "0 dan boshlanadi"],
      ],
      'mevalar = ["Olma", "Banan"]\nmevalar.append("Uzum")\nkoordinata = (41.3, 69.2)\nprint(mevalar, koordinata)',
      "O'zgarmas ro'yxat (Tuple) qaysi qavs bilan yoziladi?",
      ["[ ]", "( )", "{ }"],
      1,
      "Tuple oddiy qavslar ( ) bilan yaratiladi.",
    ),
    makeIT(
      "python",
      7,
      "Lug'atlar va To'plamlar (Dict/Set)",
      "20 daq",
      "Dictionary ({key: val}) kalit-qiymat juftliklarini, Set ({1, 2}) esa faqat takrorlanmas elementlarni saqlaydi.",
      ["Turi", "Misol", "Xususiyati"],
      [
        ["Dict", '{"ism": "Ali"}', "Kalit orqali olish"],
        ["Set", "{1, 2, 3}", "Dublikat bo'lmaydi"],
        [".get()", 'd.get("ism")', "Xavfsiz olish"],
      ],
      'talaba = {"ism": "Dilnoza", "kurs": "Python"}\nraqamlar = {1, 2, 2, 3}\nprint(talaba["ism"], raqamlar)',
      "Takrorlanuvchi elementlarni avtomatik olib tashlaydigan tuzilma qaysi?",
      ["List", "Set", "Tuple"],
      1,
      "Set faqat unikal qiymatlarni saqlaydi.",
    ),
    makeIT(
      "python",
      8,
      "Fayllar va OOP asoslari",
      "22 daq",
      "with open() fayllar bilan xavfsiz ishlaydi, class va __init__ esa obyektga yo'naltirilgan dasturlash asosidir.",
      ["Tushuncha", "Misol", "Vazifasi"],
      [
        ["class", "class Student:", "Qolip yaratish"],
        ["__init__", "def __init__(self, name):", "Konstruktor"],
        ["with open()", 'with open("a.txt") as f:', "Fayl o'qish"],
      ],
      'class Talaba:\n    def __init__(self, ism):\n        self.ism = ism\n    def tanish(self):\n        print("Salom, men", self.ism)\n\nt = Talaba("Akbarali")\nt.tanish()',
      "Python klasslarida konstruktor metodi qanday nomlanadi?",
      ["constructor", "__init__", "start"],
      1,
      "__init__ yangi obyekt yaratilganda ishga tushadi.",
    ),
  ],

  react: [
    makeIT(
      "react",
      1,
      "React kirish va Virtual DOM",
      "18 daq",
      "React — Meta tomonidan yaratilgan UI kutubxonasi. Virtual DOM faqat o'zgargan qismlarni yangilab, yuqori tezlik beradi.",
      ["Tushuncha", "Vazifasi", "Afzalligi"],
      [
        ["Virtual DOM", "Xotiradagi DOM nusxasi", "Tezkor yangilanish"],
        ["Komponent", "Qayta ishlatiluvchi UI", "Modulli kod"],
        ["Declarative", "Holatga qarab UI", "Tushunarli"],
      ],
      "function App() {\n  return <h1>Salom, React JS!</h1>;\n}",
      "React da interfeysni tez yangilovchi mexanizm nima?",
      ["Virtual DOM", "SQL", "FTP"],
      0,
      "Virtual DOM faqat farq qilgan tugunlarni yangilaydi.",
    ),
    makeIT(
      "react",
      2,
      "JSX sintaksisi qoidalari",
      "18 daq",
      "JSX JavaScript ichida HTMLga o'xshash kod yozish imkonini beradi: class o'rniga className, bitta ildiz teg va {} ichida JS ifodalari.",
      ["Qoida", "HTML", "JSX"],
      [
        ["Class", 'class="box"', 'className="box"'],
        ["JS ifoda", "Oddiy matn", "{ism}"],
        ["Yagona ildiz", "Bir nechta teg", "<>...</> Fragment"],
      ],
      'const ism = "Jasur";\nconst element = (\n  <div className="card">\n    <h2>Salom, {ism}!</h2>\n  </div>\n);',
      "JSX da HTML class atributi qanday yoziladi?",
      ["class", "className", "cssClass"],
      1,
      "class JS da band so'z bo'lgani uchun className ishlatiladi.",
    ),
    makeIT(
      "react",
      3,
      "Komponentlar va Props",
      "20 daq",
      "Props orqali ota komponentdan bola komponentga ma'lumot uzatiladi (read-only).",
      ["Tushuncha", "Misol", "Qoida"],
      [
        ["Komponent", "function Card({ title })", "Katta harf bilan"],
        ["Props", '<Card title="JS" />', "Faqat o'qish uchun"],
        ["Destructuring", "({ title, price })", "Toza kod"],
      ],
      "function CourseCard({ title, lessons }) {\n  return <div><h3>{title}</h3><p>{lessons} dars</p></div>;\n}",
      "Ota komponentdan bola komponentga ma'lumot nima orqali uzatiladi?",
      ["Props", "CSS", "SQL"],
      0,
      "Props (Properties) komponentlararo ma'lumot uzatadi.",
    ),
    makeIT(
      "react",
      4,
      "useState Hook bilan holat boshqaruvi",
      "22 daq",
      "useState komponent ichida o'zgaruvchan holat (state) saqlaydi va qiymat o'zgarganda UI ni qayta chizadi.",
      ["Qism", "Misol", "Vazifasi"],
      [
        ["useState(0)", "Boshlang'ich qiymat", "Holat yaratish"],
        ["count", "Joriy qiymat", "Ekranda ko'rsatish"],
        ["setCount", "Yangilovchi funksiya", "Re-render qiladi"],
      ],
      "function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>Son: {count}</button>;\n}",
      "Komponent ichida o'zgaruvchan holat saqlash uchun qaysi Hook ishlatiladi?",
      ["useState", "useLink", "useStyle"],
      0,
      "useState state yaratadi va yangilaydi.",
    ),
    makeIT(
      "react",
      5,
      "Eventlar va Forma boshqaruvi",
      "20 daq",
      "React da onClick, onChange, onSubmit camelCase ko'rinishida yoziladi. Controlled input qiymati state bilan bog'lanadi.",
      ["Event", "Misol", "Vazifasi"],
      [
        ["onClick", "onClick={handleClick}", "Tugma bosilishi"],
        ["onChange", "e => setVal(e.target.value)", "Input o'zgarishi"],
        ["onSubmit", "e.preventDefault()", "Forma yuborish"],
      ],
      'function FormDemo() {\n  const [name, setName] = useState("");\n  return <input value={name} onChange={e => setName(e.target.value)} />;\n}',
      "React da click hodisasi qanday yoziladi?",
      ["onclick", "onClick", "on-click"],
      1,
      "React eventlari camelCase (onClick) formatida yoziladi.",
    ),
    makeIT(
      "react",
      6,
      "Ro'yxatlarni map() bilan chiqarish va Keys",
      "20 daq",
      "Massiv elementlari .map() bilan render qilinadi va har bir elementga unikal key atributi berilishi shart.",
      ["Tushuncha", "Misol", "Sababi"],
      [
        [".map()", "items.map(item => ...)", "Har elementni UI qilish"],
        ["key", "key={item.id}", "React tezkor farqlashi uchun"],
        ["Unikal ID", "Indexdan afzal", "Tartib o'zgarsa xatosiz"],
      ],
      'const skills = ["HTML", "CSS", "JS", "React"];\nconst list = skills.map(s => <li key={s}>{s}</li>);',
      "Ro'yxat elementlarini chiqarishda har bir elementga qaysi atribut majburiy?",
      ["key", "alt", "src"],
      0,
      "key React ga elementlarni samarali kuzatishga yordam beradi.",
    ),
    makeIT(
      "react",
      7,
      "useEffect Hook va Lifecycle",
      "22 daq",
      "useEffect tashqi amallar (title o'zgartirish, saqlash, kuzatish) uchun ishlatiladi. Dependency array [] qachon ishlashini boshqaradi.",
      ["Dependency", "Qachon ishlaydi", "Misol"],
      [
        ["[]", "Faqat 1 marta (mount)", "Boshlang'ich yuklash"],
        ["[count]", "count o'zgarganda", "Holatga bog'liq"],
        ["Cleanup", "return () => ...", "Tozalash"],
      ],
      'useEffect(() => {\n  document.title = "IlmCode React";\n}, []);',
      "useEffect faqat komponent birinchi marta yuklanganda ishlashi uchun 2-argument nima bo'ladi?",
      ["[]", "null", "0"],
      0,
      "Bo'sh massiv [] faqat mount bosqichida 1 marta ishlaydi.",
    ),
    makeIT(
      "react",
      8,
      "React Router va SPA arxitekturasi",
      "22 daq",
      "Single Page Application (SPA) sahifani qayta yuklamasdan URL va komponentlarni almashtiradi: BrowserRouter, Routes, Route, Link.",
      ["Komponent", "Vazifasi", "Misol"],
      [
        ["<Link>", "Reloadsiz o'tish", '<Link to="/courses">'],
        [
          "<Route>",
          "Yo'l va komponent",
          '<Route path="/" element={<Home />} />',
        ],
        ["SPA", "Tezkor navigatsiya", "Zamonaviy veb-ilova"],
      ],
      '<Routes>\n  <Route path="/" element={<Home />} />\n  <Route path="/courses" element={<Courses />} />\n</Routes>',
      "React Router da sahifani qayta yuklamasdan o'tish uchun qaysi komponent ishlatiladi?",
      ["<Link>", "<a href>", "<br>"],
      0,
      "<Link> SPA rejimida reloadsiz navigatsiya qiladi.",
    ),
  ],

  en: [
    makeLang(
      "en",
      1,
      "Alifbo, talaffuz va To Be fe'li",
      "15 daq",
      "Ingliz tilida To Be (am, is, are) 'bo'lmoq' ma'nosini beradi va ism, kasb, holatni aytishda eng asosiy poydevordir.",
      ["Olmosh", "To Be", "Misol"],
      [
        ["I", "am", "I am a developer."],
        ["He / She / It", "is", "She is a designer."],
        ["You / We / They", "are", "We are ready."],
      ],
      [
        ["Hello! I am Akbarali.", "Salom! Men Akbaraliman."],
        ["She is a Senior Mentor.", "U Senior Mentor."],
        ["We are from Uzbekistan.", "Biz O'zbekistondanmiz."],
      ],
      [
        ["I am", "Men ...man"],
        ["Developer", "Dasturchi"],
        ["Ready", "Tayyor"],
        ["Welcome", "Xush kelibsiz"],
      ],
      "Quyidagilardan qaysi biri to'g'ri tuzilgan?",
      ["They is students.", "They are students.", "They am students."],
      1,
      "Ko'plik olmoshlari (They) bilan are ishlatiladi.",
    ),
    makeLang(
      "en",
      2,
      "Present Simple va kundalik odatlar",
      "18 daq",
      "Present Simple har kuni takrorlanadigan odatlar va faktlar uchun ishlatiladi. He/She/It da fe'lga -s/-es qo'shiladi.",
      ["Shakl", "Formula", "Misol"],
      [
        ["Darak", "V / V+s", "He codes every day."],
        ["Inkor", "do/does + not + V", "I do not smoke."],
        ["So'roq", "Do/Does + S + V?", "Do you learn English?"],
      ],
      [
        [
          "I study English every morning.",
          "Men har tong ingliz tilini o'rganaman.",
        ],
        ["She writes clean code.", "U toza kod yozadi."],
        ["Do you work remotely?", "Siz masofadan ishlaysizmi?"],
      ],
      [
        ["Every day", "Har kuni"],
        ["Study", "O'qimoq / o'rganmoq"],
        ["Always", "Har doim"],
        ["Habit", "Odat"],
      ],
      "Present Simple da 'She' bilan qaysi shakl to'g'ri?",
      ["She work", "She works", "She working"],
      1,
      "3-shaxs birlikda fe'lga -s qo'shiladi.",
    ),
    makeLang(
      "en",
      3,
      "Present Continuous va hozirgi jarayon",
      "18 daq",
      "Aynan hozir sodir bo'layotgan harakatlar uchun am/is/are + V-ing ishlatiladi.",
      ["Olmosh", "Formula", "Misol"],
      [
        ["I", "am + V-ing", "I am reading now."],
        ["He/She", "is + V-ing", "He is building an app."],
        ["We/They", "are + V-ing", "They are talking."],
      ],
      [
        [
          "I am learning JavaScript right now.",
          "Men hozir JavaScript o'rganyapman.",
        ],
        ["What are you doing?", "Nima qilyapsiz?"],
      ],
      [
        ["Right now", "Aynan hozir"],
        ["Building", "Quryapti"],
        ["Listening", "Tinglayapti"],
      ],
      "Hozir davom etayotgan ishni qaysi gap ifodalaydi?",
      ["I code.", "I am coding now.", "I coded."],
      1,
      "am/is/are + V-ing hozirgi jarayonni bildiradi.",
    ),
    makeLang(
      "en",
      4,
      "Past Simple (to'g'ri va noto'g'ri fe'llar)",
      "20 daq",
      "O'tgan zamonda tugagan harakatlar: to'g'ri fe'llarga -ed, noto'g'ri fe'llarning 2-shakli (go -> went) ishlatiladi.",
      ["Turi", "Hozirgi", "O'tgan (V2)"],
      [
        ["To'g'ri", "work / finish", "worked / finished"],
        ["Noto'g'ri", "go / write", "went / wrote"],
        ["Inkor", "did not + V1", "I did not go."],
      ],
      [
        ["I finished the course yesterday.", "Men kecha kursni tugatdim."],
        ["We went to Samarkand.", "Biz Samarqandga bordik."],
      ],
      [
        ["Yesterday", "Kecha"],
        ["Finished", "Tugatdi"],
        ["Went", "Bordi"],
        ["Wrote", "Yozdi"],
      ],
      "'go' fe'lining o'tgan zamon (Past Simple) shakli qaysi?",
      ["goed", "went", "gone"],
      1,
      "go noto'g'ri fe'l bo'lib, V2 shakli went.",
    ),
    makeLang(
      "en",
      5,
      "Future Forms (Will vs Going to)",
      "18 daq",
      "Will kutilmagan qaror va va'dalar uchun, be going to esa oldindan rejalashtirilgan ishlar uchun ishlatiladi.",
      ["Shakl", "Qachon ishlatiladi", "Misol"],
      [
        ["will + V", "Tez qaror / va'da", "I will help you."],
        ["going to + V", "Oldindan reja", "I am going to learn Python."],
      ],
      [
        ["I will call you tomorrow.", "Ertaga sizga qo'ng'iroq qilaman."],
        [
          "She is going to become a Senior Dev.",
          "U Senior dasturchi bo'lmoqchi.",
        ],
      ],
      [
        ["Tomorrow", "Ertaga"],
        ["Plan", "Reja"],
        ["Promise", "Va'da"],
      ],
      "Oldindan tuzilgan aniq reja uchun qaysi shakl qulay?",
      ["going to", "did", "was"],
      0,
      "be going to oldindan rejalashtirilgan maqsadni bildiradi.",
    ),
    makeLang(
      "en",
      6,
      "Present Perfect va tajriba",
      "20 daq",
      "have/has + V3 o'tgan zamonda boshlanib natijasi hozirga bog'liq bo'lgan ishlar va hayotiy tajribani bildiradi.",
      ["Olmosh", "Formula", "Misol"],
      [
        ["I/You/We/They", "have + V3", "I have built 5 sites."],
        ["He/She/It", "has + V3", "She has visited Paris."],
      ],
      [
        ["Have you ever used React?", "Siz hech React ishlatganmisiz?"],
        [
          "I have already completed Lesson 5.",
          "Men 5-darsni allaqachon tugatdim.",
        ],
      ],
      [
        ["Already", "Allaqachon"],
        ["Ever", "Hech qachon (so'roqda)"],
        ["Experience", "Tajriba"],
      ],
      "Present Perfect formulasi qaysi?",
      ["have/has + V3", "did + V1", "is + V-ing"],
      0,
      "Present Perfect have/has + Past Participle (V3) bilan yasaladi.",
    ),
    makeLang(
      "en",
      7,
      "Modal fe'llar (Can, Must, Should, Might)",
      "18 daq",
      "Modal fe'llar qobiliyat (can), majburiyat (must), maslahat (should) va ehtimollikni (might) bildiradi.",
      ["Modal", "Ma'nosi", "Misol"],
      [
        ["can", "Qobiliyat", "I can speak English."],
        ["should", "Maslahat", "You should practice daily."],
        ["must", "Qat'iy majburiyat", "We must test the code."],
      ],
      [
        [
          "You should read documentation daily.",
          "Siz har kuni hujjatlarni o'qishingiz kerak.",
        ],
        ["Can you explain this?", "Buni tushuntira olasizmi?"],
      ],
      [
        ["Should", "Maslahat (kerak)"],
        ["Must", "Majburiyat"],
        ["Might", "Ehtimol"],
      ],
      "Maslahat berish uchun qaysi modal fe'l ishlatiladi?",
      ["should", "did", "am"],
      0,
      "should eng keng tarqalgan maslahat modal fe'lidir.",
    ),
    makeLang(
      "en",
      8,
      "Conditionals (0, 1, 2-tur shart gaplar)",
      "20 daq",
      "Shart gaplar sabab va natijani bog'laydi: 1-tur (real kelajak), 2-tur (xayoliy holat).",
      ["Tur", "Formula", "Misol"],
      [
        ["Zero", "If + Present, Present", "If you heat ice, it melts."],
        ["First", "If + Present, will + V", "If you study, you will succeed."],
        ["Second", "If + Past, would + V", "If I had time, I would travel."],
      ],
      [
        [
          "If you practice every day, you will become fluent.",
          "Har kuni mashq qilsangiz, ravon gapirasiz.",
        ],
      ],
      [
        ["If", "Agar"],
        ["Succeed", "Muvaffaqiyat qozonmoq"],
        ["Fluent", "Ravon"],
      ],
      "1-tur (First Conditional) da asosiy qismda nima ishlatiladi?",
      ["will + V", "did + V", "was + V"],
      0,
      "First Conditional: If + Present Simple, will + V.",
    ),
    makeLang(
      "en",
      9,
      "IELTS/CEFR Essay va Formal Email",
      "22 daq",
      "Rasmiy xat va insholarda aniq tuzilma (Introduction, Body, Conclusion) va bog'lovchi so'zlar (However, Furthermore) muhim.",
      ["Qism", "Iboralar", "Vazifasi"],
      [
        ["Boshlash", "Dear Sir/Madam,", "Rasmiy murojaat"],
        ["Bog'lash", "Furthermore, However", "Fikrni ulash"],
        ["Yakunlash", "Kind regards,", "Xayrlashish"],
      ],
      [
        [
          "I am writing to apply for the Frontend position.",
          "Frontend lavozimiga ariza topshirish uchun yozyapman.",
        ],
        ["Looking forward to your reply.", "Javobingizni kutib qolaman."],
      ],
      [
        ["Furthermore", "Bundan tashqari"],
        ["However", "Biroq"],
        ["Kind regards", "Hurmat bilan"],
      ],
      "Rasmiy emailni yakunlash uchun qaysi ibora mos?",
      ["See ya!", "Kind regards,", "Yo!"],
      1,
      "Kind regards rasmiy yozishmalar uchun standart yakundir.",
    ),
    makeLang(
      "en",
      10,
      "Kundalik va IT Speaking iboralari",
      "18 daq",
      "Zamonaviy muloqot va IT jamoalarida eng ko'p ishlatiladigan jonli iboralar va idiomalar.",
      ["Ibora", "Ma'nosi", "Kontekst"],
      [
        ["Piece of cake", "Juda oson", "Kundalik suhbat"],
        ["On the same page", "Bir xil fikrda", "Jamoaviy ish"],
        ["Deploy to production", "Loyihani ishga tushirish", "IT suhbat"],
      ],
      [
        [
          "Let's make sure we are on the same page.",
          "Bir xil fikrda ekanligimizga ishonch hosil qilaylik.",
        ],
        ["This task was a piece of cake.", "Bu vazifa juda oson bo'ldi."],
      ],
      [
        ["Piece of cake", "Juda oson"],
        ["Deadline", "Oxirgi muddat"],
        ["Feedback", "Fikr-mulohaza"],
      ],
      "'Piece of cake' idiomasi nimani anglatadi?",
      ["Juda qiyin", "Juda oson", "Shirinlik"],
      1,
      "Piece of cake — juda oson ish degan ma'noni beradi.",
    ),
  ],

  ru: [
    makeLang(
      "ru",
      1,
      "Kirill alifbosi, talaffuz va urg'u",
      "15 daq",
      "Rus tilida 33 ta harf bor. Urg'usiz 'о' harfi ko'pincha 'а' kabi talaffuz qilinadi (masalan: молоко -> малако).",
      ["Qoida", "Misol", "Talaffuzi"],
      [
        ["Urg'usiz 'о'", "хорошо", "xarasho"],
        ["Й / Ё", "мой / всё", "yumshoq tovush"],
        ["Ь (Yumshatish)", "день", "yumshoq n"],
      ],
      [
        ["Доброе утро!", "Xayrli tong!"],
        ["Спасибо большое!", "Katta rahmat!"],
      ],
      [
        ["Спасибо", "Rahmat"],
        ["Пожалуйста", "Marhamat / Arzimaydi"],
        ["Хорошо", "Yaxshi"],
      ],
      "Rus alifbosida nechta harf mavjud?",
      ["26 ta", "33 ta", "29 ta"],
      1,
      "Rus kirill alifbosida 33 ta harf bor.",
    ),
    makeLang(
      "ru",
      2,
      "Salomlashish va tanishish",
      "16 daq",
      "Rasmiy (Вы) va do'stona (ты) murojaat shakllari rus tili madaniyatida juda muhim.",
      ["Vaziyat", "Ruscha", "O'zbekcha"],
      [
        ["Rasmiy", "Здравствуйте!", "Assalomu alaykum!"],
        ["Do'stona", "Привет!", "Salom!"],
        ["Tanishish", "Меня зовут...", "Mening ismim..."],
      ],
      [
        [
          "Здравствуйте! Как ваши дела?",
          "Assalomu alaykum! Ishlaringiz qalay?",
        ],
        ["Очень приятно познакомиться!", "Tanishganimdan juda xursandman!"],
      ],
      [
        ["Здравствуйте", "Salom (rasmiy)"],
        ["Меня зовут", "Mening ismim"],
        ["До свидания", "Xayr"],
      ],
      "Rasmiy murojaatda qaysi salomlashish ishlatiladi?",
      ["Привет", "Здравствуйте", "Пока"],
      1,
      "Здравствуйте rasmiy va hurmatli salomlashishdir.",
    ),
    makeLang(
      "ru",
      3,
      "Otlarning jinsi (Род) va ko'plik",
      "20 daq",
      "Rus tilida otlar 3 jinsga bo'linadi: Мужской (undosh), Женский (-а/-я), Средний (-о/-е).",
      ["Jins", "Qo'shimcha", "Misol"],
      [
        ["Мужской", "undosh / -й", "стол, код"],
        ["Женский", "-а / -я", "книга, работа"],
        ["Средний", "-о / -е", "окно, море"],
      ],
      [
        ["Это новый компьютер.", "Bu yangi kompyuter."],
        ["Это интересная книга.", "Bu qiziqarli kitob."],
      ],
      [
        ["Книга", "Kitob (ж.р.)"],
        ["Окно", "Deraza (ср.р.)"],
        ["Город", "Shahar (м.р.)"],
      ],
      "'Окно' so'zi qaysi jinsga tegishli?",
      ["Мужской", "Женский", "Средний"],
      2,
      "-о bilan tugagan otlar Средний род hisoblanadi.",
    ),
    makeLang(
      "ru",
      4,
      "Kelishiklar (1-qism: Им., Род., Дат.)",
      "22 daq",
      "Именительный (Kim? Nima?), Родительный (Kimning? Yo'q - нет), Дательный (Kimga?).",
      ["Kelishik", "Savoli", "Misol"],
      [
        ["Именительный", "Кто? Что?", "Это друг."],
        ["Родительный", "Кого? Чего?", "У меня нет времени."],
        ["Дательный", "Кому? Чему?", "Я помогаю другу."],
      ],
      [
        ["У меня есть вопрос.", "Menda savol bor."],
        ["Я пишу письмо другу.", "Do'stimga xat yozyapman."],
      ],
      [
        ["Время", "Vaqt"],
        ["Друг", "Do'st"],
        ["Вопрос", "Savol"],
      ],
      "'Kimga?' (Кому?) savoliga qaysi kelishik javob beradi?",
      ["Дательный", "Именительный", "Родительный"],
      0,
      "Дательный падеж 'Кому? Чему?' savoliga javob beradi.",
    ),
    makeLang(
      "ru",
      5,
      "Kelishiklar (2-qism: Вин., Твор., Пред.)",
      "22 daq",
      "Винительный (Kimni? Nimani?), Творительный (Kim bilan? - с), Предложный (Qayerda? Haqida - в/на/о).",
      ["Kelishik", "Savoli", "Misol"],
      [
        ["Винительный", "Кого? Что?", "Я читаю книгу."],
        ["Творительный", "Кем? Чем?", "Я работаю программистом."],
        ["Предложный", "Где? О чём?", "Я живу в Самарканде."],
      ],
      [
        ["Я изучаю русский язык.", "Men rus tilini o'rganyapman."],
        ["Мы говорим о проекте.", "Biz loyiha haqida gaplashyapmiz."],
      ],
      [
        ["Язык", "Til"],
        ["Проект", "Loyiha"],
        ["С другом", "Do'st bilan"],
      ],
      "Joyni bildiruvchi 'в Самарканде' qaysi kelishikda?",
      ["Предложный", "Винительный", "Именительный"],
      0,
      "Предложный падеж qayerda (Где?) savoliga javob beradi.",
    ),
    makeLang(
      "ru",
      6,
      "Fe'llarning zamonlari va tuslanishi",
      "20 daq",
      "Rus tilida 3 ta zamon bor: Настоящее (hozirgi), Прошедшее (-л/-ла/-ли), Будущее (буду + infinitiv).",
      ["Zamon", "Misol (работать)", "Tarjima"],
      [
        ["Hozirgi", "Я работаю", "Men ishlayapman"],
        ["O'tgan", "Я работал(а)", "Men ishladim"],
        ["Kelasi", "Я буду работать", "Men ishlayman"],
      ],
      [
        ["Я учусь программированию.", "Men dasturlashni o'rganyapman."],
        ["Завтра мы будем отдыхать.", "Ertaga dam olamiz."],
      ],
      [
        ["Работать", "Ishlamoq"],
        ["Учиться", "O'qimoq"],
        ["Завтра", "Ertaga"],
      ],
      "O'tgan zamon fe'li qaysi qo'shimcha bilan yasaladi?",
      ["-л / -ла / -ли", "-ю / -ешь", "буду"],
      0,
      "Прошедшее время -л/-ла/-ло/-ли qo'shimchalari bilan yasaladi.",
    ),
    makeLang(
      "ru",
      7,
      "Sifatlar va Sonlar",
      "18 daq",
      "Sifatlar otning jinsiga moslashadi: новый (м.р.), новая (ж.р.), новое (ср.р.), новые (ко'plik).",
      ["Jins", "Sifat (yangi)", "Misol"],
      [
        ["Мужской", "новый", "новый курс"],
        ["Женский", "новая", "новая идея"],
        ["Средний", "новое", "новое слово"],
      ],
      [
        ["Один, два, три, четыре, пять.", "Bir, ikki, uch, to'rt, besh."],
        ["Это очень хороший результат.", "Bu juda yaxshi natija."],
      ],
      [
        ["Новый", "Yangi"],
        ["Хороший", "Yaxshi"],
        ["Результат", "Natija"],
      ],
      "Ayol jinsidagi ot (книга) bilan qaysi sifat to'g'ri?",
      ["новый книга", "новая книга", "новое книга"],
      1,
      "Женский род uchun -ая qo'shimchasi ishlatiladi.",
    ),
    makeLang(
      "ru",
      8,
      "Ish va kundalik hayotda muloqot",
      "18 daq",
      "Ofisda, do'konda va kundalik suhbatlarda eng kerakli tayyor dialog iboralari.",
      ["Vaziyat", "Ibora", "Tarjima"],
      [
        ["Yordam", "Можете помочь?", "Yordam bera olasizmi?"],
        ["Narx", "Сколько это стоит?", "Bu qancha turadi?"],
        ["Ish", "Когда дедлайн?", "Muddat qachon?"],
      ],
      [
        [
          "Извините, как пройти к метро?",
          "Kechirasiz, metroga qanday borsa bo'ladi?",
        ],
        ["Давайте обсудим задачу.", "Keling, vazifani muhokama qilaylik."],
      ],
      [
        ["Помочь", "Yordam bermoq"],
        ["Сколько стоит", "Qancha turadi"],
        ["Задача", "Vazifa"],
      ],
      "'Bu qancha turadi?' rus tilida qanday aytiladi?",
      ["Как дела?", "Сколько это стоит?", "Где вы?"],
      1,
      "Сколько это стоит? narx so'rash uchun ishlatiladi.",
    ),
  ],

  de: [
    makeLang(
      "de",
      1,
      "Nemis alifbosi, Umlaut va o'qish",
      "15 daq",
      "Nemis tilida ä, ö, ü umlautlari va ß (Eszett = ss) mavjud. 'ei' -> ay, 'ie' -> uzun i, 'sch' -> sh deb o'qiladi.",
      ["Harf birikmasi", "O'qilishi", "Misol"],
      [
        ["ei / ie", "ay / uzun i", "mein (mayn), wie (vi)"],
        ["sch / ch", "sh / x", "Schule, Buch"],
        ["ß", "ss", "Straße (ko'cha)"],
      ],
      [
        ["Guten Tag! Willkommen!", "Xayrli kun! Xush kelibsiz!"],
        ["Ich lerne Deutsch.", "Men nemis tilini o'rganyapman."],
      ],
      [
        ["Guten Tag", "Xayrli kun"],
        ["Danke schön", "Katta rahmat"],
        ["Schule", "Maktab"],
      ],
      "Nemis tilida 'ei' harf birikmasi qanday o'qiladi?",
      ["ey", "ay", "i"],
      1,
      "'ei' har doim 'ay' (masalan, mein -> mayn) deb o'qiladi.",
    ),
    makeLang(
      "de",
      2,
      "Artikllar tizimi (der, die, das)",
      "20 daq",
      "Nemis tilida barcha otlar katta harf bilan yoziladi va artiklga ega: der (erkak), die (ayol/ko'plik), das (neytral).",
      ["Jins", "Aniq", "Noaniq"],
      [
        ["Maskulin", "der Mann", "ein Mann"],
        ["Feminin", "die Frau", "eine Frau"],
        ["Neutrum", "das Buch", "ein Buch"],
      ],
      [
        ["Das ist ein Computer.", "Bu kompyuter."],
        ["Die Sprache ist schön.", "Bu til chiroyli."],
      ],
      [
        ["der Tisch", "Stol"],
        ["die Stadt", "Shahar"],
        ["das Haus", "Uy"],
      ],
      "Nemis tilida ayol jinsi (Feminin) aniq artikli qaysi?",
      ["der", "die", "das"],
      1,
      "die ayol jinsi va barcha ko'plik otlar uchun ishlatiladi.",
    ),
    makeLang(
      "de",
      3,
      "Sein va Haben fe'llari",
      "18 daq",
      "sein (bo'lmoq) va haben (ega bo'lmoq) nemis tilidagi eng muhim ikki fe'ldir.",
      ["Olmosh", "sein", "haben"],
      [
        ["ich", "bin", "habe"],
        ["du", "bist", "hast"],
        ["er/sie/es", "ist", "hat"],
        ["wir/sie", "sind", "haben"],
      ],
      [
        ["Ich bin Entwickler.", "Men dasturchiman."],
        ["Wir haben viel Zeit.", "Bizda ko'p vaqt bor."],
      ],
      [
        ["ich bin", "men ...man"],
        ["ich habe", "menda bor"],
        ["Zeit", "Vaqt"],
      ],
      "'ich' olmoshi bilan 'sein' fe'lining shakli qaysi?",
      ["ist", "bin", "sind"],
      1,
      "ich bin — men ...man.",
    ),
    makeLang(
      "de",
      4,
      "Präsens va V2 so'z tartibi",
      "20 daq",
      "Darak gapda tuslangan fe'l har doim 2-o'rinda (V2 qoidasi) turadi.",
      ["Olmosh", "lernen", "Qo'shimcha"],
      [
        ["ich", "lerne", "-e"],
        ["du", "lernst", "-st"],
        ["er/sie", "lernt", "-t"],
        ["wir", "lernen", "-en"],
      ],
      [
        ["Heute lerne ich Grammatik.", "Bugun men grammatika o'rganyapman."],
        ["Er arbeitet in Berlin.", "U Berlinda ishlaydi."],
      ],
      [
        ["Heute", "Bugun"],
        ["arbeiten", "ishlamoq"],
        ["lernen", "o'rganmoq"],
      ],
      "Nemis tilida darak gapda asosiy fe'l nechanchi o'rinda turadi?",
      ["1-o'rinda", "2-o'rinda (V2)", "Oxirida"],
      1,
      "V2 qoidasiga ko'ra fe'l 2-pozitsiyada keladi.",
    ),
    makeLang(
      "de",
      5,
      "Nominativ va Akkusativ kelishiklari",
      "20 daq",
      "Akkusativ (Kimni? Nimani?) da faqat erkak jinsi (der -> den, ein -> einen) o'zgaradi.",
      ["Jins", "Nominativ", "Akkusativ"],
      [
        ["Maskulin", "der / ein", "den / einen"],
        ["Feminin", "die / eine", "die / eine"],
        ["Neutrum", "das / ein", "das / ein"],
      ],
      [
        ["Ich kaufe einen Laptop.", "Men noutbuk sotib olyapman."],
        ["Ich sehe den Lehrer.", "Men o'qituvchini ko'ryapman."],
      ],
      [
        ["kaufen", "sotib olmoq"],
        ["sehen", "ko'rmoq"],
        ["einen", "bir (Akk. m.)"],
      ],
      "Akkusativ kelishigida 'der' artikli nimaga o'zgaradi?",
      ["dem", "den", "des"],
      1,
      "Akkusativda der -> den ga aylanadi.",
    ),
    makeLang(
      "de",
      6,
      "Dativ kelishigi va predloglar",
      "20 daq",
      "Dativ (Kimga? Qayerda?) artikllari: der->dem, die->der, das->dem. Predloglar: mit, nach, bei, von, zu.",
      ["Jins", "Nominativ", "Dativ"],
      [
        ["Maskulin", "der", "dem"],
        ["Feminin", "die", "der"],
        ["Neutrum", "das", "dem"],
      ],
      [
        ["Ich helfe dem Freund.", "Men do'stimga yordam beryapman."],
        ["Ich fahre mit dem Bus.", "Men avtobusda ketyapman."],
      ],
      [
        ["mit", "bilan"],
        ["helfen", "yordam bermoq"],
        ["Freund", "Do'st"],
      ],
      "Dativ kelishigida 'die' (birlik) artikli qanday o'zgaradi?",
      ["der", "den", "das"],
      0,
      "Dativda birlik die -> der bo'ladi.",
    ),
    makeLang(
      "de",
      7,
      "Modal fe'llar (können, müssen, wollen)",
      "18 daq",
      "Modal fe'l 2-o'rinda tuslanadi, asosiy fe'l esa gap oxirida infinitiv shaklida turadi.",
      ["Modal", "Ma'nosi", "Misol"],
      [
        ["können", "qila olmoq", "Ich kann gut coden."],
        ["müssen", "majbur bo'lmoq", "Wir müssen üben."],
        ["möchten", "xohlamoq", "Ich möchte Kaffee."],
      ],
      [
        ["Ich kann Deutsch sprechen.", "Men nemischa gapira olaman."],
        ["Ich möchte einen Tee trinken.", "Men choy ichmoqchiman."],
      ],
      [
        ["können", "qila olmoq"],
        ["müssen", "kerak / majbur"],
        ["möchten", "xohlamoq"],
      ],
      "Modal fe'lli gapda asosiy fe'l qayerda joylashadi?",
      ["1-o'rinda", "Gap oxirida", "2-o'rinda"],
      1,
      "Asosiy fe'l gapning eng oxirida infinitiv holda keladi.",
    ),
    makeLang(
      "de",
      8,
      "Perfekt (o'tgan zamon) va dialoglar",
      "20 daq",
      "Og'zaki nutqda o'tgan zamon haben/sein + Partizip II (ge-...-t / ge-...-en) bilan yasaladi.",
      ["Yordamchi", "Qachon", "Misol"],
      [
        ["haben", "Ko'pchilik fe'llar", "Ich habe gelernt."],
        ["sein", "Harakat / o'zgarish", "Ich bin gefahren."],
      ],
      [
        ["Was hast du gestern gemacht?", "Kecha nima qilding?"],
        ["Ich habe ein Projekt gebaut.", "Men loyiha qurdim."],
      ],
      [
        ["gestern", "kecha"],
        ["gemacht", "qildi"],
        ["gefahren", "bordi (transportda)"],
      ],
      "Perfekt zamoni qaysi yordamchi fe'llar bilan yasaladi?",
      ["haben / sein", "werden", "wollen"],
      0,
      "Perfekt haben yoki sein + Partizip II bilan tuziladi.",
    ),
  ],

  fr: [
    makeLang(
      "fr",
      1,
      "Fransuz alifbosi, aksentlar va talaffuz",
      "15 daq",
      "Fransuz tilida aksentlar (é, è, ê, ç) talaffuzni o'zgartiradi. So'z oxiridagi s, t, d, x harflari odatda o'qilmaydi.",
      ["Belgi", "Talaffuzi", "Misol"],
      [
        ["é / è", "yopiq e / ochiq e", "café, mère"],
        ["ç", "s tovushi", "français"],
        ["ou / au", "u / o", "bonjour, beaucoup"],
      ],
      [
        ["Bonjour! Comment allez-vous?", "Salom! Qalaysiz?"],
        ["Merci beaucoup!", "Katta rahmat!"],
      ],
      [
        ["Bonjour", "Xayrli kun / Salom"],
        ["Merci", "Rahmat"],
        ["Français", "Fransuz tili"],
      ],
      "Fransuz tilida 'ç' (C cédille) harfi qanday o'qiladi?",
      ["k", "s", "sh"],
      1,
      "ç har doim 's' tovushini beradi (masalan, français).",
    ),
    makeLang(
      "fr",
      2,
      "Salomlashish va Se présenter",
      "16 daq",
      "O'zini tanishtirish uchun Je m'appelle..., J'habite à... va Je suis... iboralari ishlatiladi.",
      ["Ibora", "Tarjima", "Misol"],
      [
        ["Je m'appelle...", "Mening ismim...", "Je m'appelle Kamola."],
        ["J'habite à...", "Men ...da yashayman", "J'habite à Samarcande."],
        ["Enchanté(e)", "Tanishganimdan xursandman", "Xushmuomala"],
      ],
      [
        ["Salut! Je m'appelle Akbarali.", "Salom! Mening ismim Akbarali."],
        ["Ravi de vous rencontrer!", "Siz bilan tanishganimdan mamnunman!"],
      ],
      [
        ["Je m'appelle", "Mening ismim"],
        ["Enchanté", "Xursandman"],
        ["Au revoir", "Xayr"],
      ],
      "'Mening ismim...' fransuz tilida qanday aytiladi?",
      ["Je m'appelle...", "J'habite...", "Merci..."],
      0,
      "Je m'appelle — mening ismim.",
    ),
    makeLang(
      "fr",
      3,
      "Artikllar (le, la, les, un, une, des)",
      "18 daq",
      "Fransuz tilida 2 ta jins bor: erkak (le / un) va ayol (la / une). Ko'plikda les / des ishlatiladi.",
      ["Jins", "Aniq", "Noaniq"],
      [
        ["Erkak (m.)", "le livre", "un livre"],
        ["Ayol (f.)", "la table", "une table"],
        ["Ko'plik", "les livres", "des livres"],
      ],
      [
        ["C'est un bon livre.", "Bu yaxshi kitob."],
        ["La langue française est belle.", "Fransuz tili go'zal."],
      ],
      [
        ["le livre", "kitob"],
        ["la ville", "shahar"],
        ["les amis", "do'stlar"],
      ],
      "Ayol jinsi uchun noaniq artikl qaysi?",
      ["un", "une", "des"],
      1,
      "une ayol jinsi birlik noaniq artiklidir.",
    ),
    makeLang(
      "fr",
      4,
      "Être va Avoir fe'llari",
      "20 daq",
      "Être (bo'lmoq) va Avoir (ega bo'lmoq) fransuz grammatikasining asosiy ustunlaridir.",
      ["Olmosh", "Être", "Avoir"],
      [
        ["Je", "suis", "ai (J'ai)"],
        ["Tu", "es", "as"],
        ["Il / Elle", "est", "a"],
        ["Nous", "sommes", "avons"],
      ],
      [
        ["Je suis étudiant.", "Men talabaman."],
        ["J'ai vingt ans.", "Men 20 yoshdaman."],
      ],
      [
        ["Je suis", "Men ...man"],
        ["J'ai", "Menda bor"],
        ["Étudiant", "Talaba"],
      ],
      "Fransuz tilida yoshni aytishda qaysi fe'l ishlatiladi?",
      ["Être", "Avoir", "Aller"],
      1,
      "Yoshni aytishda Avoir ishlatiladi: J'ai 20 ans.",
    ),
    makeLang(
      "fr",
      5,
      "-ER guruhli fe'llar (Présent)",
      "18 daq",
      "Fransuz fe'llarining 90% qismi -er bilan tugaydi (parler, aimer, travailler) va bir xil qoida bilan tuslanadi.",
      ["Olmosh", "parler", "Qo'shimcha"],
      [
        ["Je", "parle", "-e"],
        ["Tu", "parles", "-es"],
        ["Il/Elle", "parle", "-e"],
        ["Nous", "parlons", "-ons"],
      ],
      [
        [
          "Je parle français et anglais.",
          "Men fransuz va ingliz tillarida gapiraman.",
        ],
        ["Nous travaillons ensemble.", "Biz birga ishlaymiz."],
      ],
      [
        ["Parler", "Gapirmoq"],
        ["Aimer", "Yaxshi ko'rmoq"],
        ["Travailler", "Ishlamoq"],
      ],
      "'Nous' bilan 'parler' fe'li qanday tuslanadi?",
      ["parle", "parlons", "parlez"],
      1,
      "Nous uchun -ons qo'shimchasi qo'shiladi.",
    ),
    makeLang(
      "fr",
      6,
      "Inkor (ne... pas) va so'roq shakllari",
      "18 daq",
      "Inkor gap yasashda fe'l ne va pas orasiga olinadi. So'roq uchun Est-ce que...? juda qulay.",
      ["Shakl", "Formula", "Misol"],
      [
        ["Inkor", "ne + fe'l + pas", "Je ne comprends pas."],
        ["So'roq", "Est-ce que + gap?", "Est-ce que tu aimes?"],
      ],
      [
        ["Je ne parle pas vite.", "Men tez gapirmayman."],
        ["Est-ce que vous habitez ici?", "Siz shu yerda yashaysizmi?"],
      ],
      [
        ["ne... pas", "emas (inkor)"],
        ["Comprendre", "Tushunmoq"],
        ["Ici", "Bu yerda"],
      ],
      "Fransuz tilida inkor gap qaysi juftlik bilan yasaladi?",
      ["ne... pas", "no... yes", "de... la"],
      0,
      "Fe'l oldidan ne, keyinidan pas qo'yiladi.",
    ),
    makeLang(
      "fr",
      7,
      "Passé Composé va Futur Proche",
      "20 daq",
      "Passé Composé (o'tgan) avoir/être + participe passé bilan, Futur Proche (yaqin kelajak) aller + infinitiv bilan yasaladi.",
      ["Zamon", "Formula", "Misol"],
      [
        ["Passé Composé", "avoir/être + V", "J'ai fini le cours."],
        ["Futur Proche", "aller + infinitiv", "Je vais apprendre."],
      ],
      [
        ["Hier, j'ai visité un musée.", "Kecha men muzeyga bordim."],
        ["Demain, je vais coder.", "Ertaga men kod yozaman."],
      ],
      [
        ["Hier", "Kecha"],
        ["Demain", "Ertaga"],
        ["Je vais", "Men ...moqchiman"],
      ],
      "Yaqin kelajak (Futur Proche) qaysi yordamchi fe'l bilan yasaladi?",
      ["aller", "avoir", "faire"],
      0,
      "aller (hozirgi zamon) + asosiy fe'l infinitivi.",
    ),
    makeLang(
      "fr",
      8,
      "Sayohat, kafe va kundalik muloqot",
      "18 daq",
      "Parijda, kafeda va sayohatda eng ko'p kerak bo'ladigan xushmuomala iboralar.",
      ["Vaziyat", "Fransuzcha", "O'zbekcha"],
      [
        ["Kafe", "Un café, s'il vous plaît.", "Bitta qahva, iltimos."],
        ["Hisob", "L'addition, s'il vous plaît.", "Hisobni bering, iltimos."],
        ["Uzr", "Excusez-moi.", "Kechirasiz."],
      ],
      [
        ["Où est la gare, s'il vous plaît?", "Vokzal qayerda, iltimos?"],
        ["C'est délicieux!", "Bu juda mazali!"],
      ],
      [
        ["S'il vous plaît", "Iltimos"],
        ["L'addition", "Hisob"],
        ["Délicieux", "Mazali"],
      ],
      "Kafeda hisob so'rash uchun qaysi so'z ishlatiladi?",
      ["L'addition", "Le livre", "La gare"],
      0,
      "L'addition, s'il vous plaît — hisobni bering, iltimos.",
    ),
  ],
};

const ALL_LESSONS = [];
for (const key in LESSONS) {
  const arr = LESSONS[key];
  for (let i = 0; i < arr.length; i++) {
    ALL_LESSONS.push(arr[i]);
  }
}

const STORAGE_KEY = "ilmcode_lingua_v1";

function createDefaultState() {
  return {
    studentName: "Akbarali Ne'matov",
    studentEmail: "akbarali@ilmcode.uz",
    completed: [],
    quizPassed: [],
    xp: 0,
    lastCourse: "js",
    lastLessonId: "js-1",
    activity: [],
    theme: "dark",
    accent: "indigo",
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const def = createDefaultState();
  if (!raw) return def;
  const parsed = JSON.parse(raw);
  if (!parsed) return def;
  for (const k in def) {
    if (parsed[k] === undefined) {
      parsed[k] = def[k];
    }
  }
  return parsed;
}

let state = loadState();
let activeCategory = "all";
let currentCourseId = state.lastCourse || "js";
let currentLessonId = state.lastLessonId || "js-1";
let flashIdx = 0;
let flashFlipped = false;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  document.getElementById("toastText").textContent = message;
  toast.classList.add("show");
}

document.getElementById("toastClose").addEventListener("click", () => {
  document.getElementById("toast").classList.remove("show");
});

function updateFavicon(accentKey) {
  const hex = encodeURIComponent(ACCENT_HEX[accentKey] || "#6366F1");
  const href = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='${hex}'/%3E%3Cpath d='M22 22L12 32L22 42M42 22L52 32L42 42M35 18L29 46' stroke='%23ffffff' stroke-width='4.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3C/svg%3E`;
  document.getElementById("dynamic-favicon").setAttribute("href", href);
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.documentElement.setAttribute("data-accent", state.accent);
  updateFavicon(state.accent);

  const icon = document.getElementById("themeIcon");
  icon.className =
    state.theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";

  const swatches = document.querySelectorAll(".accent-swatch");
  swatches.forEach((btn) => {
    const key = btn.getAttribute("data-accent-pick");
    btn.classList.toggle("active", key === state.accent);
  });
}

document.getElementById("themeToggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme();
  saveState();
  showToast(
    state.theme === "dark"
      ? "Obsidian Dark rejimi yoqildi"
      : "Alabaster Light rejimi yoqildi",
  );
});

document.querySelectorAll(".accent-swatch").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.accent = btn.getAttribute("data-accent-pick");
    applyTheme();
    saveState();
    showToast("Color-Hunter rang mavzusi va favicon yangilandi");
  });
});

const mobileDrawer = document.getElementById("mobileDrawer");
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  mobileDrawer.classList.toggle("open");
});

function navigateTo(target) {
  mobileDrawer.classList.remove("open");

  let viewName = target;
  if (target === "it" || target === "lang") {
    viewName = "overview";
    activeCategory = target;
  } else if (target === "overview") {
    activeCategory = "all";
  }

  document
    .querySelectorAll(".view-section")
    .forEach((sec) => sec.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-nav") === target);
  });

  if (viewName === "overview") renderOverview();
  if (viewName === "lessons") renderWorkspace();
  if (viewName === "instructors") renderInstructors();
  if (viewName === "progress") renderProgress();

  window.scrollTo(0, 0);
}

document.querySelectorAll(".nav-link").forEach((btn) => {
  btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-nav")));
});
document.querySelectorAll("[data-mob]").forEach((btn) => {
  btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-mob")));
});
document
  .getElementById("brandHome")
  .addEventListener("click", () => navigateTo("overview"));
document
  .getElementById("goProgressBtn")
  .addEventListener("click", () => navigateTo("progress"));

document.querySelectorAll("[data-foot-nav]").forEach((btn) => {
  btn.addEventListener("click", () =>
    navigateTo(btn.getAttribute("data-foot-nav")),
  );
});
document.querySelectorAll("[data-foot-course]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cid = btn.getAttribute("data-foot-course");
    openCourse(cid, LESSONS[cid][0].id);
  });
});

function openCourse(cid, lessonId) {
  currentCourseId = cid;
  currentLessonId = lessonId;
  state.lastCourse = cid;
  state.lastLessonId = lessonId;
  saveState();
  navigateTo("lessons");
}

function getRank(xp) {
  if (xp >= 2000) return "Polyglot Master";
  if (xp >= 1200) return "Senior";
  if (xp >= 500) return "Middle";
  return "Junior";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getInstructor(id) {
  return INSTRUCTORS.find((inst) => inst.id === id);
}

function getCourse(id) {
  return COURSES.find((c) => c.id === id);
}

function updateHero() {
  const total = ALL_LESSONS.length;
  const done = state.completed.length;
  const pct = Math.round((done / total) * 100);

  document.getElementById("heroName").textContent = state.studentName;
  document.getElementById("heroDone").textContent = `${done} / ${total}`;
  document.getElementById("heroXp").textContent = `${state.xp} XP`;
  document.getElementById("heroRank").textContent = getRank(state.xp);
  document.getElementById("heroPct").textContent = `${pct}%`;

  const circ = 477.5;
  document.getElementById("heroRing").style.strokeDashoffset =
    circ - (circ * pct) / 100;
}

function renderOverview() {
  updateHero();

  document.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.classList.toggle(
      "active",
      tab.getAttribute("data-cat") === activeCategory,
    );
  });

  const q = document.getElementById("courseSearch").value.trim().toLowerCase();
  const lvl = document.getElementById("levelFilter").value;

  const filtered = COURSES.filter((c) => {
    const matchCat = activeCategory === "all" || c.cat === activeCategory;
    const matchLvl = lvl === "all" || c.level === lvl;
    const matchQ =
      c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
    return matchCat && matchLvl && matchQ;
  });

  const grid = document.getElementById("coursesGrid");
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--text-secondary);">Qidiruv bo'yicha kurs topilmadi.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((c) => {
      const list = LESSONS[c.id];
      const done = list.filter((l) => state.completed.includes(l.id)).length;
      const pct = Math.round((done / list.length) * 100);
      const inst = getInstructor(c.instructorId);
      const catLabel = c.cat === "it" ? "IT Kursi" : "Xorijiy Til";

      return `
          <div class="course-card">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div class="course-icon" style="background:${c.gradient}"><i class="${c.icon}"></i></div>
              <span class="badge badge-accent">${catLabel} • ${list.length} dars</span>
            </div>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
            <div class="course-meta">
              <span><i class="fa-regular fa-clock"></i> ${c.hours}</span>
              <span><i class="fa-solid fa-signal"></i> ${c.level}</span>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:6px;">
                <span>Progress</span><span>${done}/${list.length} (${pct}%)</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${c.gradient}"></div></div>
            </div>
            <div class="course-instructor">
              <img class="avatar-img avatar-sm" src="${inst.photo}" alt="${inst.name}" onerror="this.src='${FALLBACK_AVATAR}'" />
              <div>
                <div style="font-size:13px;font-weight:700;">${inst.name}</div>
                <div style="font-size:11px;color:var(--text-muted);">${inst.role}</div>
              </div>
            </div>
            <button class="btn btn-primary open-course-btn" data-cid="${c.id}">Kursga kirish <i class="fa-solid fa-arrow-right"></i></button>
          </div>
        `;
    })
    .join("");

  grid.querySelectorAll(".open-course-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cid = btn.getAttribute("data-cid");
      openCourse(cid, LESSONS[cid][0].id);
    });
  });
}

document.querySelectorAll(".cat-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    activeCategory = tab.getAttribute("data-cat");
    renderOverview();
  });
});
document
  .getElementById("courseSearch")
  .addEventListener("input", renderOverview);
document
  .getElementById("levelFilter")
  .addEventListener("change", renderOverview);
document.getElementById("resumeBtn").addEventListener("click", () => {
  openCourse(state.lastCourse || "js", state.lastLessonId || "js-1");
});

const courseSelect = document.getElementById("courseSelect");
courseSelect.innerHTML = COURSES.map(
  (c) =>
    `<option value="${c.id}">${c.title} (${LESSONS[c.id].length})</option>`,
).join("");

courseSelect.addEventListener("change", () => {
  currentCourseId = courseSelect.value;
  currentLessonId = LESSONS[currentCourseId][0].id;
  state.lastCourse = currentCourseId;
  state.lastLessonId = currentLessonId;
  saveState();
  renderWorkspace();
});

document
  .getElementById("syllabusSearch")
  .addEventListener("input", renderSyllabus);

function renderWorkspace() {
  courseSelect.value = currentCourseId;
  renderSyllabus();
  renderLessonDetail();
}

function renderSyllabus() {
  const q = document
    .getElementById("syllabusSearch")
    .value.trim()
    .toLowerCase();
  const list = LESSONS[currentCourseId].filter((l) =>
    l.title.toLowerCase().includes(q),
  );
  const container = document.getElementById("lessonList");

  container.innerHTML = list
    .map((l) => {
      const done = state.completed.includes(l.id);
      const active = l.id === currentLessonId;
      return `
          <button class="lesson-btn ${done ? "completed" : ""} ${active ? "active" : ""}" data-lid="${l.id}">
            <span class="check-circle">${done ? '<i class="fa-solid fa-check"></i>' : ""}</span>
            <span style="flex:1;line-height:1.35;">${l.num}-dars. ${l.title}</span>
            <span style="font-size:11px;color:var(--text-muted);">${l.dur}</span>
          </button>
        `;
    })
    .join("");

  container.querySelectorAll(".lesson-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLessonId = btn.getAttribute("data-lid");
      state.lastCourse = currentCourseId;
      state.lastLessonId = currentLessonId;
      saveState();
      renderSyllabus();
      renderLessonDetail();
    });
  });
}

function buildSandboxDoc(cid, code) {
  if (cid === "html" || cid === "css") {
    return `<!DOCTYPE html><html><body style="font-family:sans-serif;padding:12px;">${code}</body></html>`;
  }
  if (cid === "js") {
    return `<!DOCTYPE html><html><body style="margin:0;padding:12px;background:#07090E;color:#6EE7B7;font-family:monospace;font-size:13px;"><pre id="out" style="margin:0;white-space:pre-wrap;"></pre><script>var _o=document.getElementById("out");console.log=function(){var arr=[];for(var i=0;i<arguments.length;i++){var v=arguments[i];arr.push(typeof v==="object"?JSON.stringify(v):String(v));}_o.textContent+=arr.join(" ")+"\\n";};<\/script><script>${code}<\/script></body></html>`;
  }
  return `<!DOCTYPE html><html><body style="margin:0;padding:14px;background:#07090E;color:#E2E8F0;font-family:monospace;font-size:13px;"><div style="color:#38BDF8;margin-bottom:8px;">${cid.toUpperCase()} Interaktiv Kod Ko'rinishi</div><pre style="margin:0;white-space:pre-wrap;">${escapeHtml(code)}</pre></body></html>`;
}

function renderLessonDetail() {
  const list = LESSONS[currentCourseId];
  const idx = list.findIndex((l) => l.id === currentLessonId);
  const lesson = list[idx] || list[0];
  const course = getCourse(currentCourseId);
  const inst = getInstructor(course.instructorId);
  const isDone = state.completed.includes(lesson.id);
  const isIT = course.cat === "it";
  const prev = list[idx - 1];
  const next = list[idx + 1];

  flashIdx = 0;
  flashFlipped = false;

  const tableHtml = `
        <div class="table-wrap">
          <table class="ref-table">
            <thead><tr>${lesson.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
            <tbody>
              ${lesson.rows.map((r) => `<tr>${r.map((cell, ci) => `<td>${ci === 0 ? `<code>${escapeHtml(cell)}</code>` : escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;

  let practiceHtml = "";
  if (isIT) {
    practiceHtml = `
          <h3>Kod namunasi</h3>
          <div class="code-box">
            <div class="code-box-head">
              <span>${course.short} • ${lesson.num}-dars</span>
              <button class="btn btn-secondary" id="copyCodeBtn" style="padding:4px 10px;font-size:11.5px;"><i class="fa-regular fa-copy"></i> Nusxalash</button>
            </div>
            <pre id="lessonCodePre">${escapeHtml(lesson.code)}</pre>
          </div>

          <div class="playground">
            <div class="pg-head">
              <strong style="font-size:13.5px;"><i class="fa-solid fa-terminal" style="color:var(--accent)"></i> Jonli Sinov Maydonchasi</strong>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-secondary" id="pgResetBtn" style="padding:6px 12px;font-size:12px;"><i class="fa-solid fa-rotate-left"></i> Tiklash</button>
                <button class="btn btn-primary" id="pgRunBtn" style="padding:6px 14px;font-size:12px;"><i class="fa-solid fa-play"></i> Ishga tushirish</button>
              </div>
            </div>
            <div class="pg-grid">
              <textarea class="pg-editor" id="pgEditor" spellcheck="false">${escapeHtml(lesson.code)}</textarea>
              <iframe class="pg-iframe" id="pgIframe" sandbox="allow-scripts"></iframe>
            </div>
          </div>
        `;
  } else {
    practiceHtml = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:20px;">
            <h3 style="margin:0;">Misol iboralar va dialoglar</h3>
            <button class="btn btn-secondary" id="copyPhrasesBtn" style="padding:5px 12px;font-size:12px;"><i class="fa-regular fa-copy"></i> Nusxalash</button>
          </div>
          <div class="phrase-grid" id="phraseList">
            ${lesson.phrases
              .map(
                (p) => `
              <div class="phrase-card">
                <strong>${escapeHtml(p[0])}</strong>
                <span>${escapeHtml(p[1])}</span>
              </div>
            `,
              )
              .join("")}
          </div>

          <div class="flashcard-box">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
              <strong style="font-size:14.5px;"><i class="fa-solid fa-clone" style="color:var(--accent)"></i> Interaktiv Lug'at Flashcard Trenajyori</strong>
              <span class="badge badge-accent" id="fcCounter">1 / ${lesson.cards.length}</span>
            </div>
            <div class="flashcard-stage" id="fcStage">
              <strong id="fcText">${escapeHtml(lesson.cards[0][0])}</strong>
              <span id="fcHint">Tarjimani ko'rish uchun kartani bosing</span>
            </div>
            <div style="display:flex;justify-content:center;gap:10px;">
              <button class="btn btn-secondary" id="fcPrev"><i class="fa-solid fa-arrow-left"></i> Oldingi</button>
              <button class="btn btn-primary" id="fcFlip"><i class="fa-solid fa-repeat"></i> Aylantirish</button>
              <button class="btn btn-secondary" id="fcNext">Keyingi <i class="fa-solid fa-arrow-right"></i></button>
            </div>
          </div>
        `;
  }

  document.getElementById("lessonViewer").innerHTML = `
        <div class="lesson-top">
          <div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <span class="badge badge-accent">${course.short} • ${lesson.num}-dars</span>
              <span class="badge badge-warning"><i class="fa-regular fa-clock"></i> ${lesson.dur}</span>
              <span class="badge badge-success">+25 XP</span>
            </div>
            <h2>${lesson.title}</h2>
            <div class="lesson-mentor-pill" id="lessonMentorBtn">
              <img class="avatar-img" style="width:26px;height:26px;border-radius:50%;" src="${inst.photo}" alt="${inst.name}" onerror="this.src='${FALLBACK_AVATAR}'" />
              <span><strong>${inst.name}</strong> • ${inst.role}</span>
            </div>
          </div>

          <button class="btn btn-success ${isDone ? "done" : ""}" id="completeBtn">
            <i class="fa-solid ${isDone ? "fa-circle-check" : "fa-circle"}"></i>
            ${isDone ? "Yakunlangan" : "Darsni yakunlash (+25 XP)"}
          </button>
        </div>

        <div class="lesson-body">
          <p>${lesson.desc}</p>
          <h3>Asosiy jadval</h3>
          ${tableHtml}
          ${practiceHtml}
        </div>

        <div class="quiz-box">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:15px;"><i class="fa-solid fa-circle-question" style="color:var(--accent)"></i> Tezkor Mini-Test (+25 XP)</strong>
            ${state.quizPassed.includes(lesson.id) ? '<span class="badge badge-success"><i class="fa-solid fa-check"></i> Topshirilgan</span>' : ""}
          </div>
          <p style="margin-top:10px;font-weight:600;">${escapeHtml(lesson.quiz.q)}</p>
          <div class="quiz-opts" id="quizOpts">
            ${lesson.quiz.opts.map((opt, i) => `<button class="quiz-opt" data-qi="${i}">${String.fromCharCode(65 + i)}) ${escapeHtml(opt)}</button>`).join("")}
          </div>
          <div class="quiz-fb" id="quizFb"></div>
        </div>

        <div class="lesson-footer-nav">
          ${prev ? `<button class="btn btn-secondary" id="prevLessonBtn"><i class="fa-solid fa-arrow-left"></i> ${prev.num}-dars</button>` : "<div></div>"}
          ${next ? `<button class="btn btn-primary" id="nextLessonBtn">${next.num}-dars <i class="fa-solid fa-arrow-right"></i></button>` : `<button class="btn btn-primary" id="finishCourseBtn"><i class="fa-solid fa-trophy"></i> Progressni ko'rish</button>`}
        </div>
      `;

  document
    .getElementById("lessonMentorBtn")
    .addEventListener("click", () => openInstructorModal(inst.id));
  document
    .getElementById("completeBtn")
    .addEventListener("click", () => toggleComplete(lesson));

  if (prev) {
    document
      .getElementById("prevLessonBtn")
      .addEventListener("click", () => openCourse(currentCourseId, prev.id));
  }
  if (next) {
    document
      .getElementById("nextLessonBtn")
      .addEventListener("click", () => openCourse(currentCourseId, next.id));
  } else {
    document
      .getElementById("finishCourseBtn")
      .addEventListener("click", () => navigateTo("progress"));
  }

  if (isIT) {
    const iframe = document.getElementById("pgIframe");
    const editor = document.getElementById("pgEditor");
    iframe.setAttribute(
      "srcdoc",
      buildSandboxDoc(currentCourseId, editor.value),
    );

    document.getElementById("pgRunBtn").addEventListener("click", () => {
      iframe.setAttribute(
        "srcdoc",
        buildSandboxDoc(currentCourseId, editor.value),
      );
      showToast("Kod jonli maydonchada ishga tushirildi");
    });
    document.getElementById("pgResetBtn").addEventListener("click", () => {
      editor.value = lesson.code;
      iframe.setAttribute(
        "srcdoc",
        buildSandboxDoc(currentCourseId, lesson.code),
      );
    });
    document
      .getElementById("copyCodeBtn")
      .addEventListener("click", () => copyText(lesson.code, "Kod nusxalandi"));
  } else {
    document.getElementById("copyPhrasesBtn").addEventListener("click", () => {
      const txt = lesson.phrases.map((p) => `${p[0]} — ${p[1]}`).join("\n");
      copyText(txt, "Iboralar nusxalandi");
    });

    function updateCard() {
      const pair = lesson.cards[flashIdx];
      document.getElementById("fcCounter").textContent =
        `${flashIdx + 1} / ${lesson.cards.length}`;
      document.getElementById("fcText").textContent = flashFlipped
        ? pair[1]
        : pair[0];
      document.getElementById("fcHint").textContent = flashFlipped
        ? "O'zbekcha tarjimasi (orqaga qaytarish uchun bosing)"
        : "Tarjimani ko'rish uchun kartani bosing";
    }

    document.getElementById("fcStage").addEventListener("click", () => {
      flashFlipped = !flashFlipped;
      updateCard();
    });
    document.getElementById("fcFlip").addEventListener("click", () => {
      flashFlipped = !flashFlipped;
      updateCard();
    });
    document.getElementById("fcPrev").addEventListener("click", () => {
      flashIdx = flashIdx > 0 ? flashIdx - 1 : lesson.cards.length - 1;
      flashFlipped = false;
      updateCard();
    });
    document.getElementById("fcNext").addEventListener("click", () => {
      flashIdx = flashIdx < lesson.cards.length - 1 ? flashIdx + 1 : 0;
      flashFlipped = false;
      updateCard();
    });
  }

  document.querySelectorAll("#quizOpts .quiz-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const picked = Number(btn.getAttribute("data-qi"));
      const fb = document.getElementById("quizFb");
      document
        .querySelectorAll("#quizOpts .quiz-opt")
        .forEach((b) => b.classList.remove("correct", "wrong"));

      if (picked === lesson.quiz.ans) {
        btn.classList.add("correct");
        fb.style.display = "block";
        fb.style.background = "var(--success-soft)";
        fb.style.color = "var(--success)";
        fb.innerHTML = `<i class="fa-solid fa-circle-check"></i> To'g'ri! ${lesson.quiz.exp}`;

        if (!state.quizPassed.includes(lesson.id)) {
          state.quizPassed.push(lesson.id);
          state.xp += 25;
          saveState();
          updateHero();
          showToast("+25 XP mini-test bonusi qo'shildi");
        }
      } else {
        btn.classList.add("wrong");
        fb.style.display = "block";
        fb.style.background = "var(--danger-soft)";
        fb.style.color = "var(--danger)";
        fb.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Noto'g'ri javob. Qayta urinib ko'ring!`;
      }
    });
  });
}

function copyText(text, msg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  ta.remove();
  showToast(msg);
}

function toggleComplete(lesson) {
  const idx = state.completed.indexOf(lesson.id);
  if (idx === -1) {
    state.completed.push(lesson.id);
    state.xp += 25;
    state.activity.unshift(
      `${getCourse(lesson.cid).short}: ${lesson.num}-dars — ${lesson.title}`,
    );
    if (state.activity.length > 8) state.activity.pop();
    showToast("Dars yakunlandi! +25 XP");
  } else {
    state.completed.splice(idx, 1);
    state.xp = state.xp >= 25 ? state.xp - 25 : 0;
    showToast("Dars yakunlanmagan holatga qaytarildi");
  }
  saveState();
  updateHero();
  renderSyllabus();
  renderLessonDetail();
}

function renderInstructors() {
  const grid = document.getElementById("instructorsGrid");
  grid.innerHTML = INSTRUCTORS.map((inst) => {
    const courseNames = inst.courses
      .map((cid) => getCourse(cid).short)
      .join(", ");
    return `
          <div class="instructor-card">
            <div style="display:flex;align-items:center;gap:14px;">
              <img class="avatar-img avatar-lg" src="${inst.photo}" alt="${inst.name}" onerror="this.src='${FALLBACK_AVATAR}'" />
              <div>
                <h3 style="font-size:17px;font-weight:800;">${inst.name} <i class="fa-solid fa-circle-check" style="color:var(--accent);font-size:14px;"></i></h3>
                <div style="font-size:12.5px;color:var(--accent);font-weight:600;">${inst.role}</div>
              </div>
            </div>
            <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:12.5px;font-weight:700;">
              <span><i class="fa-solid fa-star" style="color:#F59E0B"></i> ${inst.rating}</span>
              <span><i class="fa-solid fa-briefcase" style="color:var(--accent)"></i> ${inst.exp}</span>
              <span><i class="fa-solid fa-users" style="color:var(--success)"></i> ${inst.students}</span>
            </div>
            <div style="font-size:13px;color:var(--text-secondary);"><strong>Kurslari:</strong> ${courseNames}</div>
            <div class="skill-tags">${inst.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}</div>
            <div style="display:flex;gap:10px;margin-top:auto;">
              <button class="btn btn-primary ask-mentor-btn" data-mid="${inst.id}" style="flex:1;"><i class="fa-regular fa-comment-dots"></i> Savol yo'llash</button>
              <button class="btn btn-secondary mentor-course-btn" data-cid="${inst.courses[0]}">Kursi <i class="fa-solid fa-arrow-right"></i></button>
            </div>
          </div>
        `;
  }).join("");

  grid.querySelectorAll(".ask-mentor-btn").forEach((btn) => {
    btn.addEventListener("click", () =>
      openInstructorModal(btn.getAttribute("data-mid")),
    );
  });
  grid.querySelectorAll(".mentor-course-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cid = btn.getAttribute("data-cid");
      openCourse(cid, LESSONS[cid][0].id);
    });
  });
}

function openInstructorModal(instId) {
  const inst = getInstructor(instId);
  const modalBox = document.getElementById("modalBox");
  modalBox.innerHTML = `
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img class="avatar-img avatar-lg" src="${inst.photo}" alt="${inst.name}" onerror="this.src='${FALLBACK_AVATAR}'" />
          <div>
            <h2 style="font-size:19px;font-weight:800;">${inst.name}</h2>
            <div style="font-size:13px;color:var(--accent);font-weight:600;">${inst.role}</div>
          </div>
        </div>
        <form id="contactForm" novalidate>
          <div class="form-group">
            <label for="cName">Ismingiz</label>
            <input class="form-input" id="cName" type="text" value="${escapeHtml(state.studentName)}" />
          </div>
          <div class="form-group">
            <label for="cEmail">Email manzilingiz</label>
            <input class="form-input" id="cEmail" type="email" value="${escapeHtml(state.studentEmail)}" />
          </div>
          <div class="form-group">
            <label for="cMsg">Savolingiz (kamida 10 ta belgi)</label>
            <textarea class="form-input" id="cMsg" rows="3" placeholder="Ustozga savolingizni yozing..."></textarea>
          </div>
          <div class="form-msg" id="cFeedback"></div>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;">
            <button type="button" class="btn btn-secondary" id="closeModalBtn">Yopish</button>
            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-paper-plane"></i> Yuborish</button>
          </div>
        </form>
      `;
  document.getElementById("modalBackdrop").classList.add("open");
  document
    .getElementById("closeModalBtn")
    .addEventListener("click", closeModal);

  document.getElementById("contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const msg = document.getElementById("cMsg").value.trim();
    const fb = document.getElementById("cFeedback");

    if (name === "") {
      fb.style.color = "var(--danger)";
      fb.textContent = "Iltimos, ismingizni kiriting!";
      return;
    }
    if (email === "" || !email.includes("@")) {
      fb.style.color = "var(--danger)";
      fb.textContent = "To'g'ri email manzil kiriting!";
      return;
    }
    if (msg.length < 10) {
      fb.style.color = "var(--danger)";
      fb.textContent = "Savol kamida 10 ta belgidan iborat bo'lishi kerak!";
      return;
    }

    closeModal();
    showToast(`Savolingiz ${inst.name}ga muvaffaqiyatli yuborildi`);
  });
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
}
document.getElementById("modalBackdrop").addEventListener("click", (e) => {
  if (e.target.id === "modalBackdrop") closeModal();
});

function renderProgress() {
  updateHero();
  document.getElementById("profName").value = state.studentName;
  document.getElementById("profEmail").value = state.studentEmail;

  const total = ALL_LESSONS.length;
  const done = state.completed.length;
  const pct = Math.round((done / total) * 100);

  document.getElementById("kpiGrid").innerHTML = `
        <div class="card"><span class="kpi-label">Umumiy XP</span><strong class="kpi-val" style="color:var(--accent)">${state.xp} XP</strong></div>
        <div class="card"><span class="kpi-label">Joriy daraja</span><strong class="kpi-val" style="color:var(--success)">${getRank(state.xp)}</strong></div>
        <div class="card"><span class="kpi-label">Yakunlangan darslar</span><strong class="kpi-val">${done} / ${total}</strong></div>
        <div class="card"><span class="kpi-label">O'rtacha o'zlashtirish</span><strong class="kpi-val">${pct}%</strong></div>
      `;

  const itLessons = ALL_LESSONS.filter((l) => getCourse(l.cid).cat === "it");
  const langLessons = ALL_LESSONS.filter(
    (l) => getCourse(l.cid).cat === "lang",
  );
  const itDone = itLessons.filter((l) => state.completed.includes(l.id)).length;
  const langDone = langLessons.filter((l) =>
    state.completed.includes(l.id),
  ).length;
  const itPct = Math.round((itDone / itLessons.length) * 100);
  const langPct = Math.round((langDone / langLessons.length) * 100);

  document.getElementById("catComparison").innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;margin-bottom:6px;">
            <span><i class="fa-solid fa-code" style="color:var(--accent)"></i> IT Tillari (5 kurs)</span>
            <span>${itDone} / ${itLessons.length} (${itPct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${itPct}%"></div></div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;margin-bottom:6px;">
            <span><i class="fa-solid fa-language" style="color:var(--success)"></i> Xorijiy Tillar (4 kurs)</span>
            <span>${langDone} / ${langLessons.length} (${langPct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${langPct}%;background:var(--success)"></div></div>
        </div>
      `;

  const barsEl = document.getElementById("courseBars");
  barsEl.innerHTML = COURSES.map((c) => {
    const list = LESSONS[c.id];
    const cDone = list.filter((l) => state.completed.includes(l.id)).length;
    const cPct = Math.round((cDone / list.length) * 100);
    const nextUn = list.find((l) => !state.completed.includes(l.id)) || list[0];

    return `
          <div style="padding:14px;background:var(--bg-elevated);border:1px solid var(--border);border-radius:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="font-size:13.5px;">${c.title}</strong>
              <span style="font-size:12px;font-weight:700;color:var(--text-secondary);">${cDone} / ${list.length} — ${cPct}%</span>
            </div>
            <div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" style="width:${cPct}%;background:${c.gradient}"></div></div>
            <button class="btn btn-secondary cont-course-btn" data-cid="${c.id}" data-lid="${nextUn.id}" style="padding:6px 12px;font-size:12px;">Davom etish <i class="fa-solid fa-arrow-right"></i></button>
          </div>
        `;
  }).join("");

  barsEl.querySelectorAll(".cont-course-btn").forEach((btn) => {
    btn.addEventListener("click", () =>
      openCourse(btn.getAttribute("data-cid"), btn.getAttribute("data-lid")),
    );
  });

  const actEl = document.getElementById("activityLog");
  actEl.innerHTML = state.activity.length
    ? state.activity
        .map(
          (item) =>
            `<div style="padding:8px 12px;background:var(--bg-elevated);border-radius:8px;"><i class="fa-solid fa-circle-check" style="color:var(--success)"></i> ${escapeHtml(item)}</div>`,
        )
        .join("")
    : `<p style="color:var(--text-muted)">Hali yakunlangan darslar yo'q. Birinchi darsdan boshlang!</p>`;

  const jsDone = LESSONS.js.filter((l) =>
    state.completed.includes(l.id),
  ).length;
  const htmlCssDone =
    LESSONS.html.filter((l) => state.completed.includes(l.id)).length +
    LESSONS.css.filter((l) => state.completed.includes(l.id)).length;

  const badges = [
    {
      icon: "fa-rocket",
      title: "Birinchi Qadam",
      desc: "Kamida 1 ta darsni yakunlash",
      ok: done >= 1,
    },
    {
      icon: "fa-bolt",
      title: "JS Ustasi",
      desc: "JavaScript dan 10+ dars yakunlash",
      ok: jsDone >= 10,
    },
    {
      icon: "fa-earth-americas",
      title: "Poliglot",
      desc: "Xorijiy tillardan 5+ dars yakunlash",
      ok: langDone >= 5,
    },
    {
      icon: "fa-wand-magic-sparkles",
      title: "Kod Sehrgari",
      desc: "IT kurslaridan 15+ dars yakunlash",
      ok: itDone >= 15,
    },
    {
      icon: "fa-palette",
      title: "HTML & CSS Master",
      desc: "HTML va CSS dan 10+ dars yakunlash",
      ok: htmlCssDone >= 10,
    },
    {
      icon: "fa-star",
      title: "500 XP",
      desc: "Jami 500 XP to'plash",
      ok: state.xp >= 500,
    },
    {
      icon: "fa-trophy",
      title: "1000 XP Champion",
      desc: "Jami 1000 XP to'plash",
      ok: state.xp >= 1000,
    },
  ];

  document.getElementById("badgesGrid").innerHTML = badges
    .map(
      (b) => `
        <div class="ach-card ${b.ok ? "unlocked" : ""}">
          <div class="ach-icon"><i class="fa-solid ${b.icon}"></i></div>
          <div>
            <div style="font-size:13.5px;font-weight:800;">${b.title}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">${b.desc}</div>
          </div>
        </div>
      `,
    )
    .join("");
}

document.getElementById("profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("profName").value.trim();
  const email = document.getElementById("profEmail").value.trim();
  const msg = document.getElementById("profileMsg");

  if (name === "") {
    msg.style.color = "var(--danger)";
    msg.textContent = "Ism bo'sh bo'lmasligi kerak!";
    return;
  }
  if (email === "" || !email.includes("@")) {
    msg.style.color = "var(--danger)";
    msg.textContent = "To'g'ri email kiriting!";
    return;
  }

  state.studentName = name;
  state.studentEmail = email;
  saveState();
  updateHero();
  msg.style.color = "var(--success)";
  msg.textContent = "Profil muvaffaqiyatli saqlandi!";
  showToast("Profil yangilandi");
});

document.getElementById("resetModalBtn").addEventListener("click", () => {
  document.getElementById("modalBox").innerHTML = `
        <h3 style="font-size:18px;font-weight:800;margin-bottom:10px;">Progressni tozalashni tasdiqlaysizmi?</h3>
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:20px;">Barcha yakunlangan darslar, XP ballar va test natijalari o'chiriladi.</p>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button class="btn btn-secondary" id="cancelResetBtn">Bekor qilish</button>
          <button class="btn btn-danger" id="confirmResetBtn">Ha, tozalash</button>
        </div>
      `;
  document.getElementById("modalBackdrop").classList.add("open");
  document
    .getElementById("cancelResetBtn")
    .addEventListener("click", closeModal);
  document.getElementById("confirmResetBtn").addEventListener("click", () => {
    const keepTheme = state.theme;
    const keepAccent = state.accent;
    state = createDefaultState();
    state.theme = keepTheme;
    state.accent = keepAccent;
    saveState();
    closeModal();
    renderProgress();
    showToast("Barcha progress tozalandi");
  });
});

document
  .getElementById("newsletterForm")
  .addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("newsEmail").value.trim();
    const msg = document.getElementById("newsMsg");
    if (email === "" || !email.includes("@")) {
      msg.style.color = "var(--danger)";
      msg.textContent = "To'g'ri email kiriting!";
      return;
    }
    document.getElementById("newsEmail").value = "";
    msg.style.color = "var(--success)";
    msg.textContent = "Obuna muvaffaqiyatli rasmiylashtirildi!";
  });

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  renderOverview();
});