export type Language = "en" | "zh" | "ms";

export const LANGUAGES: { code: Language; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "zh", label: "中文", short: "中" },
  { code: "ms", label: "Bahasa Melayu", short: "MS" },
];

export type Dictionary = {
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    callNow: string;
  };
  hero: {
    since: string;
    title1: string;
    title2: string;
    subtitle: string;
    ctaWhatsapp: string;
    ctaCall: string;
    badge1: string;
    badge2: string;
    badge3: string;
    cardTagline: string;
    cardItems: string[];
  };
  services: {
    tag: string;
    title: string;
    subtitle: string;
    items: { title: string; desc: string }[];
  };
  about: {
    tag: string;
    title: string;
    p1: string;
    p2: string;
    stat1Label: string;
    stat1Value: string;
    stat2Label: string;
    stat2Value: string;
    stat3Label: string;
    stat3Value: string;
  };
  contact: {
    tag: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    whatsappLabel: string;
    facebookLabel: string;
    hoursLabel: string;
    hours: string;
    directions: string;
    message: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    contact: string;
    rights: string;
  };
};

const en: Dictionary = {
  nav: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    callNow: "Call Now",
  },
  hero: {
    since: "Trusted Since 1992",
    title1: "Computer Repair &",
    title2: "IT Solutions Experts",
    subtitle:
      "From laptop repairs and speed upgrades to AutoCount accounting software and printer servicing — Megalink System has been serving Johor Bahru for over 30 years.",
    ctaWhatsapp: "WhatsApp Us",
    ctaCall: "Call Us",
    badge1: "30+ Years Experience",
    badge2: "Same-Day Diagnosis",
    badge3: "Trade-In Accepted",
    cardTagline: "Computer Service",
    cardItems: [
      "Laptop & Desktop Repair",
      "SSD & RAM Upgrade",
      "AutoCount Accounting",
      "Printer Servicing",
      "Monitors & Accessories",
    ],
  },
  services: {
    tag: "What We Do",
    title: "Our Services",
    subtitle:
      "Professional, friendly, and honest IT services for homes and small businesses.",
    items: [
      {
        title: "Computer & Laptop Repair",
        desc: "Diagnose and repair hardware faults, virus removal, OS reinstall, and speed upgrades with SSD and RAM.",
      },
      {
        title: "AutoCount Accounting Software",
        desc: "Authorized AutoCount setup, installation, training, and after-sales support for your business.",
      },
      {
        title: "Printer Repair & Servicing",
        desc: "Inkjet and laser printer repair, roller replacement, head cleaning, and toner refills.",
      },
      {
        title: "Accessories & Spare Parts",
        desc: "Genuine parts and accessories — keyboards, chargers, cables, hard disks, SSDs, and more.",
      },
      {
        title: "Computer Trade-In",
        desc: "Trade in your old PC or laptop and upgrade to a better machine at a fair price.",
      },
      {
        title: "New & Used Monitors",
        desc: "Quality new and second-hand monitors tested and warranted for home and office use.",
      },
    ],
  },
  about: {
    tag: "About Us",
    title: "Your Neighbourhood Computer Expert",
    p1: "Megalink System has been the go-to computer service shop in Taman Daya, Johor Bahru since 1992. Founded and run by Mr Kong, we take pride in fair pricing, honest advice, and reliable repairs.",
    p2: "Whether it's a slow laptop, a broken printer, or setting up AutoCount for your business, we're here to help — in English, 中文, or Bahasa Melayu.",
    stat1Label: "Years Serving JB",
    stat1Value: "30+",
    stat2Label: "Happy Customers",
    stat2Value: "10K+",
    stat3Label: "Repairs Completed",
    stat3Value: "20K+",
  },
  contact: {
    tag: "Visit Us",
    title: "Get In Touch",
    subtitle:
      "Walk in, call, or message us on WhatsApp. We're happy to help.",
    addressLabel: "Address",
    address:
      "17, Jln Sagu 15, Taman Daya, 81100 Johor Bahru, Johor Darul Ta'zim, Malaysia",
    phoneLabel: "Phone",
    whatsappLabel: "WhatsApp",
    facebookLabel: "Facebook",
    hoursLabel: "Business Hours",
    hours: "Mon – Fri: 9:00 AM – 5:30 PM • Sat: 9:00 AM – 1:00 PM • Sun: Closed",
    directions: "Get Directions",
    message: "Chat on WhatsApp",
  },
  footer: {
    tagline: "Computer service & IT solutions in Johor Bahru since 1992.",
    quickLinks: "Quick Links",
    contact: "Contact",
    rights: "All rights reserved.",
  },
};

const zh: Dictionary = {
  nav: {
    home: "首页",
    services: "服务",
    about: "关于我们",
    contact: "联系我们",
    callNow: "立即致电",
  },
  hero: {
    since: "自 1992 年值得信赖",
    title1: "专业电脑维修 &",
    title2: "资讯科技方案",
    subtitle:
      "从笔记本电脑维修、速度升级，到 AutoCount 记账软体与打印机维修 — Megalink System 服务新山超过 30 年。",
    ctaWhatsapp: "WhatsApp 联络",
    ctaCall: "致电我们",
    badge1: "30+ 年经验",
    badge2: "当日诊断",
    badge3: "接受以旧换新",
    cardTagline: "电脑维修服务",
    cardItems: [
      "笔记本与台式电脑维修",
      "SSD 与内存升级",
      "AutoCount 记账软体",
      "打印机保养与维修",
      "显示器与周边配件",
    ],
  },
  services: {
    tag: "我们的服务",
    title: "专业服务项目",
    subtitle: "为家庭与中小企业提供专业、诚恳、可靠的 IT 服务。",
    items: [
      {
        title: "电脑与笔记本电脑维修",
        desc: "硬件故障诊断与维修、杀毒、重装系统，以及 SSD 和内存升级提速。",
      },
      {
        title: "AutoCount 记账软体",
        desc: "AutoCount 授权安装、培训以及售后服务，助您的生意井井有条。",
      },
      {
        title: "打印机维修与保养",
        desc: "喷墨与激光打印机维修、滚轮更换、打印头清洗与碳粉补充。",
      },
      {
        title: "配件与备件",
        desc: "原装配件与周边 — 键盘、充电器、数据线、硬盘、SSD 等一应俱全。",
      },
      {
        title: "电脑回收 / 以旧换新",
        desc: "以旧换新您的电脑或笔记本，价格公道，升级更划算。",
      },
      {
        title: "全新 / 二手显示器",
        desc: "经过测试、附保修的新与二手显示器，适合家用与办公室使用。",
      },
    ],
  },
  about: {
    tag: "关于我们",
    title: "您身边的电脑专家",
    p1: "自 1992 年以来，Megalink System 一直是新山 Taman Daya 社区信赖的电脑服务店。由 Mr Kong 亲自主理，我们坚持公道价格、诚实建议和可靠维修。",
    p2: "无论是笔记本变慢、打印机坏了、还是要为公司安装 AutoCount — 我们都乐意以英语、中文或马来语为您服务。",
    stat1Label: "服务新山年数",
    stat1Value: "30+",
    stat2Label: "满意客户",
    stat2Value: "10K+",
    stat3Label: "完成维修",
    stat3Value: "20K+",
  },
  contact: {
    tag: "欢迎光临",
    title: "联系我们",
    subtitle: "欢迎亲临、来电，或通过 WhatsApp 联络我们。",
    addressLabel: "地址",
    address:
      "17, Jln Sagu 15, Taman Daya, 81100 Johor Bahru, Johor Darul Ta'zim, Malaysia",
    phoneLabel: "电话",
    whatsappLabel: "WhatsApp",
    facebookLabel: "Facebook",
    hoursLabel: "营业时间",
    hours: "星期一至五：上午 9:00 – 下午 5:30 • 星期六：上午 9:00 – 下午 1:00 • 星期日休息",
    directions: "地图导航",
    message: "WhatsApp 联络",
  },
  footer: {
    tagline: "自 1992 年起，服务新山的电脑维修与 IT 方案。",
    quickLinks: "快速链接",
    contact: "联系方式",
    rights: "版权所有。",
  },
};

const ms: Dictionary = {
  nav: {
    home: "Laman Utama",
    services: "Perkhidmatan",
    about: "Tentang Kami",
    contact: "Hubungi",
    callNow: "Hubungi Kami",
  },
  hero: {
    since: "Dipercayai Sejak 1992",
    title1: "Pakar Baiki Komputer &",
    title2: "Penyelesaian IT",
    subtitle:
      "Daripada baiki laptop dan naik taraf kelajuan, kepada perisian perakaunan AutoCount dan servis pencetak — Megalink System telah berkhidmat di Johor Bahru lebih 30 tahun.",
    ctaWhatsapp: "WhatsApp Kami",
    ctaCall: "Hubungi Kami",
    badge1: "30+ Tahun Pengalaman",
    badge2: "Diagnosis Hari Sama",
    badge3: "Terima Tukar Beli",
    cardTagline: "Servis Komputer",
    cardItems: [
      "Baiki Laptop & Desktop",
      "Naik Taraf SSD & RAM",
      "Perakaunan AutoCount",
      "Servis Pencetak",
      "Monitor & Aksesori",
    ],
  },
  services: {
    tag: "Perkhidmatan Kami",
    title: "Apa Yang Kami Tawarkan",
    subtitle:
      "Perkhidmatan IT yang profesional, mesra dan jujur untuk rumah serta perniagaan kecil.",
    items: [
      {
        title: "Baiki Komputer & Laptop",
        desc: "Diagnosis dan baiki kerosakan perkakasan, buang virus, pasang semula OS, serta naik taraf kelajuan dengan SSD dan RAM.",
      },
      {
        title: "Perisian Perakaunan AutoCount",
        desc: "Pemasangan, latihan dan sokongan selepas jualan AutoCount yang sah untuk perniagaan anda.",
      },
      {
        title: "Baiki & Servis Pencetak",
        desc: "Baiki pencetak inkjet dan laser, tukar roller, bersihkan kepala cetak, serta isi semula toner.",
      },
      {
        title: "Aksesori & Alat Ganti",
        desc: "Alat ganti dan aksesori tulen — papan kekunci, pengecas, kabel, cakera keras, SSD dan banyak lagi.",
      },
      {
        title: "Tukar Beli Komputer",
        desc: "Tukar beli PC atau laptop lama anda dan naik taraf ke mesin yang lebih baik pada harga berpatutan.",
      },
      {
        title: "Monitor Baru & Terpakai",
        desc: "Monitor baru dan terpakai berkualiti, telah diuji dan bergaransi untuk kegunaan rumah dan pejabat.",
      },
    ],
  },
  about: {
    tag: "Tentang Kami",
    title: "Pakar Komputer Di Kejiranan Anda",
    p1: "Megalink System telah menjadi kedai servis komputer pilihan di Taman Daya, Johor Bahru sejak 1992. Diasaskan dan diuruskan oleh Mr Kong, kami berbangga dengan harga berpatutan, nasihat jujur dan baikan yang boleh diharap.",
    p2: "Sama ada laptop perlahan, pencetak rosak, atau pemasangan AutoCount untuk perniagaan anda — kami sedia membantu dalam Bahasa Inggeris, Cina atau Melayu.",
    stat1Label: "Tahun Di JB",
    stat1Value: "30+",
    stat2Label: "Pelanggan Gembira",
    stat2Value: "10K+",
    stat3Label: "Baikan Siap",
    stat3Value: "20K+",
  },
  contact: {
    tag: "Datang Jumpa Kami",
    title: "Hubungi Kami",
    subtitle:
      "Datang ke kedai, hubungi kami, atau mesej di WhatsApp. Kami sedia membantu.",
    addressLabel: "Alamat",
    address:
      "17, Jln Sagu 15, Taman Daya, 81100 Johor Bahru, Johor Darul Ta'zim, Malaysia",
    phoneLabel: "Telefon",
    whatsappLabel: "WhatsApp",
    facebookLabel: "Facebook",
    hoursLabel: "Waktu Operasi",
    hours: "Isnin – Jumaat: 9:00 pagi – 5:30 petang • Sabtu: 9:00 pagi – 1:00 petang • Ahad: Tutup",
    directions: "Dapatkan Arah",
    message: "Sembang di WhatsApp",
  },
  footer: {
    tagline: "Servis komputer & penyelesaian IT di Johor Bahru sejak 1992.",
    quickLinks: "Pautan Pantas",
    contact: "Hubungi",
    rights: "Hak cipta terpelihara.",
  },
};

export const dictionaries: Record<Language, Dictionary> = { en, zh, ms };
