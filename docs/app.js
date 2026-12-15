const modules = [
  { id: "overview", label: "نمای کلی", section: "عملیات", icon: "◫" },
  { id: "alerts", label: "مرکز هشدارها", section: "عملیات", icon: "◉", count: "۱۲" },
  { id: "cases", label: "مدیریت پرونده", section: "عملیات", icon: "▣", count: "۸" },
  { id: "customer", label: "نمای ۳۶۰ مشتری", section: "تحلیل و بررسی", icon: "◌" },
  { id: "graph", label: "تحلیل ارتباطات", section: "تحلیل و بررسی", icon: "⌘" },
  { id: "workspace", label: "میزکار تحقیق", section: "تحلیل و بررسی", icon: "▤" },
  { id: "rules", label: "استودیو قوانین", section: "مدیریت هوشمندی", icon: "⚙" },
  { id: "explain", label: "هوش مصنوعی توضیح‌پذیر", section: "مدیریت هوشمندی", icon: "✳" },
  { id: "aml", label: "پایش AML", section: "مدیریت هوشمندی", icon: "⇄" },
  { id: "executive", label: "داشبورد مدیریتی", section: "مدیریت و راهبری", icon: "▥" },
  { id: "security", label: "مرکز امنیت", section: "مدیریت و راهبری", icon: "◇" },
  { id: "stream", label: "جریان بلادرنگ", section: "مدیریت و راهبری", icon: "⌁" },
  { id: "models", label: "مدیریت مدل‌ها", section: "مدیریت و راهبری", icon: "◈" },
  { id: "integrations", label: "سامانه‌های استعلام", section: "مدیریت و راهبری", icon: "⇌" },
];

const alerts = [
  { id: "AL-20481", subject: "تراکنش غیرعادی", entity: "حساب •••• ۴۸۲۱", channel: "موبایل‌بانک", amount: "۸۵۰,۰۰۰,۰۰۰ ریال", risk: 94, severity: "بحرانی", time: "۲ دقیقه پیش", reason: "دستگاه جدید و افزایش ناگهانی مبلغ" },
  { id: "AL-20480", subject: "الگوی ورود مشکوک", entity: "مشتری •••• ۷۲۹۰", channel: "اینترنت‌بانک", amount: "—", risk: 88, severity: "زیاد", time: "۸ دقیقه پیش", reason: "ورودهای ناموفق متوالی از موقعیت جدید" },
  { id: "AL-20479", subject: "تراکنش‌های پرتکرار", entity: "حساب •••• ۱۹۳۶", channel: "کارت", amount: "۲۴۰,۰۰۰,۰۰۰ ریال", risk: 81, severity: "زیاد", time: "۱۴ دقیقه پیش", reason: "تعداد تراکنش بالاتر از الگوی معمول" },
  { id: "AL-20478", subject: "تغییر اطلاعات تماس", entity: "مشتری •••• ۵۳۱۴", channel: "شعبه", amount: "—", risk: 67, severity: "متوسط", time: "۲۶ دقیقه پیش", reason: "تغییر اطلاعات و انتقال وجه در بازه کوتاه" },
  { id: "AL-20477", subject: "رفتار پذیرنده غیرعادی", entity: "پذیرنده •••• ۸۰۲۲", channel: "درگاه", amount: "۱,۲۸۰,۰۰۰,۰۰۰ ریال", risk: 63, severity: "متوسط", time: "۴۱ دقیقه پیش", reason: "انحراف از حجم تسویه روزانه" },
  { id: "AL-20476", subject: "فعال‌سازی دستگاه", entity: "حساب •••• ۰۴۴۷", channel: "موبایل‌بانک", amount: "—", risk: 42, severity: "کم", time: "۵۸ دقیقه پیش", reason: "دستگاه تازه مشاهده‌شده" },
];

const cases = [
  { id: "CS-00842", subject: "بررسی زنجیره انتقال", entity: "حساب •••• ۴۸۲۱", owner: "مریم نادری", priority: "فوری", status: "در حال بررسی", due: "امروز، ۱۴:۳۰", type: "تقلب تراکنشی" },
  { id: "CS-00841", subject: "ورود مشکوک و تغییر رمز", entity: "مشتری •••• ۷۲۹۰", owner: "علی رضایی", priority: "زیاد", status: "ارجاع‌شده", due: "امروز، ۱۶:۰۰", type: "تصاحب حساب" },
  { id: "CS-00840", subject: "فعالیت پرتکرار کارت", entity: "حساب •••• ۱۹۳۶", owner: "سارا احمدی", priority: "زیاد", status: "در انتظار", due: "فردا، ۱۰:۰۰", type: "تقلب کارتی" },
  { id: "CS-00839", subject: "تغییر اطلاعات تماس", entity: "مشتری •••• ۵۳۱۴", owner: "مریم نادری", priority: "متوسط", status: "در حال بررسی", due: "فردا، ۱۲:۰۰", type: "سرقت هویت" },
];

const inquirySystems = [
  { group: "بانکی داخلی", name: "Core Banking", purpose: "وضعیت حساب، مشتری و تراکنش", status: "اتصال نمونه", access: "تأیید بانک" },
  { group: "بانکی داخلی", name: "کارت و سوئیچ داخلی", purpose: "تراکنش کارت و وضعیت کارت", status: "نیازمند بررسی", access: "تأیید بانک" },
  { group: "بانکی داخلی", name: "کارت‌به‌کارت و انتقال داخلی", purpose: "تراکنش‌های انتقال بین‌حسابی داخلی", status: "نیازمند بررسی", access: "تأیید بانک" },
  { group: "بانکی داخلی", name: "ATM", purpose: "برداشت و رخدادهای خودپرداز", status: "نیازمند بررسی", access: "تأیید بانک" },
  { group: "بانکی داخلی", name: "خرید اینترنتی و پرداخت درون‌برنامه‌ای", purpose: "رخدادهای خرید و پرداخت دیجیتال", status: "نیازمند بررسی", access: "تأیید بانک و پرداخت‌یار" },
  { group: "بانکی داخلی", name: "USSD و اپلیکیشن‌های پرداخت", purpose: "رخدادهای کانال‌های پرداخت همراه", status: "نیازمند بررسی", access: "تأیید بانک و ارائه‌دهنده" },
  { group: "بانکی داخلی", name: "موبایل‌بانک و اینترنت‌بانک", purpose: "ورود، دستگاه و تغییرات امنیتی", status: "اتصال نمونه", access: "تأیید بانک" },
  { group: "بانکی داخلی", name: "نهاب", purpose: "تطبیق شناسه مشتری بانکی در حدود مجاز", status: "نیازمند مجوز", access: "تأیید بانک و مرجع مالک" },
  { group: "پرداخت و شبکه", name: "شتاب", purpose: "رخدادهای کارت و تبادلات شبکه", status: "نیازمند مجوز", access: "توافق شبکه" },
  { group: "پرداخت و شبکه", name: "شاپرک و شرکت‌های PSP", purpose: "پذیرنده، درگاه و تسویه", status: "نیازمند مجوز", access: "توافق شبکه و PSP" },
  { group: "پرداخت و شبکه", name: "ساتنا", purpose: "انتقال‌های بین‌بانکی با ارزش بالا", status: "نیازمند مجوز", access: "توافق شبکه" },
  { group: "پرداخت و شبکه", name: "پایا", purpose: "انتقال‌های دسته‌ای بین‌بانکی", status: "نیازمند مجوز", access: "توافق شبکه" },
  { group: "پرداخت و شبکه", name: "چکاوک", purpose: "رخدادهای پردازش چک", status: "نیازمند مجوز", access: "توافق شبکه" },
  { group: "پرداخت و شبکه", name: "صیاد و خدمات چک", purpose: "وضعیت و سابقه مجاز چک", status: "نیازمند مجوز", access: "توافق شبکه" },
  { group: "هویت و نشانی", name: "ثبت احوال", purpose: "تطبیق هویت حقیقی در حدود مجاز", status: "نیازمند مجوز", access: "مجوز و قرارداد" },
  { group: "هویت و نشانی", name: "شاهکار", purpose: "تطبیق مالکیت شماره همراه", status: "نیازمند مجوز", access: "مجوز و قرارداد" },
  { group: "هویت و نشانی", name: "خدمات نشانی و کدپستی", purpose: "تطبیق نشانی ثبت‌شده", status: "نیازمند بررسی", access: "مجوز و قرارداد" },
  { group: "هویت و نشانی", name: "املاک و اسکان", purpose: "استعلام‌های نشانی/اقامت مجاز", status: "نیازمند مجوز", access: "مجوز و قرارداد" },
  { group: "امنیت و دستگاه", name: "Device Fingerprint", purpose: "شناسه مستعار و سابقه دستگاه", status: "نیازمند بررسی", access: "تأیید بانک و حریم خصوصی" },
  { group: "امنیت و دستگاه", name: "IP، VPN و Proxy Intelligence", purpose: "سیگنال‌های ریسک شبکه در محدوده مجاز", status: "نیازمند بررسی", access: "تأیید امنیت و حریم خصوصی" },
  { group: "امنیت و دستگاه", name: "Emulator، Root و Jailbreak Signals", purpose: "سیگنال امنیتی دستگاه از کانال دیجیتال", status: "نیازمند بررسی", access: "تأیید بانک و کانال دیجیتال" },
  { group: "کسب‌وکار و مالی", name: "ثبت شرکت‌ها", purpose: "تطبیق مشخصات اشخاص حقوقی", status: "نیازمند مجوز", access: "مجوز و قرارداد" },
  { group: "کسب‌وکار و مالی", name: "سازمان امور مالیاتی", purpose: "استعلام‌های مالی مجاز", status: "نیازمند مجوز", access: "مجوز و قرارداد" },
  { group: "کسب‌وکار و مالی", name: "مجوزهای کسب‌وکار", purpose: "اعتبارسنجی مجوز پذیرنده", status: "نیازمند بررسی", access: "تعیین مرجع" },
  { group: "کسب‌وکار و مالی", name: "مراجع اعتبارسنجی مجاز", purpose: "سوابق اعتباری در حدود مجاز", status: "نیازمند مجوز", access: "مجوز و قرارداد" },
  { group: "بیمه و بازار سرمایه", name: "بیمه مرکزی / سنهاب", purpose: "استعلام‌های بیمه‌ای مجاز", status: "نیازمند مجوز", access: "تعیین دامنه و مجوز" },
  { group: "بیمه و بازار سرمایه", name: "سجام و بازار سرمایه", purpose: "تطبیق اطلاعات مالی مجاز", status: "نیازمند مجوز", access: "تعیین دامنه و مجوز" },
  { group: "انطباق", name: "فهرست‌های نظارتی مجاز", purpose: "غربالگری طبق سیاست مصوب", status: "نیازمند تعریف", access: "تأیید انطباق" },
  { group: "مراجع رسمی (مشروط)", name: "استعلام قضایی / انتظامی", purpose: "فقط در صورت مجوز و مبنای قانونی صریح", status: "نیازمند تعریف", access: "تأیید مرجع و مجوز خاص" },
  { group: "مراجع رسمی (مشروط)", name: "اطلاعات وسیله نقلیه", purpose: "استعلام دارایی فقط با مجوز قانونی", status: "نیازمند تعریف", access: "تأیید مرجع و مجوز خاص" },
  { group: "سازمانی", name: "CRM و سامانه KYC بانک", purpose: "پروفایل و بررسی‌های داخلی مشتری", status: "اتصال نمونه", access: "تأیید بانک" },
];

const genericData = {
  customer: {
    title: "نمای ۳۶۰ مشتری", desc: "نمای یکپارچه و کنترل‌شده از رفتار و ارتباطات مشتریان.",
    button: "جست‌وجوی مشتری", stats: [["مشتریان پرریسک", "۲۴۸", "۱۲ مورد جدید"], ["پروفایل‌های بررسی‌شده", "۱,۸۶۲", "این ماه"], ["دستگاه‌های شناخته‌شده", "۳,۴۰۱", "در پایلوت"], ["تغییرات اخیر", "۳۷", "۲۴ ساعت گذشته"]],
    columns: ["شناسه مستعار", "بخش ریسک", "حساب‌های مرتبط", "آخرین فعالیت", "وضعیت"], rows: [["مشتری •••• ۷۲۹۰", "زیاد", "۳ حساب", "۲ دقیقه پیش", "نیازمند بررسی"], ["مشتری •••• ۵۳۱۴", "متوسط", "۲ حساب", "۲۶ دقیقه پیش", "فعال"], ["مشتری •••• ۱۰۸۶", "کم", "۱ حساب", "۱ ساعت پیش", "فعال"], ["مشتری •••• ۴۲۸۸", "متوسط", "۴ حساب", "امروز، ۰۹:۱۲", "فعال"]],
  },
  graph: {
    title: "تحلیل ارتباطات", desc: "بررسی ارتباط‌های زمانی میان موجودیت‌های مستعار و تراکنش‌ها.",
    button: "تحلیل نمونه", stats: [["گره‌های نمایشی", "۳۸", "در گراف فعلی"], ["ارتباط‌های بررسی‌شده", "۱۲۶", "آخرین ۳۰ روز"], ["خوشه‌های علامت‌خورده", "۴", "برای بررسی انسانی"], ["عمق تحلیل", "۳", "سطح ارتباط"]],
    columns: ["شناسه خوشه", "گره‌ها", "سیگنال", "آخرین رویداد", "وضعیت"], rows: [["GR-0108", "۸ موجودیت", "انتقال‌های زنجیره‌ای", "۳ دقیقه پیش", "نیازمند بررسی"], ["GR-0107", "۵ موجودیت", "دستگاه مشترک", "۲۱ دقیقه پیش", "در حال بررسی"], ["GR-0106", "۱۱ موجودیت", "ارتباط پرتکرار", "امروز، ۰۸:۴۸", "ملاحظه"]],
  },
  workspace: {
    title: "میزکار تحقیق", desc: "محیط متمرکز تحلیل‌گر برای جمع‌آوری شواهد و مستندسازی بررسی.",
    button: "ایجاد یادداشت", stats: [["پرونده‌های من", "۸", "۳ مورد فوری"], ["در انتظار اقدام", "۵", "در صف کاری"], ["میانگین بررسی", "۲۸ دقیقه", "این هفته"], ["یادداشت‌های امروز", "۱۷", "ثبت‌شده"]],
    columns: ["پرونده", "موضوع", "اولویت", "آخرین به‌روزرسانی", "مسئول"], rows: [["CS-00842", "بررسی زنجیره انتقال", "فوری", "۲ دقیقه پیش", "مریم نادری"], ["CS-00839", "تغییر اطلاعات تماس", "متوسط", "۲۶ دقیقه پیش", "مریم نادری"], ["CS-00831", "بررسی حساب واسط", "زیاد", "امروز، ۰۹:۴۰", "مریم نادری"]],
  },
  aml: {
    title: "پایش جرایم مالی (AML)", desc: "صف هشدارها و الگوهای نمونه برای بررسی و انطباق.",
    button: "ساخت گزارش نمونه", stats: [["هشدارهای AML", "۶۸", "۲۴ ساعت گذشته"], ["پرونده‌های باز", "۱۹", "۵ مورد اولویت‌دار"], ["الگوهای فعال", "۱۲", "نسخه آزمایشی"], ["گزارش‌های آماده", "۷", "برای بازبینی"]],
    columns: ["شناسه", "الگوی مشاهده‌شده", "موجودیت", "ریسک", "وضعیت"], rows: [["AM-00321", "گردش چندمرحله‌ای", "حساب •••• ۴۸۲۱", "زیاد", "در بررسی"], ["AM-00320", "تراکنش‌های پرتکرار", "حساب •••• ۱۹۳۶", "متوسط", "نیازمند بررسی"], ["AM-00319", "تغییر ناگهانی رفتار", "مشتری •••• ۷۲۹۰", "زیاد", "ارجاع‌شده"]],
  },
  security: {
    title: "مرکز امنیت", desc: "نمایش نمونه رویدادهای دسترسی و کنترل‌های امنیتی سامانه.",
    button: "گزارش حسابرسی", stats: [["رویدادهای امروز", "۱,۲۸۴", "در محیط نمایشی"], ["ورودهای ناموفق", "۹", "۲ مورد بررسی"], ["کنترل‌های فعال", "۲۴", "پیکربندی نمونه"], ["وضعیت کلیدها", "سالم", "آخرین بررسی ۰۹:۰۰"]],
    columns: ["زمان", "کاربر/سرویس", "رویداد", "منبع", "نتیجه"], rows: [["۱۰:۴۲:۱۸", "analyst.demo", "مشاهده جزئیات هشدار", "پنل تحلیل‌گر", "مجاز"], ["۱۰:۳۹:۰۲", "rules.admin", "پیش‌نویس قانون ایجاد شد", "استودیو قوانین", "مجاز"], ["۱۰:۲۸:۵۵", "unknown.demo", "ورود ناموفق", "محیط آزمایشی", "ردشده"]],
  },
  integrations: {
  title: "سامانه‌های استعلام", desc: "کاتالوگ اولیه منابع بانکی و سازمانی؛ اجرای آزمایشی فقط داده ساختگی را پردازش می‌کند و سامانه بیرونی را فراخوانی نمی‌کند.",
  button: "اجرای تست همه سامانه‌ها", stats: [["منابع فهرست‌شده", "۳۱", "کاتالوگ اولیه"], ["اتصال نمونه", "۳", "بدون تبادل واقعی"], ["نیازمند مجوز", "۱۷", "در انتظار بررسی"], ["نیازمند تکمیل", "۱۱", "تعیین دامنه و مجوز"]],
  },
};

const nav = document.getElementById("primary-nav");
const content = document.getElementById("page-content");
const drawer = document.getElementById("details-drawer");
const backdrop = document.getElementById("drawer-backdrop");
let currentPage = "overview";
let streamActive = true;
let alertFilter = "همه";
let searchTerm = "";
let integrationGroup = "همه";
let simulationTick = 0;
let simulationTimer = null;
let inquiryRunTimer = null;
let selectedMapRegion = { city: "تهران", count: 112 };
let recentSimulatedEvents = [
  { title: "تراکنش با امتیاز ریسک ۹۷ بررسی شد", detail: "حساب •••• ۴۸۲۱ · ۸۵۰ میلیون ریال", time: "۱۴:۳۳", level: "red" },
  { title: "ورود از دستگاه جدید", detail: "مشتری •••• ۷۲۹۰", time: "۱۴:۲۲", level: "yellow" },
  { title: "شناسایی الگوی کارت اجاره‌ای", detail: "۱۰ کارت در ۱ دستگاه", time: "۱۴:۲۱", level: "yellow" },
  { title: "تراکنش مشکوک از موقعیت جغرافیایی غیرعادی", detail: "استان: خوزستان", time: "۱۴:۲۰", level: "blue" },
  { title: "افزایش ناگهانی تعداد تراکنش‌ها", detail: "مشتری •••• ۱۹۳۶", time: "۱۴:۱۸", level: "red" },
];
let normalTrend = Array.from({ length: 30 }, (_, index) => 38 + ((index * 23 + 41) % 57));
let suspiciousTrend = Array.from({ length: 30 }, (_, index) => 10 + ((index * 11 + 13) % 22));
let liveTransactions = [
  { id: "TX-92381", source: "سامانه بانکی نمونه", type: "transaction.completed", amount: "۸۵۰,۰۰۰,۰۰۰ ریال", account: "•••• ۴۸۲۱", channel: "موبایل‌بانک", city: "تهران", risk: 91, time: "۱۴:۳۳:۱۲" },
  { id: "TX-92380", source: "شبکه کارت نمونه", type: "card.authorization", amount: "۱۲,۵۰۰,۰۰۰ ریال", account: "•••• ۷۲۹۰", channel: "کارت", city: "اصفهان", risk: 22, time: "۱۴:۳۳:۰۹" },
  { id: "TX-92379", source: "کانال دیجیتال نمونه", type: "login.observed", amount: "—", account: "•••• ۱۹۳۶", channel: "اینترنت‌بانک", city: "مشهد", risk: 68, time: "۱۴:۳۳:۰۵" },
  { id: "TX-92378", source: "سامانه بانکی نمونه", type: "transaction.completed", amount: "۳,۸۰۰,۰۰۰ ریال", account: "•••• ۰۴۴۷", channel: "کارت", city: "شیراز", risk: 18, time: "۱۴:۳۳:۰۱" },
];
const simulationTemplates = [
  { account: "•••• ۴۸۲۱", amount: 850000000, channel: "موبایل‌بانک", city: "تهران", type: "انتقال وجه", subject: "انتقال وجه با دستگاه تازه مشاهده‌شده" },
  { account: "•••• ۷۲۹۰", amount: 12500000, channel: "کارت", city: "اصفهان", type: "خرید کارتی", subject: "خرید کارتی در محدوده الگوی معمول" },
  { account: "•••• ۱۹۳۶", amount: 240000000, channel: "اینترنت‌بانک", city: "مشهد", type: "انتقال وجه", subject: "افزایش سرعت انتقال نسبت به رفتار نمونه" },
  { account: "•••• ۵۳۱۴", amount: 48000000, channel: "درگاه", city: "شیراز", type: "پرداخت اینترنتی", subject: "پرداخت اینترنتی برای پذیرنده نمونه" },
  { account: "•••• ۰۴۴۷", amount: 7600000, channel: "ATM", city: "اهواز", type: "برداشت", subject: "برداشت خودپرداز در محدوده الگوی معمول" },
  { account: "•••• ۸۰۲۲", amount: 1280000000, channel: "پذیرنده", city: "تبریز", type: "تسویه پذیرنده", subject: "تغییر حجم تسویه پذیرنده نمونه" },
];
const mapRegions = [
  { city: "تهران", count: 112, x: 98.7, y: 61.7, risk: "risk-4" },
  { city: "مشهد", count: 76, x: 197.4, y: 54.9, risk: "risk-3" },
  { city: "اصفهان", count: 54, x: 102.0, y: 98.1, risk: "risk-3" },
  { city: "شیراز", count: 48, x: 112.4, y: 134.9, risk: "risk-2" },
  { city: "اهواز", count: 39, x: 66.2, y: 114.2, risk: "risk-3" },
  { city: "تبریز", count: 32, x: 37.5, y: 32.8, risk: "risk-2" },
  { city: "کرمان", count: 26, x: 166.9, y: 126.6, risk: "risk-2" },
  { city: "بندرعباس", count: 21, x: 157.2, y: 163.8, risk: "risk-2" },
  { city: "رشت", count: 18, x: 76.9, y: 42.6, risk: "risk-1" },
  { city: "زاهدان", count: 16, x: 212.4, y: 136.0, risk: "risk-2" },
  { city: "ساری", count: 13, x: 118.7, y: 51.2, risk: "risk-1" },
  { city: "یزد", count: 11, x: 134.4, y: 107.2, risk: "risk-1" },
];

const faNum = (value) => Number(value).toLocaleString("fa-IR");

function renderNav() {
  let section = "";
  nav.innerHTML = modules.map((item) => {
    const heading = item.section !== section ? `<div class="nav-section-label">${item.section}</div>` : "";
    section = item.section;
    return `${heading}<button class="nav-item ${currentPage === item.id ? "active" : ""}" data-page="${item.id}">
      <span class="nav-symbol">${item.icon}</span><span class="nav-label">${item.label}</span>
      ${item.count ? `<span class="nav-count">${item.count}</span>` : ""}
    </button>`;
  }).join("");
}

function heading(title, description, button = "", eyebrow = "مرکز هوشمندی مالی") {
  return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p class="page-description">${description}</p></div>
    <div class="heading-actions"><button class="button" data-action="export">⇩ <span>خروجی</span></button>${button ? `<button class="button button-primary" data-action="primary">${button}</button>` : ""}</div></div>`;
}

function statCards(items) {
  const styles = ["", "red", "amber", "blue"];
  const icons = ["↗", "!", "◷", "◈"];
  return `<div class="stats-grid">${items.map((item, index) => `<article class="card stat-card">
    <div class="stat-top"><span>${item[0]}</span><span class="stat-icon ${styles[index]}">${icons[index]}</span></div>
    <div class="stat-value">${item[1]}${item[2] ? `<span class="stat-change ${item[0].includes("هشدار") ? "negative" : ""}">${item[2]}</span>` : ""}</div>
    <div class="stat-foot">${item[3] || "نسبت به بازه قبل"}</div></article>`).join("")}</div>`;
}

function riskBadge(value) {
  const level = String(value).includes("بحرانی") || String(value).includes("فوری") || String(value).includes("زیاد") || Number(value) >= 80 ? "high"
    : String(value).includes("متوسط") || Number(value) >= 55 ? "medium"
      : String(value).includes("کم") || Number(value) < 55 ? "low" : "neutral";
  return `<span class="badge badge-${level}">${typeof value === "number" ? `${faNum(value)} از ۱۰۰` : value}</span>`;
}

function alertTable(rows = alerts.slice(0, 4)) {
  return `<div class="table-wrap"><table><thead><tr><th>شناسه / موضوع</th><th>موجودیت</th><th>کانال</th><th>ریسک</th><th>زمان</th><th></th></tr></thead><tbody>
    ${rows.map((row) => `<tr class="clickable" data-alert="${row.id}">
      <td><span class="cell-primary">${row.id}</span><span class="cell-secondary">${row.subject}</span></td>
      <td>${row.entity}</td><td>${row.channel}</td><td class="risk-cell">${riskBadge(row.risk)}</td><td>${row.time}</td>
      <td><button class="text-link" data-alert="${row.id}">بررسی ←</button></td></tr>`).join("")}
    </tbody></table>${rows.length ? "" : `<div class="empty-state"><strong>موردی پیدا نشد</strong>فیلتر یا عبارت جست‌وجو را تغییر دهید.</div>`}</div>`;
}

function currentTime() {
  return new Intl.DateTimeFormat("fa-IR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date());
}

function renderLiveTimeline() {
  return recentSimulatedEvents.slice(0, 5).map((item) => `<div class="live-event"><span class="event-time">${item.time}</span><i class="event-dot ${item.level}"></i><div><strong>${item.title}</strong><small>${item.detail}</small></div></div>`).join("");
}

function renderLiveAlerts() {
  return alerts.slice(0, 5).map((item) => `<tr class="clickable" data-alert="${item.id}"><td>${item.time.replace(" پیش", "")}</td><td>${item.entity}<span class="cell-secondary">مشتری آزمایشی</span></td><td>${item.subject}</td><td>${item.amount}</td><td>${riskBadge(item.risk)}</td><td>${riskBadge(item.severity)}</td><td><button class="text-link" data-alert="${item.id}">•••</button></td></tr>`).join("");
}

function renderStreamTransactions() {
  return liveTransactions.slice(0, 8).map((item) => `<tr><td>${item.time}</td><td>${item.source}</td><td>${item.type}</td><td>${item.account} · ${item.channel}</td><td>${item.city}</td><td>${riskBadge(item.risk)}</td><td><span class="badge badge-info">ساختگی</span></td></tr>`).join("");
}

function makeLiveChartPath(values, height = 150) {
  const width = 600;
  const max = Math.max(1, ...values);
  return values.map((value, index) => `${index ? "L" : "M"}${Math.round((index / Math.max(1, values.length - 1)) * width)} ${Math.round(height - (value / max) * (height - 15))}`).join(" ");
}

function generateTransaction(forceSuspicious = false) {
  simulationTick += 1;
  const sample = simulationTemplates[Math.floor(Math.random() * simulationTemplates.length)];
  const suspicious = forceSuspicious || Math.random() < 0.26;
  normalTrend.push(35 + Math.random() * 65);
  suspiciousTrend.push(suspicious ? 42 + Math.random() * 55 : 6 + Math.random() * 27);
  normalTrend.shift();
  suspiciousTrend.shift();
  const risk = suspicious ? 72 + Math.floor(Math.random() * 27) : 8 + Math.floor(Math.random() * 48);
  const transaction = {
    id: `TX-${String(92381 + simulationTick).padStart(5, "0")}`,
    source: sample.channel === "کارت" ? "شبکه کارت نمونه" : sample.channel === "موبایل‌بانک" || sample.channel === "اینترنت‌بانک" ? "کانال دیجیتال نمونه" : "سامانه بانکی نمونه",
    type: sample.type === "انتقال وجه" ? "transaction.completed" : sample.type === "خرید کارتی" ? "card.authorization" : "payment.observed",
    amount: `${faNum(sample.amount)} ریال`,
    account: sample.account,
    channel: sample.channel,
    city: sample.city,
    risk,
    time: currentTime(),
  };
  liveTransactions.unshift(transaction);
  liveTransactions.length = Math.min(liveTransactions.length, 20);
  const event = {
    title: suspicious ? sample.subject : `${sample.type} · تراکنش ${transaction.id}`,
    detail: `حساب ${sample.account} · ${sample.city} · امتیاز ریسک ${faNum(risk)} · رویداد ساختگی`,
    time: transaction.time,
    level: suspicious ? "red" : risk > 40 ? "yellow" : "blue",
  };
  recentSimulatedEvents.unshift(event);
  recentSimulatedEvents.length = Math.min(recentSimulatedEvents.length, 10);
  if (suspicious) {
    const alertId = `AL-${String(20481 + simulationTick).padStart(5, "0")}`;
    alerts.unshift({
      id: alertId,
      subject: sample.subject,
      entity: `حساب ${sample.account}`,
      channel: sample.channel,
      amount: transaction.amount,
      risk,
      severity: risk >= 90 ? "بحرانی" : "زیاد",
      time: "همین لحظه",
      reason: "رویداد تولیدشده توسط شبیه‌ساز محلی؛ داده واقعی یا استعلام بیرونی نیست",
    });
    alerts.length = Math.min(alerts.length, 30);
  }
  selectedMapRegion = mapRegions.find((region) => region.city === sample.city) || selectedMapRegion;
  selectedMapRegion.count += 1;
  return { transaction, event, suspicious };
}

function updateLiveViews() {
  if (currentPage === "alerts") {
    content.innerHTML = renderAlerts();
  }
  if (currentPage === "overview") {
    const count = document.querySelector("[data-live-transaction-count]");
    if (count) count.firstChild.textContent = faNum(24852117 + simulationTick);
    const alertCount = document.querySelector("[data-live-alert-count]");
    if (alertCount) alertCount.firstChild.textContent = faNum(2381 + alerts.length - 6);
    const timeline = document.querySelector("[data-live-timeline]");
    if (timeline) timeline.innerHTML = renderLiveTimeline();
    const alertRows = document.querySelector("[data-live-alerts]");
    if (alertRows) alertRows.innerHTML = renderLiveAlerts();
    const clock = document.querySelector("[data-live-clock]");
    if (clock) clock.textContent = currentTime();
    const tooltip = document.querySelector("[data-map-tooltip]");
    if (tooltip) tooltip.innerHTML = `<strong>${selectedMapRegion.city}</strong><span>${faNum(selectedMapRegion.count)} رویداد آزمایشی</span>`;
    const pulse = document.querySelector(`.map-pulse[data-region="${selectedMapRegion.city}"]`);
    if (pulse) pulse.classList.add("pulse-recent");
    const normalPath = document.querySelector(".live-chart-normal");
    const suspiciousPath = document.querySelector(".live-chart-suspicious");
    const areaPath = document.querySelector(".live-chart-area");
    const normalD = makeLiveChartPath(normalTrend, 160);
    if (normalPath) normalPath.setAttribute("d", normalD);
    if (areaPath) areaPath.setAttribute("d", `${normalD} L600 180 L0 180 Z`);
    if (suspiciousPath) suspiciousPath.setAttribute("d", makeLiveChartPath(suspiciousTrend, 170));
  }
  if (currentPage === "stream") {
    const body = document.querySelector("[data-stream-transactions]");
    if (body) body.innerHTML = renderStreamTransactions();
    const count = document.querySelector("[data-stream-count]");
    if (count) count.textContent = streamActive ? faNum(2486 + Math.floor(Math.random() * 280)) : "۰";
    const delay = document.querySelector("[data-stream-delay]");
    if (delay) delay.textContent = `${faNum(24 + Math.floor(Math.random() * 72))} ms`;
    const bars = document.querySelector("[data-stream-bars]");
    if (bars) bars.querySelectorAll("i").forEach((bar) => { bar.style.height = `${18 + Math.floor(Math.random() * 78)}%`; });
  }
}

function renderDashboard() {
  const dashboardStats = [["تراکنش امروز", "۲۴,۸۵۲,۱۱۷", "↑ ۱۵٪", "نسبت به روز قبل"], ["مشتریان پرریسک", "۳۵۷", "↑ ۸٪", "در صف پایش"], ["هشدار جدید", "۲,۳۸۱", "↑ ۱۲٪", "در ۲۴ ساعت گذشته"], ["مبلغ در معرض تقلب", "۱۲٫۸", "↑ ۶٪", "میلیارد تومان · برآورد"], ["تراکنش مسدودشده", "۱۴۳", "↑ ۲۳٪", "نسبت به روز قبل"]];
  const statsMarkup = statCards(dashboardStats).replace('class="stat-value">۲۴,۸۵۲,۱۱۷', 'class="stat-value" data-live-transaction-count>۲۴,۸۵۲,۱۱۷').replace('class="stat-value">۲,۳۸۱', 'class="stat-value" data-live-alert-count>۲,۳۸۱');
  return `<div class="overview-heading"><div><div class="eyebrow">عملیات بانکی · شبیه‌ساز محلی</div><h1>ملی‌گارد | مرکز عملیات ضدتقلب</h1><p class="page-description">پایش تعاملی تراکنش‌ها و هشدارهای ساختگی در محیط آزمایشی</p></div><div class="online-status"><i class="live-dot"></i> جریان شبیه‌سازی فعال <span class="demo-label">بدون اتصال واقعی</span></div></div>
    <div class="dashboard-filterbar">
      <button class="button button-primary" data-action="apply-dashboard-filters">اعمال فیلتر <span>▽</span></button>
      <button class="button" data-action="run-demo-scenario">اجرای سناریوی کامل</button>
      <select class="select-control"><option>همه کانال‌ها</option><option>کارت</option><option>موبایل‌بانک</option><option>اینترنت‌بانک</option><option>درگاه</option></select>
      <select class="select-control"><option>همه انواع هشدار</option><option>تراکنش غیرعادی</option><option>دستگاه مشکوک</option><option>مقصد پرریسک</option></select>
      <select class="select-control"><option>۱۴۰۵/۰۹/۲۰ — ۱۴۰۵/۰۹/۲۰</option><option>۷ روز گذشته</option><option>۳۰ روز گذشته</option></select>
      <select class="select-control"><option>۲۴ ساعت گذشته</option><option>۷ روز گذشته</option></select>
      <label class="dashboard-search"><span>⌕</span><input placeholder="جست‌وجوی هشدار، تراکنش، مشتری یا شماره کارت..." /></label>
    </div>
    ${statsMarkup.replace('class="stats-grid"', 'class="stats-grid dashboard-stats"')}
    <div class="overview-panels">
      <section class="card region-card"><div class="card-header"><div><h2 class="card-title">نقشه ایران · ریسک منطقه‌ای</h2><p class="card-caption">مرز جغرافیایی ایران · نقاط و شمارنده‌ها ساختگی‌اند</p></div><span class="live-dot"></span></div>
        <div class="region-content"><div class="region-legend">${[["بسیار پرخطر", "risk-4"], ["پرخطر", "risk-3"], ["متوسط", "risk-2"], ["کم‌خطر", "risk-1"]].map((x) => `<span><i class="${x[1]}"></i>${x[0]}</span>`).join("")}</div>
          <svg class="iran-map" viewBox="0 0 250 200" role="img" aria-label="نقشه جغرافیایی ایران با نقاط ریسک نمونه">
            <path class="iran-outline" d="M129.0 41.9 L138.4 40.4 L146.6 33.4 L168.3 31.4 L170.2 34.3 L181.1 38.0 L193.6 39.9 L206.1 50.3 L216.0 51.1 L217.3 63.8 L215.0 71.7 L210.7 75.8 L212.7 78.2 L207.8 80.9 L207.8 85.5 L213.0 87.9 L208.7 92.3 L212.0 103.0 L211.8 112.1 L221.9 113.4 L223.7 119.0 L212.1 131.7 L224.7 147.4 L235.1 151.1 L235.0 162.8 L241.7 164.5 L239.9 170.2 L231.3 171.3 L224.1 175.3 L221.1 187.6 L218.9 188.8 L208.1 184.8 L206.8 186.3 L190.6 185.0 L170.0 180.5 L165.8 167.1 L158.3 163.6 L139.1 171.9 L126.5 169.3 L111.7 158.6 L101.1 155.6 L97.3 152.4 L92.5 141.2 L82.9 127.6 L76.7 129.7 L70.0 123.9 L68.4 129.3 L63.2 129.5 L58.2 124.4 L58.1 118.1 L54.2 118.0 L56.0 108.5 L50.5 100.9 L35.4 94.5 L34.2 89.0 L26.8 82.3 L28.0 75.0 L35.6 68.5 L33.9 62.7 L37.3 60.7 L26.3 57.8 L22.6 52.3 L17.1 37.5 L12.5 35.1 L15.4 30.0 L13.6 29.4 L10.3 17.5 L14.7 16.9 L17.0 12.8 L27.8 21.9 L36.0 23.6 L40.7 23.1 L58.0 13.8 L61.9 17.2 L59.3 19.1 L61.5 21.8 L58.0 23.8 L65.1 29.1 L68.4 28.8 L71.0 38.0 L83.6 41.1 L95.4 49.1 L108.3 50.5 L127.2 46.8 L129.6 48.2 L129.0 41.9Z"/>
            <path class="iran-island" d="M156.3 166.9 L153.5 169.6 L145.5 170.3 L151.1 166.6Z"/>
            ${mapRegions.map((region, index) => `<circle class="map-pulse ${region.risk}" cx="${region.x}" cy="${region.y}" r="${index === 0 ? 4.1 : 3.2}" data-region="${region.city}" tabindex="0" role="button" aria-label="${region.city}، ${faNum(region.count)} رویداد آزمایشی"><title>${region.city} · ${faNum(region.count)} رویداد آزمایشی</title></circle>`).join("")}
          </svg>
          <div class="map-tooltip" data-map-tooltip><strong>${selectedMapRegion.city}</strong><span>${faNum(selectedMapRegion.count)} رویداد آزمایشی</span></div>
        </div>
      </section>
      <section class="card risk-distribution"><div class="card-header"><div><h2 class="card-title">توزیع سطوح ریسک</h2><p class="card-caption">بر اساس هشدارهای امروز</p></div></div>
        <div class="donut-wrap"><div class="risk-donut"><div><strong>۲,۳۸۱</strong><small>هشدار کل</small></div></div><div class="donut-legend">${[["بحرانی", "12٪", "red"], ["بالا", "21٪", "orange"], ["متوسط", "34٪", "yellow"], ["کم", "33٪", "green"]].map((x) => `<div><span><i class="dot-${x[2]}"></i>${x[0]}</span><strong>${x[1]}</strong></div>`).join("")}</div></div>
      </section>
      <section class="card live-chart-card"><div class="card-header"><div><h2 class="card-title">تراکنش‌های زنده</h2><p class="card-caption"><i class="live-dot"></i> پردازش رویدادهای نمایشی</p></div><select class="select-control"><option>تعداد در دقیقه</option><option>مبلغ</option></select></div>
        <div class="live-chart-wrap"><div class="chart-grid"><span></span><span></span><span></span><span></span></div><svg class="chart-svg" viewBox="0 0 600 180" preserveAspectRatio="none"><defs><linearGradient id="blue-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1597ff" stop-opacity=".32"/><stop offset="1" stop-color="#1597ff" stop-opacity="0"/></linearGradient></defs><path class="live-chart-area" d="M0 155 C28 142 36 151 57 133 S92 116 111 130 S139 94 160 110 S185 89 205 100 S229 67 250 83 S278 54 298 74 S322 47 340 66 S366 38 387 58 S408 52 430 72 S454 90 475 67 S501 49 520 63 S552 22 600 29L600 180H0Z" fill="url(#blue-area)"/><path class="live-chart-normal" d="M0 155 C28 142 36 151 57 133 S92 116 111 130 S139 94 160 110 S185 89 205 100 S229 67 250 83 S278 54 298 74 S322 47 340 66 S366 38 387 58 S408 52 430 72 S454 90 475 67 S501 49 520 63 S552 22 600 29" fill="none" stroke="#1597ff" stroke-width="2.5" vector-effect="non-scaling-stroke"/><path class="live-chart-suspicious" d="M0 164 C50 157 60 163 108 151 S153 162 207 151 S256 158 305 148 S361 155 411 145 S466 157 520 142 S565 153 600 141" fill="none" stroke="#f54764" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><div class="chart-labels"><span>۰۰:۰۰</span><span>۰۴:۰۰</span><span>۰۸:۰۰</span><span>۱۲:۰۰</span><span>۱۶:۰۰</span><span>۲۰:۰۰</span><span>اکنون</span></div></div>
        <div class="chart-legend"><span class="legend-item"><i class="legend-dot blue-dot"></i>تراکنش عادی</span><span class="legend-item"><i class="legend-dot red-dot"></i>تراکنش مشکوک</span></div>
      </section>
    </div>
    <div class="overview-lower">
      <section class="card activity-card"><div class="card-header"><div><h2 class="card-title">رویدادهای زنده</h2><p class="card-caption">تولید خودکار داده ساختگی · <span data-live-clock></span></p></div><i class="live-dot"></i></div><div class="live-timeline" data-live-timeline>${renderLiveTimeline()}</div></section>
      <section class="card alert-types-card"><div class="card-header"><div><h2 class="card-title">انواع هشدارها</h2><p class="card-caption">۳۰ روز گذشته · داده نمونه</p></div><select class="select-control"><option>۳۰ روز گذشته</option><option>۷ روز گذشته</option></select></div><div class="alert-type-bars">${[["تراکنش غیرعادی", 84, 843, "bar-red"], ["دستگاه مشکوک", 56, 521, "bar-orange"], ["مقصد مشکوک", 43, 438, "bar-yellow"], ["موقعیت جغرافیایی", 34, 317, "bar-blue"], ["کارت اجاره‌ای", 22, 198, "bar-purple"], ["قفل آنلاین", 16, 124, "bar-pink"], ["سایر موارد", 12, 91, "bar-gray"]].map((x) => `<div class="alert-type-row"><span>${x[0]}</span><div class="alert-type-track"><i class="${x[3]}" style="width:${x[1]}%"></i></div><strong>${faNum(x[2])}</strong></div>`).join("")}</div></section>
      <section class="card latest-alerts-card"><div class="card-header"><div><h2 class="card-title">آخرین هشدارها</h2><p class="card-caption">موارد اولویت‌دار برای بررسی</p></div><button class="text-link" data-page="alerts">مشاهده همه ←</button></div>
        <div class="table-wrap"><table><thead><tr><th>زمان</th><th>شماره کارت / مشتری</th><th>نوع هشدار</th><th>مبلغ</th><th>امتیاز ریسک</th><th>وضعیت</th><th></th></tr></thead><tbody data-live-alerts>${renderLiveAlerts()}</tbody></table></div>
      </section>
    </div>
    <div class="overview-footer-cards">
      <section class="card compact-overview"><div class="card-header"><h2 class="card-title">بیشترین مشتریان پرریسک</h2><button class="text-link" data-page="customer">مشاهده همه ←</button></div><div class="compact-metrics"><span><strong>۳۲</strong>تازه‌وارد</span><span><strong>۴۵</strong>حقوقی</span><span><strong>۱۲۳</strong>حقیقی</span></div></section>
      <section class="card compact-overview"><div class="card-header"><h2 class="card-title">عملکرد کارشناسان امروز</h2><button class="text-link" data-page="workspace">مشاهده همه ←</button></div><div class="compact-metrics"><span><strong>۴٫۵</strong>میانگین زمان بررسی</span><span><strong>۱۲</strong>در انتظار بررسی</span><span><strong>۳۲</strong>پرونده بررسی‌شده</span></div></section>
      <section class="card compact-overview"><div class="card-header"><h2 class="card-title">پرونده‌های در حال بررسی</h2><button class="text-link" data-page="cases">مشاهده همه ←</button></div><div class="compact-metrics"><span><strong>۱۵۴</strong>کم‌اهمیت</span><span><strong>۸۸</strong>متوسط</span><span><strong>۴۱</strong>با اولویت بالا</span><span><strong>۲۷</strong>بحرانی</span></div></section>
    </div>
    <div class="dashboard-disclaimer">همه ارقام، تراکنش‌ها، مناطق و رویدادهای این داشبورد ساختگی‌اند. هیچ اتصال بانکی یا استعلام واقعی انجام نمی‌شود.</div>`;
}

function renderAlerts() {
  const filtered = filterAlerts(alerts);
  return `${heading("مرکز هشدارها", "پایش، اولویت‌بندی و بررسی هشدارهای تولیدشده در کانال‌های بانکی.", `<span>＋</span> ساخت هشدار آزمایشی`)}
    ${statCards([["کل هشدارهای امروز", "۱,۲۸۴", "↑ ۱۲٪", "از ابتدای روز"], ["بحرانی و زیاد", "۲۴", "۸ مورد جدید", "نیازمند بررسی فوری"], ["در انتظار بررسی", "۱۶۸", "↓ ۶٪", "در صف تحلیل‌گران"], ["میانگین امتیاز", "۶۷", "↑ ۳", "امتیاز ریسک از ۱۰۰"]])}
    <section class="card module-table-card"><div class="card-header"><div><h2 class="card-title">فهرست هشدارها</h2><p class="card-caption">برای مشاهده جزئیات، یک ردیف را انتخاب کنید.</p></div><button class="button" data-action="export">⇩ دریافت گزارش</button></div>
      <div class="filters-row">${["همه", "بحرانی", "زیاد", "متوسط", "کم"].map((item) => `<button class="filter-chip ${alertFilter === item ? "active" : ""}" data-filter="${item}">${item}</button>`).join("")}</div>
      ${alertTable(filtered)}</section>`;
}

function renderCases() {
  const rows = cases.map((c) => `<tr class="clickable" data-case="${c.id}"><td><span class="cell-primary">${c.id}</span><span class="cell-secondary">${c.type}</span></td><td>${c.subject}<span class="cell-secondary">${c.entity}</span></td><td>${riskBadge(c.priority)}</td><td>${c.status}</td><td>${c.owner}</td><td>${c.due}</td><td><button class="text-link" data-case="${c.id}">بازکردن ←</button></td></tr>`).join("");
  return `${heading("مدیریت پرونده", "تخصیص، پیگیری و مستندسازی پرونده‌های بررسی در محیط نمایشی.", `<span>＋</span> پرونده جدید`)}
    ${statCards([["پرونده‌های باز", "۸۶", "↓ ۸٪", "در کل تیم"], ["فوری", "۱۲", "۳ مورد جدید", "نیازمند اقدام"], ["در انتظار تخصیص", "۹", "۲ مورد فوری", "بدون مسئول"], ["SLA محقق‌شده", "۹۳٪", "↑ ۲٪", "این ماه"]])}
    <section class="card"><div class="card-header"><div><h2 class="card-title">صف پرونده‌ها</h2><p class="card-caption">وضعیت پرونده‌های فعال و مسئول رسیدگی</p></div><button class="button" data-action="export">⇩ خروجی</button></div>
      <div class="filters-row"><button class="filter-chip active">همه پرونده‌ها</button><button class="filter-chip">پرونده‌های من</button><button class="filter-chip">فوری</button><button class="filter-chip">نزدیک به SLA</button></div>
      <div class="table-wrap"><table><thead><tr><th>شناسه</th><th>موضوع</th><th>اولویت</th><th>وضعیت</th><th>مسئول</th><th>مهلت</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}

function renderGeneric(id) {
  if (id === "integrations") return renderIntegrations();
  const data = genericData[id];
  if (!data) return renderSpecial(id);
  const tableRows = data.rows.map((row, index) => `<tr class="clickable" data-generic="${id}" data-row="${index}">${row.map((cell, ci) => `<td>${ci === 1 && ["زیاد", "متوسط", "کم", "فوری"].includes(cell) ? riskBadge(cell) : ci === row.length - 1 ? `<span class="badge ${cell.includes("نیازمند") || cell.includes("ارجاع") ? "badge-medium" : cell.includes("فعال") || cell.includes("مجاز") ? "badge-low" : "badge-neutral"}">${cell}</span>` : cell}</td>`).join("")}<td><button class="text-link">جزئیات ←</button></td></tr>`).join("");
  const genericSide = genericSidePanel(id);
  return `${heading(data.title, data.desc, data.button)}${statCards(data.stats)}
    <div class="module-grid"><section class="card module-table-card"><div class="card-header"><div><h2 class="card-title">${id === "integrations" ? "فهرست اتصال‌ها" : "فهرست موارد"}</h2><p class="card-caption">${id === "integrations" ? "هیچ تبادل واقعی با نهاد بیرونی در این نمونه انجام نمی‌شود." : "نمایش داده‌های نمونه؛ برای مشاهده جزئیات انتخاب کنید."}</p></div><button class="button" data-action="export">⇩ خروجی</button></div>
      <div class="table-toolbar"><input class="global-filter" placeholder="جست‌وجو در فهرست..." data-table-search><select class="select-control"><option>همه وضعیت‌ها</option><option>نیازمند بررسی</option><option>فعال</option></select></div>
      <div class="table-wrap"><table><thead><tr>${data.columns.map((c) => `<th>${c}</th>`).join("")}<th></th></tr></thead><tbody>${tableRows}</tbody></table></div></section>
      <aside class="side-panel">${genericSide}</aside></div>`;
}

function inquiryStatusBadge(system) {
  if (system.testStatus === "در صف آزمون") return `<span class="badge badge-medium">در صف · محلی</span>`;
  if (system.testStatus === "شبیه‌سازی شد") return `<span class="badge badge-low">آزمون محلی · ${faNum(system.testLatency)} ms</span>`;
  return `<span class="badge ${system.status === "اتصال نمونه" ? "badge-low" : system.status === "نیازمند مجوز" ? "badge-medium" : "badge-neutral"}">${system.status}</span>`;
}

function updateConnectorRow(index) {
  const row = document.querySelector(`[data-connector-row="${index}"]`);
  const status = row?.querySelector("[data-connector-status]");
  if (status) status.innerHTML = inquiryStatusBadge(inquirySystems[index]);
  const tested = inquirySystems.filter((system) => system.testStatus === "شبیه‌سازی شد").length;
  const counter = document.querySelector("[data-inquiry-tested]");
  if (counter) counter.firstChild.textContent = `${faNum(tested)} / ${faNum(inquirySystems.length)}`;
}

function simulateOneInquiry(index) {
  const system = inquirySystems[index];
  if (!system) return;
  system.testStatus = "شبیه‌سازی شد";
  system.testLatency = 18 + Math.floor(Math.random() * 95);
  system.testedAt = currentTime();
  updateConnectorRow(index);
  showToast(`سناریوی «${system.name}» فقط با داده ساختگی اجرا شد؛ هیچ سرویس بیرونی فراخوانی نشد.`);
}

function simulateAllInquiries() {
  if (inquiryRunTimer) window.clearTimeout(inquiryRunTimer);
  inquirySystems.forEach((system) => { system.testStatus = "در صف آزمون"; });
  render();
  showToast(`آزمون محلی ${faNum(inquirySystems.length)} منبع آغاز شد؛ هیچ استعلام واقعی ارسال نمی‌شود.`);
  let index = 0;
  const advance = () => {
    if (index >= inquirySystems.length) {
      inquiryRunTimer = null;
      showToast(`سناریوی آزمایشی ${faNum(inquirySystems.length)} منبع به پایان رسید.`);
      return;
    }
    const system = inquirySystems[index];
    system.testStatus = "شبیه‌سازی شد";
    system.testLatency = 18 + ((index * 37 + 23) % 95);
    system.testedAt = currentTime();
    updateConnectorRow(index);
    index += 1;
    inquiryRunTimer = window.setTimeout(advance, 85);
  };
  advance();
}

function renderIntegrations() {
  const groups = ["همه", ...new Set(inquirySystems.map((system) => system.group))];
  const rows = inquirySystems.map((system, index) => ({ system, index })).filter(({ system }) => integrationGroup === "همه" || system.group === integrationGroup);
  const testedCount = inquirySystems.filter((system) => system.testStatus === "شبیه‌سازی شد").length;
  const permissionCount = inquirySystems.filter((system) => system.status === "نیازمند مجوز").length;
  const completionCount = inquirySystems.length - inquirySystems.filter((system) => system.status === "اتصال نمونه").length - permissionCount;
  const statsMarkup = statCards([["منابع فهرست‌شده", faNum(inquirySystems.length), "کاتالوگ اولیه", `در ${faNum(groups.length - 1)} حوزه اطلاعاتی`], ["آزمون‌های اجراشده", `${faNum(testedCount)} / ${faNum(inquirySystems.length)}`, "این نشست", "فقط شبیه‌سازی محلی"], ["نیازمند مجوز", faNum(permissionCount), "در انتظار بررسی", "اتصال غیرفعال"], ["نیازمند تکمیل", faNum(completionCount), "بررسی دامنه", "مرجع / قرارداد / API"]]).replace(`class="stat-value">${faNum(testedCount)} / ${faNum(inquirySystems.length)}`, `class="stat-value" data-inquiry-tested>${faNum(testedCount)} / ${faNum(inquirySystems.length)}`);
  return `${heading("سامانه‌های استعلام", "کاتالوگ منابع بانکی و سازمانی. آزمون این صفحه فقط شبیه‌سازی محلی است و هیچ سامانه‌ای فراخوانی نمی‌شود.", "اجرای تست همه سامانه‌ها")}
    ${statsMarkup}
    <div class="integration-notice"><strong>پیش از اتصال واقعی</strong><span>برای هر منبع، مالک داده، مبنای قانونی، مجوز استعلام، API رسمی، محدوده داده و تأیید امنیتی باید جداگانه ثبت و تأیید شود. این فهرست کاتالوگ اولیه است و به‌معنای دسترسی یا اتصال موجود نیست.</span></div>
    <div class="module-grid integration-layout"><section class="card module-table-card"><div class="card-header"><div><h2 class="card-title">کاتالوگ سامانه‌ها</h2><p class="card-caption">برای مشاهده دامنه و پیش‌نیازها، هر ردیف را باز کنید.</p></div><button class="button" data-action="export">⇩ خروجی</button></div>
      <div class="filters-row integration-filters">${groups.map((group) => `<button class="filter-chip ${integrationGroup === group ? "active" : ""}" data-integration-group="${group}">${group}</button>`).join("")}</div>
      <div class="table-toolbar"><input class="global-filter" placeholder="جست‌وجوی سامانه یا نوع استعلام..." data-table-search><span class="catalog-count">${faNum(rows.length)} منبع</span></div>
      <div class="table-wrap integration-table"><table><thead><tr><th>حوزه</th><th>سامانه / منبع</th><th>کاربرد پیشنهادی</th><th>وضعیت آزمون</th><th>پیش‌نیاز دسترسی</th><th></th></tr></thead><tbody>${rows.map(({ system, index }) => `<tr class="clickable" data-connector="${index}" data-connector-row="${index}"><td><span class="badge badge-info">${system.group}</span></td><td><span class="cell-primary">${system.name}</span></td><td>${system.purpose}</td><td data-connector-status>${inquiryStatusBadge(system)}</td><td>${system.access}</td><td><button class="text-link" data-connector="${index}">جزئیات ←</button></td></tr>`).join("")}</tbody></table></div>
    </section><aside class="side-panel"><section class="card side-info"><h3>حوزه‌های کاتالوگ</h3>${groups.slice(1).map((group) => `<button class="integration-group-row" data-integration-group="${group}"><span>${group}</span><strong>${faNum(inquirySystems.filter((system) => system.group === group).length)} منبع</strong></button>`).join("")}</section>
      <section class="card side-info"><h3>پیش‌نیازهای اتصال</h3>${["تعیین مالک و هدف استعلام", "تأیید مبنای قانونی و مجوز", "دریافت قرارداد و API رسمی", "ارزیابی امنیت و آزمون پذیرش"].map((item, index) => `<div class="info-row"><span>${item}</span><strong>${index === 0 ? "۱" : "○"}</strong></div>`).join("")}</section>
      <div class="notice-box">سامانه‌های نام‌برده صرفاً گزینه‌های کاتالوگ طراحی‌اند. نام، دامنه و امکان دسترسی باید با نهاد مالک تأیید شود.</div>
    </aside></div>`;
}

function genericSidePanel(id) {
  if (id === "graph") {
    return `<section class="card"><div class="card-header"><div><h2 class="card-title">گراف ارتباطی نمونه</h2><p class="card-caption">گره‌ها و شناسه‌ها ساختگی و مستعارند</p></div><button class="text-link" data-action="graph-expand">تمام‌صفحه</button></div>${graphCanvas()}</section><div class="notice-box info">ارتباط گرافی فقط یک سیگنال برای بررسی است و به‌تنهایی اثبات تخلف محسوب نمی‌شود.</div>`;
  }
  if (id === "customer") return `<section class="card side-info"><h3>پروفایل منتخب</h3><div class="info-row"><span>شناسه مستعار</span><strong>CU-••••-۷۲۹۰</strong></div><div class="info-row"><span>سطح ریسک</span><strong>${riskBadge("زیاد")}</strong></div><div class="info-row"><span>حساب‌های مرتبط</span><strong>۳ حساب</strong></div><div class="info-row"><span>دستگاه‌های دیده‌شده</span><strong>۲ دستگاه</strong></div><button class="button button-primary" style="width:100%;margin-top:12px" data-action="customer-open">بازکردن نمای کامل</button></section><div class="notice-box info">تمام شناسه‌ها ساختگی‌اند و اطلاعات واقعی مشتری در این نمونه وجود ندارد.</div>`;
  if (id === "aml") return `<section class="card side-info"><h3>توزیع هشدارها</h3>${[["گردش چندمرحله‌ای", 76, 18], ["رفتار تراکنشی", 57, 13], ["تغییر الگوی حساب", 44, 9], ["ارتباطات شبکه‌ای", 31, 6]].map((x) => `<div class="bar-row"><span>${x[0]}</span><div class="channel-track"><i style="width:${x[1]}%"></i></div><strong>${x[2]}</strong></div>`).join("")}<div class="metric-callout"><span>حالت سامانه</span><strong>نمایشی</strong></div></section><div class="notice-box info">خروجی‌ها در این نمونه صرفاً شبیه‌سازی شده‌اند و گزارش قانونی تولید نمی‌شود.</div>`;
  if (id === "security") return `<section class="card side-info"><h3>وضعیت کنترل‌ها</h3><div class="info-row"><span>احراز هویت چندمرحله‌ای</span><strong>فعال</strong></div><div class="info-row"><span>رمزگذاری ذخیره‌سازی</span><strong>شبیه‌سازی</strong></div><div class="info-row"><span>ثبت رویداد حسابرسی</span><strong>فعال</strong></div><div class="info-row"><span>اتصال بیرونی</span><strong>غیرفعال</strong></div></section><div class="notice-box info">نمای امنیتی برای نمونه رابط است و جایگزین کنترل‌های امنیتی عملیاتی نیست.</div>`;
  if (id === "workspace") return `<section class="card side-info"><h3>چک‌لیست بررسی</h3>${["تأیید هویت و مالکیت", "بازبینی توالی تراکنش", "بررسی دستگاه‌های مرتبط", "ثبت دلایل و شواهد"].map((x, i) => `<div class="info-row"><span>${x}</span><strong>${i < 2 ? "✓" : "○"}</strong></div>`).join("")}<button class="button button-primary" style="width:100%;margin-top:12px" data-action="add-note">＋ افزودن یادداشت</button></section>`;
  return `<section class="card side-info"><h3>خلاصه عملکرد</h3><div class="info-row"><span>موجودیت‌های فعال</span><strong>۱,۲۸۴</strong></div><div class="info-row"><span>تغییر نسبت به هفته قبل</span><strong style="color:#29967c">↑ ۸٫۴٪</strong></div><div class="info-row"><span>آخرین به‌روزرسانی</span><strong>لحظاتی پیش</strong></div></section><section class="card side-info"><h3>راهنما</h3><p class="page-description">این نما با داده‌های ساختگی کار می‌کند. اقدام‌های ثبت‌شده فقط در وضعیت محلی نمونه اثر دارند.</p></section>`;
}

function graphCanvas() {
  return `<div class="graph-canvas"><svg viewBox="0 0 360 260" preserveAspectRatio="none"><line class="graph-edge hot" x1="50%" y1="50%" x2="22%" y2="28%"/><line class="graph-edge" x1="50%" y1="50%" x2="78%" y2="24%"/><line class="graph-edge" x1="50%" y1="50%" x2="24%" y2="76%"/><line class="graph-edge hot" x1="50%" y1="50%" x2="80%" y2="74%"/><line class="graph-edge" x1="22%" y1="28%" x2="78%" y2="24%"/><line class="graph-edge" x1="24%" y1="76%" x2="80%" y2="74%"/></svg>
    <div class="graph-node hot" style="left:22%;top:28%"><button data-node="حساب">ح</button><small>حساب •••• ۴۸۲۱</small></div>
    <div class="graph-node" style="left:78%;top:24%"><button data-node="دستگاه">د</button><small>دستگاه DEV-۰۳۱</small></div>
    <div class="graph-node center" style="left:50%;top:50%"><button data-node="تراکنش">ت</button><small>تراکنش TX-۲۰۴۸۱</small></div>
    <div class="graph-node" style="left:24%;top:76%"><button data-node="مشتری">م</button><small>مشتری CU-••۷۲۹۰</small></div>
    <div class="graph-node hot" style="left:80%;top:74%"><button data-node="حساب مقصد">م</button><small>حساب مقصد •••• ۹۱۴۰</small></div></div>`;
}

function renderSpecial(id) {
  if (id === "rules") return `${heading("استودیو قوانین", "مدیریت نسخه‌دار قوانین تشخیص؛ تغییرات در این نمونه روی تراکنش واقعی اثر ندارند.", "＋ قانون جدید")}
    ${statCards([["قوانین فعال", "۴۲", "↑ ۳", "در محیط آزمون"], ["در حالت سایه", "۶", "بدون اثر عملیاتی", "در حال ارزیابی"], ["نیازمند تأیید", "۳", "۲ قانون پراثر", "در انتظار بازبینی"], ["اجرای موفق", "۹۹٫۸٪", "در ۲۴ ساعت", "داده ساختگی"]])}
    <div class="module-grid"><section class="card"><div class="card-header"><div><h2 class="card-title">قوانین تشخیص</h2><p class="card-caption">تغییر وضعیت قوانین در رابط قابل مشاهده است.</p></div><button class="button" data-action="export">نسخه‌ها</button></div><div class="filters-row"><button class="filter-chip active">همه</button><button class="filter-chip">فعال</button><button class="filter-chip">حالت سایه</button><button class="filter-chip">پیش‌نویس</button></div><div class="rules-list">
      ${[["تراکنش از دستگاه جدید", "موبایل‌بانک · شدت زیاد · ویرایش ۲ ساعت پیش", true], ["افزایش غیرعادی سرعت تراکنش", "کارت · شدت بحرانی · ویرایش دیروز", true], ["تغییر مشخصات و انتقال سریع", "چندکاناله · شدت زیاد · حالت سایه", false], ["ورودهای ناموفق متوالی", "اینترنت‌بانک · شدت متوسط · ویرایش ۱۲ آذر", true], ["الگوی تراکنش پذیرنده", "درگاه · شدت متوسط · در انتظار تأیید", false]].map((r, i) => `<div class="rule-row"><span class="nav-symbol">⚙</span><span class="rule-copy"><strong>${r[0]}</strong><small>${r[1]} · R-${String(104-i).padStart(3,"0")}</small></span><button class="switch ${r[2] ? "on" : ""}" data-switch aria-label="تغییر وضعیت قانون"></button><button class="text-link" data-rule="${i}">ویرایش</button></div>`).join("")}
    </div></section><aside class="side-panel"><section class="card side-info"><h3>چرخه انتشار</h3>${["پیش‌نویس", "آزمون تاریخی", "بازبینی همتا", "تأیید دو مرحله‌ای", "انتشار سایه‌ای"].map((x, i) => `<div class="info-row"><span>${x}</span><strong>${i < 3 ? "✓" : "○"}</strong></div>`).join("")}</section><div class="notice-box">انتشار قانون باید نسخه‌دار و دارای تأیید باشد. در نمونه، تغییرها فقط نمایشی هستند.</div></aside></div>`;
  if (id === "explain") return `${heading("هوش مصنوعی توضیح‌پذیر", "تجزیه دلایل امتیاز ریسک و مشاهده سهم عوامل در یک هشدار نمونه.", "انتخاب هشدار")}
    <section class="card" style="margin-bottom:14px"><div class="card-header"><div><h2 class="card-title">تحلیل هشدار AL-20481</h2><p class="card-caption">امتیاز نمایشی · مدل رفتار تراکنش نسخه ۲.۴</p></div>${riskBadge("بحرانی")}</div>
      <div class="explain-grid"><div><div class="score-ring"><div class="score-ring-content"><strong>۹۴</strong><small>امتیاز ریسک</small></div></div><div style="text-align:center">${riskBadge("نیازمند بررسی انسانی")}</div></div><div><h3 class="card-title" style="margin:10px 0 14px">عوامل اثرگذار در امتیاز</h3><div class="factor-list">
        ${[["دستگاه برای حساب جدید است", 92, "اثر زیاد"], ["مبلغ از رفتار معمول فاصله دارد", 84, "اثر زیاد"], ["تراکنش خارج از ساعت معمول", 57, "اثر متوسط"], ["مقصد در سابقه حساب ثبت نشده", 42, "اثر متوسط"]].map((x) => `<div><div class="factor-head"><span>${x[0]}</span><strong>${x[2]}</strong></div><div class="progress-track"><i style="width:${x[1]}%"></i></div></div>`).join("")}
      </div><div class="notice-box info" style="margin-top:15px">این امتیاز توضیح کمکی برای تحلیل‌گر است؛ به‌تنهایی مبنای مسدودسازی یا تصمیم قطعی نیست.</div></div></div></section>
      <div class="module-grid"><section class="card side-info"><h3>توضیح مدل</h3><div class="info-row"><span>مدل</span><strong>رفتار تراکنش v2.4</strong></div><div class="info-row"><span>حالت اجرا</span><strong>ارزیابی نمایشی</strong></div><div class="info-row"><span>کالیبراسیون</span><strong>آخرین ارزیابی: ۱۴۰۵/۰۹/۲۰</strong></div></section><section class="card side-info"><h3>قوانین فعال‌شده</h3><div class="info-row"><span>R-104 · دستگاه جدید</span><strong>فعال</strong></div><div class="info-row"><span>R-087 · سرعت تراکنش</span><strong>فعال</strong></div><div class="info-row"><span>نسخه سیاست</span><strong>POL-12</strong></div></section></div>`;
  if (id === "executive") return `${heading("داشبورد مدیریتی", "شاخص‌های تجمیعی و روند عملکرد برای تصمیم‌گیری مدیریتی.", "گزارش دوره‌ای")}
    ${statCards([["زیان پیشگیری‌شده*", "۳٫۸", "↑ ۱۸٪", "میلیارد ریال · برآورد نمونه"], ["نرخ کشف موارد تأییدشده", "۸۲٪", "↑ ۴٪", "در داده ارزیابی نمایشی"], ["کاهش زمان رسیدگی", "۲۹٪", "↑ ۶٪", "نسبت به خط مبنای فرضی"], ["هشدارهای کاذب", "۱۴٪", "↓ ۳٪", "در نمونه آزمایشی"]])}
    <div class="dashboard-grid"><section class="card chart-card"><div class="card-header"><div><h2 class="card-title">روند عملکرد ماهانه</h2><p class="card-caption">شاخص‌های نمونه؛ ارقام مالی تضمین عملکرد نیستند</p></div><select class="select-control"><option>۶ ماه گذشته</option></select></div><div class="chart-wrap"><div class="chart-grid"><span></span><span></span><span></span><span></span></div><svg class="chart-svg" viewBox="0 0 720 180" preserveAspectRatio="none"><path d="M0 145 C90 132 95 120 170 128 S260 95 330 105 S420 72 500 81 S590 47 650 57 S690 30 720 28" fill="none" stroke="#39aa91" stroke-width="3" vector-effect="non-scaling-stroke"/><path d="M0 162 C80 155 100 148 170 151 S250 135 330 139 S430 112 500 122 S590 96 650 102 S694 77 720 82" fill="none" stroke="#b8c9cd" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><div class="chart-labels"><span>تیر</span><span>مرداد</span><span>شهریور</span><span>مهر</span><span>آبان</span><span>آذر</span></div></div></section>
      <section class="card side-info"><h3>تفکیک موارد تأییدشده</h3>${[["تصاحب حساب", 72, 32], ["تقلب کارتی", 56, 25], ["پرداخت غیرعادی", 44, 19], ["سایر", 29, 13]].map((x) => `<div class="bar-row"><span>${x[0]}</span><div class="channel-track"><i style="width:${x[1]}%"></i></div><strong>${x[2]}٪</strong></div>`).join("")}</section></div>
      <div class="notice-box info" style="margin-top:14px">* برآورد منافع در این نمونه کاملاً ساختگی است. منفعت واقعی باید با خط مبنا و روش انتساب معتبر محاسبه شود.</div>`;
  if (id === "stream") return `${heading("جریان تراکنش زنده", "شبیه‌ساز رویدادهای تراکنش، هشدار و کانال دیجیتال؛ داده‌ها ساختگی‌اند.", `<span>${streamActive ? "Ⅱ" : "▶"}</span> ${streamActive ? "توقف شبیه‌ساز" : "ادامه شبیه‌ساز"}`)}
    ${statCards([["رویداد در ثانیه", `<span data-stream-count>${streamActive ? "۲,۴۸۶" : "۰"}</span>`, streamActive ? "فعال" : "متوقف", "تولید محلی"], ["تأخیر نمایشی", `<span data-stream-delay>۴۲ ms</span>`, "نمونه تصادفی", "اندازه‌گیری واقعی نیست"], ["تراکنش‌های این نشست", faNum(simulationTick + liveTransactions.length), "شبیه‌سازی", "از زمان بازشدن صفحه"], ["منابع رویداد", "۶", "ساختگی", "بدون اتصال خارجی"]])}
    <div class="module-grid"><section class="card"><div class="card-header"><div><h2 class="card-title">جریان رویدادها</h2><p class="card-caption">پردازش محلی در مرورگر · ${streamActive ? "در حال تولید داده ساختگی" : "متوقف"}</p></div><div class="stream-status"><i class="live-dot" style="${streamActive ? "" : "background:#708399;box-shadow:none"}"></i>${streamActive ? "شبیه‌ساز فعال" : "متوقف"}</div></div><div style="padding:0 16px"><div class="stream-bars" data-stream-bars>${Array.from({ length: 42 }, (_, i) => `<i style="height:${20 + ((i*17 + 23) % 70)}%"></i>`).join("")}</div></div>
      <div class="table-wrap"><table><thead><tr><th>زمان</th><th>منبع آزمایشی</th><th>نوع رویداد</th><th>حساب / کانال</th><th>شهر نمونه</th><th>ریسک</th><th>ماهیت داده</th></tr></thead><tbody data-stream-transactions>${renderStreamTransactions()}</tbody></table></div></section><aside class="side-panel"><section class="card side-info"><h3>اجزای شبیه‌ساز</h3>${[["مولد تراکنش ساختگی", "فعال"], ["تولیدکننده هشدار نمونه", "فعال"], ["نقشه نقاط نمونه", "فعال"], ["شبیه‌ساز استعلام محلی", "دستی"]].map((x) => `<div class="info-row"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("")}</section><div class="notice-box info">این صفحه جریان زنده را فقط در خود مرورگر شبیه‌سازی می‌کند؛ Kafka، بانک و هیچ سامانه بیرونی متصل نیستند.</div></aside></div>`;
  if (id === "models") return `${heading("مدیریت مدل‌ها", "نسخه‌بندی، ارزیابی و گردش تأیید مدل‌های تشخیص در محیط نمایشی.", "ثبت مدل")}
    ${statCards([["مدل‌های ثبت‌شده", "۸", "۲ فعال", "در کاتالوگ نمونه"], ["در حالت سایه", "۳", "بدون اثر تصمیمی", "در حال ارزیابی"], ["نیازمند بازبینی", "۱", "تغییر داده", "هشدار drift"], ["آخرین ارزیابی", "امروز", "۱۰:۲۸", "آزمون ساختگی"]])}
    <div class="module-grid"><section class="card"><div class="card-header"><div><h2 class="card-title">کاتالوگ مدل</h2><p class="card-caption">مدل‌ها قبل از انتشار نیازمند ارزیابی و تأیید هستند.</p></div><button class="button" data-action="export">گزارش ارزیابی</button></div><div style="padding:0 15px 15px">
      ${[["رفتار تراکنش", "fraud-transaction · v2.4", "فعال · پایش‌شده", "۰٫۸۶", "۰٫۷۹"], ["تشخیص تصاحب حساب", "account-takeover · v1.8", "حالت سایه", "۰٫۸۱", "۰٫۷۴"], ["ناهنجاری پذیرنده", "merchant-anomaly · v0.9", "در انتظار تأیید", "۰٫۷۳", "۰٫۶۸"]].map((m, i) => `<article class="model-card"><div class="model-top"><div><strong>${m[0]}</strong><small>${m[1]}</small></div>${riskBadge(m[2].includes("فعال") ? "فعال" : m[2].includes("سایه") ? "متوسط" : "نیازمند بررسی")}</div><div class="model-metrics"><span>Precision<b>${m[3]}</b></span><span>Recall<b>${m[4]}</b></span><span>وضعیت انتشار<b>${m[2].split(" · ")[0]}</b></span></div><div style="display:flex;justify-content:flex-end;gap:7px;margin-top:12px"><button class="button" data-model="${i}">جزئیات ارزیابی</button><button class="button ${i === 1 ? "button-primary" : ""}" data-deploy="${i}" ${i !== 1 ? "disabled" : ""}>انتشار آزمایشی</button></div></article>`).join("")}
      </div></section><aside class="side-panel"><section class="card side-info"><h3>چک‌لیست حاکمیت مدل</h3>${["نسخه و مالک مشخص", "داده ارزیابی ثبت‌شده", "آزمون زمانی انجام‌شده", "تأیید انسانی انتشار"].map((x, i) => `<div class="info-row"><span>${x}</span><strong>${i < 3 ? "✓" : "○"}</strong></div>`).join("")}</section><div class="notice-box">انتشار مدل در این نمونه هیچ مدل واقعی را فعال نمی‌کند.</div></aside></div>`;
  return renderDashboard();
}

function filterAlerts(rows) {
  return rows.filter((row) => {
    const matchesSearch = !searchTerm || `${row.id} ${row.subject} ${row.entity} ${row.channel}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = alertFilter === "همه" || row.severity === alertFilter;
    return matchesSearch && matchesFilter;
  });
}

function render() {
  renderNav();
  const module = modules.find((item) => item.id === currentPage);
  document.getElementById("breadcrumb-current").textContent = module?.label || "نمای کلی";
  if (currentPage === "overview") content.innerHTML = renderDashboard();
  else if (currentPage === "alerts") content.innerHTML = renderAlerts();
  else if (currentPage === "cases") content.innerHTML = renderCases();
  else content.innerHTML = renderGeneric(currentPage);
}

function showToast(message) {
  const region = document.getElementById("toast-region");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.remove("open");
}

function openAlert(alertId) {
  const item = alerts.find((alert) => alert.id === alertId);
  if (!item) return;
  document.getElementById("drawer-content").innerHTML = `<div class="drawer-header"><div><div class="eyebrow">هشدار · ${item.id}</div><h2>${item.subject}</h2>${riskBadge(item.severity)}</div><button class="drawer-close" data-close-drawer aria-label="بستن">×</button></div>
    <div class="drawer-section"><h3>خلاصه رخداد</h3><div class="info-row"><span>موجودیت</span><strong>${item.entity}</strong></div><div class="info-row"><span>کانال</span><strong>${item.channel}</strong></div><div class="info-row"><span>مبلغ</span><strong>${item.amount}</strong></div><div class="info-row"><span>زمان</span><strong>${item.time}</strong></div><div class="info-row"><span>امتیاز ریسک</span><strong>${faNum(item.risk)} از ۱۰۰</strong></div></div>
    <div class="drawer-section"><h3>دلیل هشدار</h3><p>${item.reason}. سامانه این مورد را برای بررسی انسانی پیشنهاد کرده است؛ این سیگنال به‌تنهایی اثبات تخلف نیست.</p><div class="filters-row" style="padding:0"><span class="badge badge-info">قانون R-104</span><span class="badge badge-info">مدل v2.4</span><span class="badge badge-neutral">حالت نمایشی</span></div></div>
    <div class="drawer-section"><h3>رویدادهای مرتبط</h3><div class="timeline">${["تراکنش ثبت و ارزیابی شد", "عامل ریسک: دستگاه جدید شناسایی شد", "هشدار برای بررسی انسانی ایجاد شد"].map((x, i) => `<div class="timeline-item"><span class="timeline-rail"><i></i></span><span class="timeline-copy"><strong>${x}</strong><small>${i === 0 ? item.time : `${i * 2 + 1} دقیقه پیش`}</small></span></div>`).join("")}</div></div>
    <div class="drawer-actions"><button class="button button-primary" data-create-case="${item.id}">ایجاد پرونده</button><button class="button" data-action="assign">تخصیص به من</button><button class="button button-danger" data-action="dismiss">بستن هشدار</button></div>`;
  drawer.classList.add("open");
  backdrop.classList.add("open");
}

function openCase(caseId) {
  const item = cases.find((entry) => entry.id === caseId);
  if (!item) return;
  document.getElementById("drawer-content").innerHTML = `<div class="drawer-header"><div><div class="eyebrow">پرونده · ${item.id}</div><h2>${item.subject}</h2>${riskBadge(item.priority)}</div><button class="drawer-close" data-close-drawer aria-label="بستن">×</button></div>
    <div class="drawer-section"><h3>مشخصات پرونده</h3><div class="info-row"><span>نوع</span><strong>${item.type}</strong></div><div class="info-row"><span>موجودیت</span><strong>${item.entity}</strong></div><div class="info-row"><span>مسئول</span><strong>${item.owner}</strong></div><div class="info-row"><span>وضعیت</span><strong>${item.status}</strong></div><div class="info-row"><span>مهلت</span><strong>${item.due}</strong></div></div>
    <div class="drawer-section"><h3>چک‌لیست بررسی</h3>${["تأیید اطلاعات موجود در پرونده", "بازبینی رویدادها و شواهد", "ثبت نتیجه و دلیل تصمیم"].map((x) => `<div class="info-row"><span>${x}</span><strong>○</strong></div>`).join("")}</div>
    <div class="drawer-section"><h3>یادداشت تحلیل‌گر</h3><textarea id="case-note" rows="3" placeholder="یادداشت نمونه را وارد کنید..." style="width:100%;padding:9px;border:1px solid #e5ebed;border-radius:7px;resize:vertical"></textarea><button class="button" style="margin-top:8px" data-save-note>ثبت یادداشت</button></div>
    <div class="drawer-actions"><button class="button button-primary" data-case-resolve="${item.id}">ثبت نتیجه بررسی</button><button class="button" data-action="assign">تخصیص به من</button></div>`;
  drawer.classList.add("open");
  backdrop.classList.add("open");
}

function openGenericDetail(id, rowIndex) {
  const data = genericData[id];
  const row = data?.rows[rowIndex];
  if (!row) return;
  const title = row[0];
  document.getElementById("drawer-content").innerHTML = `<div class="drawer-header"><div><div class="eyebrow">${data.title}</div><h2>${title}</h2>${riskBadge(row[row.length - 1])}</div><button class="drawer-close" data-close-drawer aria-label="بستن">×</button></div>
    <div class="drawer-section"><h3>جزئیات نمونه</h3>${data.columns.map((column, i) => `<div class="info-row"><span>${column}</span><strong>${row[i]}</strong></div>`).join("")}</div>
    <div class="drawer-section"><h3>توضیح</h3><p>این اطلاعات صرفاً ساختگی و برای نمایش تعامل رابط کاربری هستند. هیچ استعلام یا عملیات واقعی انجام نشده است.</p></div>
    <div class="drawer-actions"><button class="button button-primary" data-action="open-related">مشاهده موارد مرتبط</button><button class="button" data-action="assign">ارجاع برای بررسی</button></div>`;
  drawer.classList.add("open");
  backdrop.classList.add("open");
}

function openConnectorDetail(index) {
  const system = inquirySystems[index];
  if (!system) return;
  document.getElementById("drawer-content").innerHTML = `<div class="drawer-header"><div><div class="eyebrow">${system.group} · کاتالوگ اولیه</div><h2>${system.name}</h2>${inquiryStatusBadge(system)}</div><button class="drawer-close" data-close-drawer aria-label="بستن">×</button></div>
    <div class="drawer-section"><h3>دامنه پیشنهادی</h3><p>${system.purpose}. دامنه نهایی داده و نوع استعلام باید با مالک سامانه و واحد حقوقی بانک توافق و مستند شود.</p></div>
    <div class="drawer-section"><h3>وضعیت و پیش‌نیازها</h3><div class="info-row"><span>دسترسی واقعی</span><strong>غیرفعال</strong></div><div class="info-row"><span>پیش‌نیاز</span><strong>${system.access}</strong></div><div class="info-row"><span>آزمون محلی آخر</span><strong>${system.testedAt || "اجرا نشده"}</strong></div><div class="info-row"><span>زمان شبیه‌سازی</span><strong>${system.testLatency ? `${faNum(system.testLatency)} ms` : "—"}</strong></div></div>
    <div class="notice-box info">این کاتالوگ صرفاً برای طراحی است. نمونه هیچ API را فراخوانی نمی‌کند و این ردیف تأییدکننده دسترسی یا امکان فنی سامانه نیست.</div>
    <div class="drawer-actions"><button class="button button-primary" data-simulate-connector="${index}">اجرای سناریوی محلی</button><button class="button" data-action="request-connector">ثبت نیازمندی اتصال</button></div>`;
  drawer.classList.add("open");
  backdrop.classList.add("open");
}

function navigate(id) {
  currentPage = id;
  searchTerm = "";
  document.getElementById("global-search").value = "";
  document.getElementById("sidebar").classList.remove("open");
  closeDrawer();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) { navigate(pageButton.dataset.page); return; }
  const alertButton = event.target.closest("[data-alert]");
  if (alertButton) { openAlert(alertButton.dataset.alert); return; }
  const caseButton = event.target.closest("[data-case]");
  if (caseButton) { openCase(caseButton.dataset.case); return; }
  const genericButton = event.target.closest("[data-generic]");
  if (genericButton) { openGenericDetail(genericButton.dataset.generic, Number(genericButton.dataset.row)); return; }
  const connectorButton = event.target.closest("[data-connector]");
  if (connectorButton) { openConnectorDetail(Number(connectorButton.dataset.connector)); return; }
  const integrationGroupButton = event.target.closest("[data-integration-group]");
  if (integrationGroupButton) { integrationGroup = integrationGroupButton.dataset.integrationGroup; render(); return; }
  const connectorSimulation = event.target.closest("[data-simulate-connector]");
  if (connectorSimulation) { simulateOneInquiry(Number(connectorSimulation.dataset.simulateConnector)); return; }
  const filter = event.target.closest("[data-filter]");
  if (filter) { alertFilter = filter.dataset.filter; render(); return; }
  const close = event.target.closest("[data-close-drawer]");
  if (close || event.target === backdrop) { closeDrawer(); return; }
  const createCase = event.target.closest("[data-create-case]");
  if (createCase) {
    const alertItem = alerts.find((item) => item.id === createCase.dataset.createCase);
    const newId = `CS-${String(843 + cases.length - 4).padStart(5, "0")}`;
    cases.unshift({ id: newId, subject: alertItem.subject, entity: alertItem.entity, owner: "مریم نادری", priority: alertItem.severity, status: "در انتظار", due: "امروز، ۱۷:۰۰", type: "بررسی هشدار" });
    closeDrawer(); navigate("cases"); showToast(`پرونده ${newId} در محیط نمایشی ایجاد شد.`); return;
  }
  const resolve = event.target.closest("[data-case-resolve]");
  if (resolve) {
    const item = cases.find((entry) => entry.id === resolve.dataset.caseResolve);
    if (item) item.status = "مختومه · بررسی شد";
    closeDrawer(); render(); showToast("نتیجه پرونده در نمونه ثبت شد."); return;
  }
  const saveNote = event.target.closest("[data-save-note]");
  if (saveNote) { showToast("یادداشت در نمونه ثبت شد."); return; }
  const switchButton = event.target.closest("[data-switch]");
  if (switchButton) { switchButton.classList.toggle("on"); showToast("وضعیت نمایشی قانون تغییر کرد؛ انتشار واقعی انجام نشد."); return; }
  const primary = event.target.closest('[data-action="primary"]');
  if (primary) {
    if (currentPage === "stream") {
      streamActive = !streamActive; render(); showToast(streamActive ? "جریان نمایشی ادامه یافت." : "جریان نمایشی متوقف شد."); return;
    }
    if (currentPage === "integrations") { simulateAllInquiries(); return; }
    if (currentPage === "alerts") { showToast("هشدار آزمایشی جدید ساخته شد."); return; }
    if (currentPage === "cases") { showToast("فرم ایجاد پرونده در نسخه بعدی نمونه افزوده می‌شود."); return; }
    showToast(`عملیات «${primary.textContent.trim()}» در محیط نمایشی ثبت شد.`); return;
  }
  const action = event.target.closest("[data-action]");
  if (action) {
    const type = action.dataset.action;
    if (type === "export") showToast("گزارش ساختگی آماده شد؛ فایل واقعی تولید یا ارسال نشد.");
    else if (type === "apply-dashboard-filters") showToast("فیلترهای داشبورد روی داده‌های نمایشی اعمال شدند.");
    else if (type === "run-demo-scenario") {
      for (let index = 0; index < 4; index += 1) generateTransaction(index === 0);
      updateLiveViews();
      showToast("سناریوی محلی اجرا شد: تراکنش، هشدار و نقاط نقشه به‌روزرسانی شدند؛ داده‌ها ساختگی‌اند.");
    }
    else if (type === "request-connector") showToast("نیازمندی اتصال به فهرست اقدامات نمایشی افزوده شد؛ درخواستی ارسال نشده است.");
    else if (type === "assign") showToast("مورد به مریم نادری تخصیص یافت (نمایشی).");
    else if (type === "dismiss") { closeDrawer(); showToast("هشدار در نمونه بسته شد."); }
    else if (type === "add-note") showToast("یادداشت جدید آماده ثبت است.");
    else if (type === "graph-expand") showToast("نمای تمام‌صفحه گراف در نمونه فعال شد.");
    else if (type === "customer-open") showToast("نمای کامل مشتری ساختگی باز شد.");
    else if (type === "open-related") showToast("موارد مرتبط ساختگی بارگذاری شدند.");
    return;
  }
  const node = event.target.closest("[data-node]");
  if (node) { showToast(`گره «${node.dataset.node}» انتخاب شد؛ داده مستعار و نمایشی است.`); return; }
  const region = event.target.closest("[data-region]");
  if (region) {
    selectedMapRegion = mapRegions.find((item) => item.city === region.dataset.region) || selectedMapRegion;
    const tooltip = document.querySelector("[data-map-tooltip]");
    if (tooltip) tooltip.innerHTML = `<strong>${selectedMapRegion.city}</strong><span>${faNum(selectedMapRegion.count)} رویداد آزمایشی</span>`;
    showToast(`${selectedMapRegion.city}: ${faNum(selectedMapRegion.count)} رویداد ساختگی در نقشه نمونه.`);
    return;
  }
  const model = event.target.closest("[data-model]");
  if (model) { showToast("گزارش ارزیابی نمونه مدل نمایش داده شد."); return; }
  const deploy = event.target.closest("[data-deploy]");
  if (deploy) { showToast("انتشار آزمایشی ثبت شد؛ هیچ مدلی در محیط واقعی فعال نشد."); return; }
  const rule = event.target.closest("[data-rule]");
  if (rule) { showToast("ویرایش قانون در پیش‌نویس نمایشی باز شد."); }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "global-search") {
    searchTerm = event.target.value.trim();
    if (currentPage !== "alerts") {
      currentPage = "alerts";
      closeDrawer();
      render();
      document.getElementById("sidebar").classList.remove("open");
    } else {
      render();
    }
    const input = document.getElementById("global-search");
    input.value = searchTerm;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
  if (event.target.matches("[data-table-search]")) {
    const term = event.target.value.toLowerCase();
    const table = event.target.closest(".card").querySelector("tbody");
    table.querySelectorAll("tr").forEach((row) => { row.hidden = !row.textContent.toLowerCase().includes(term); });
  }
});

document.getElementById("mobile-menu").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("notification-button").addEventListener("click", () => showToast("۳ اعلان خوانده‌نشده در محیط نمایشی."));
document.getElementById("profile-button").addEventListener("click", () => showToast("حساب تحلیل‌گر نمایشی · دسترسی محدود"));
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("global-search").focus();
  }
  if (event.key === "Escape") { closeDrawer(); document.getElementById("sidebar").classList.remove("open"); }
});
backdrop.addEventListener("click", closeDrawer);

render();
simulationTimer = window.setInterval(() => {
  if (!streamActive) return;
  generateTransaction();
  updateLiveViews();
}, 2600);
