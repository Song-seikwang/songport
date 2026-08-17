export const siteConfig = {
  name: "송세광",
  nameEn: "Song Se-Kwang",
  title: "Engineering Plant Document Hub",
  subtitle: "플랜트 엔지니어링 자료 통합 관리 시스템",
  email: "seikwang.song@gmail.com",
  company: "Engineering Plant",
  location: "Seoul, South Korea",
};

export const navLinks = [
  { label: "소개", href: "#intro" },
  { label: "문서 카탈로그", href: "#catalog" },
  { label: "카테고리", href: "#categories" },
  { label: "연락처", href: "#contact" },
];

export type DocCategory =
  | "Specifications"
  | "Data Sheets"
  | "Drawings"
  | "Standards"
  | "Reports"
  | "Manuals"
  | "Datasheets"
  | "Procedures";

export type Doc = {
  id: string;
  title: string;
  description: string;
  category: DocCategory;
  tags: string[];
  revision: string;
  date: string;
  url: string | null;
  fileType: "PDF" | "Excel" | "AutoCAD" | "Word" | "Link";
};

export const categories: { name: DocCategory; icon: string; color: string; description: string }[] = [
  {
    name: "Specifications",
    icon: "📋",
    color: "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/30 dark:border-blue-800 dark:text-blue-300",
    description: "장비·시스템·재료에 대한 기술 사양서",
  },
  {
    name: "Data Sheets",
    icon: "📊",
    color: "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-300",
    description: "기기·계측·밸브 등 제품 데이터시트",
  },
  {
    name: "Drawings",
    icon: "📐",
    color: "bg-violet-50 border-violet-200 text-violet-700 dark:bg-violet-950/30 dark:border-violet-800 dark:text-violet-300",
    description: "P&ID, PFD, 일반 배치도, 상세 도면",
  },
  {
    name: "Standards",
    icon: "📌",
    color: "bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-300",
    description: "ASME, API, ISO, KS 등 적용 규격",
  },
  {
    name: "Reports",
    icon: "📝",
    color: "bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-300",
    description: "검사 보고서, 시운전 보고서, 계산서",
  },
  {
    name: "Manuals",
    icon: "📖",
    color: "bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-950/30 dark:border-sky-800 dark:text-sky-300",
    description: "운전 매뉴얼, 유지보수 매뉴얼, IOM",
  },
  {
    name: "Procedures",
    icon: "🔧",
    color: "bg-orange-50 border-orange-200 text-orange-700 dark:bg-orange-950/30 dark:border-orange-800 dark:text-orange-300",
    description: "작업 절차서, 시험 절차서, 안전 절차서",
  },
];

export const docs: Doc[] = [
  // Specifications
  {
    id: "spec-001",
    title: "Pressure Vessel Design Specification",
    description: "압력용기 설계 기준 사양서. ASME Sec. VIII Div.1 적용, 설계 압력·온도·재질 요건 포함.",
    category: "Specifications",
    tags: ["ASME", "압력용기", "설계", "재질"],
    revision: "Rev.3",
    date: "2024-11-15",
    url: null,
    fileType: "PDF",
  },
  {
    id: "spec-002",
    title: "Piping & Valve General Specification",
    description: "배관 및 밸브 일반 사양서. 재질, 등급, 플랜지 규격 및 시험 요건 정의.",
    category: "Specifications",
    tags: ["배관", "밸브", "ASME B31.3", "플랜지"],
    revision: "Rev.5",
    date: "2024-09-30",
    url: null,
    fileType: "PDF",
  },
  {
    id: "spec-003",
    title: "Instrument General Specification",
    description: "계측 기기 일반 사양서. 압력계, 온도계, 유량계 선정 기준 및 설치 요건.",
    category: "Specifications",
    tags: ["계측", "압력계", "온도계", "유량계"],
    revision: "Rev.2",
    date: "2024-08-20",
    url: null,
    fileType: "PDF",
  },
  // Data Sheets
  {
    id: "ds-001",
    title: "Centrifugal Pump Datasheet – Feed Pump P-101",
    description: "원심 펌프 P-101 데이터시트. 유량 120 m³/hr, 양정 45 mH₂O, 모터 18.5 kW.",
    category: "Data Sheets",
    tags: ["펌프", "원심", "P-101", "회전기계"],
    revision: "Rev.1",
    date: "2024-10-05",
    url: null,
    fileType: "Excel",
  },
  {
    id: "ds-002",
    title: "Heat Exchanger Datasheet – HE-201",
    description: "쉘앤튜브 열교환기 HE-201 데이터시트. 열교환 면적 85 m², TEMA R 기준 적용.",
    category: "Data Sheets",
    tags: ["열교환기", "TEMA", "쉘앤튜브", "HE-201"],
    revision: "Rev.2",
    date: "2024-10-20",
    url: null,
    fileType: "Excel",
  },
  {
    id: "ds-003",
    title: "Control Valve Datasheet – CV-301",
    description: "글로브형 제어밸브 CV-301. Cv=85, 유체 Steam 10 barg, 바디 재질 A216 WCB.",
    category: "Data Sheets",
    tags: ["제어밸브", "CV-301", "스팀", "글로브"],
    revision: "Rev.1",
    date: "2024-11-01",
    url: null,
    fileType: "Excel",
  },
  {
    id: "ds-004",
    title: "Pressure Safety Valve Datasheet – PSV-401",
    description: "안전밸브 PSV-401. Set pressure 15 barg, 배출용량 계산서 포함.",
    category: "Data Sheets",
    tags: ["안전밸브", "PSV", "API 520", "PSV-401"],
    revision: "Rev.1",
    date: "2024-11-10",
    url: null,
    fileType: "Excel",
  },
  // Drawings
  {
    id: "drw-001",
    title: "P&ID – Process Unit 100",
    description: "공정 유닛 100 계장 배관도 (P&ID). 모든 공정 라인·제어루프·안전장치 포함.",
    category: "Drawings",
    tags: ["P&ID", "배관계장도", "공정", "Unit-100"],
    revision: "Rev.6",
    date: "2024-12-01",
    url: null,
    fileType: "AutoCAD",
  },
  {
    id: "drw-002",
    title: "PFD – Overall Process Flow Diagram",
    description: "전체 공정 흐름도. 주요 스트림 물질수지, 열수지 및 운전 조건 명시.",
    category: "Drawings",
    tags: ["PFD", "공정흐름도", "물질수지", "열수지"],
    revision: "Rev.4",
    date: "2024-11-20",
    url: null,
    fileType: "AutoCAD",
  },
  {
    id: "drw-003",
    title: "Plot Plan – Plant General Arrangement",
    description: "플랜트 전체 배치도. 장비 위치, 도로, 배관 라크, 소방설비 배치 포함.",
    category: "Drawings",
    tags: ["배치도", "Plot Plan", "GA", "플랜트"],
    revision: "Rev.3",
    date: "2024-10-15",
    url: null,
    fileType: "AutoCAD",
  },
  // Standards
  {
    id: "std-001",
    title: "ASME B31.3 Process Piping (2022 Ed.)",
    description: "공정 배관 설계·재료·시험 기준. 화학·정유·가스 플랜트 적용 ASME 배관 코드.",
    category: "Standards",
    tags: ["ASME", "B31.3", "배관", "국제규격"],
    revision: "2022 Ed.",
    date: "2022-01-01",
    url: "https://www.asme.org/codes-standards/find-codes-standards/b31-3-process-piping",
    fileType: "Link",
  },
  {
    id: "std-002",
    title: "API 610 – Centrifugal Pumps (12th Ed.)",
    description: "석유·석유화학 및 천연가스 산업용 원심 펌프 사양 기준.",
    category: "Standards",
    tags: ["API", "610", "펌프", "원심"],
    revision: "12th Ed.",
    date: "2021-01-01",
    url: "https://www.api.org/products-and-services/standards/important-standards-announcements/standard610",
    fileType: "Link",
  },
  {
    id: "std-003",
    title: "KS B 6750 압력용기",
    description: "국내 압력용기 설계·제조·검사 기준. 산업통상자원부 고시 기반 KS 규격.",
    category: "Standards",
    tags: ["KS", "압력용기", "국내규격", "KGS"],
    revision: "2020",
    date: "2020-01-01",
    url: null,
    fileType: "PDF",
  },
  // Reports
  {
    id: "rep-001",
    title: "Hydrostatic Test Report – PV-101",
    description: "압력용기 PV-101 수압 시험 보고서. 시험 압력 22.5 barg, 합격 판정 포함.",
    category: "Reports",
    tags: ["수압시험", "PV-101", "검사", "압력용기"],
    revision: "Final",
    date: "2024-09-15",
    url: null,
    fileType: "PDF",
  },
  {
    id: "rep-002",
    title: "Commissioning Report – Feed System",
    description: "원료 공급 시스템 시운전 보고서. 단계별 시운전 결과 및 펀치리스트 포함.",
    category: "Reports",
    tags: ["시운전", "Commissioning", "Feed System", "보고서"],
    revision: "Rev.1",
    date: "2024-12-10",
    url: null,
    fileType: "PDF",
  },
  // Manuals
  {
    id: "man-001",
    title: "Operation & Maintenance Manual – Compressor K-101",
    description: "왕복동 압축기 K-101 운전 및 유지보수 매뉴얼. 시동 절차, 비상정지, 정기 점검 포함.",
    category: "Manuals",
    tags: ["압축기", "K-101", "O&M", "유지보수"],
    revision: "Rev.2",
    date: "2024-08-01",
    url: null,
    fileType: "PDF",
  },
  // Procedures
  {
    id: "proc-001",
    title: "Lockout/Tagout (LOTO) Procedure",
    description: "위험에너지 차단 절차서 (LOTO). 작업 전 에너지 격리 단계 및 확인 사항.",
    category: "Procedures",
    tags: ["LOTO", "안전", "에너지차단", "절차서"],
    revision: "Rev.3",
    date: "2024-07-01",
    url: null,
    fileType: "PDF",
  },
  {
    id: "proc-002",
    title: "Pressure Test Procedure",
    description: "배관·용기 압력시험 절차서. 수압·공압 시험 방법, 판정 기준, 안전 주의사항 포함.",
    category: "Procedures",
    tags: ["압력시험", "절차서", "배관", "안전"],
    revision: "Rev.2",
    date: "2024-06-15",
    url: null,
    fileType: "PDF",
  },
];
