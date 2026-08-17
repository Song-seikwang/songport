import { docs, siteConfig } from "@/data/portfolio";

const stats = [
  { label: "등록 문서", value: `${docs.length}건` },
  { label: "문서 카테고리", value: "7종" },
  { label: "적용 규격", value: "ASME·API·KS" },
];

export default function Hero() {
  return (
    <section
      id="intro"
      className="border-b border-zinc-200 bg-gradient-to-br from-zinc-900 via-zinc-800 to-blue-950 px-6 py-24 dark:border-zinc-800"
    >
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
          Engineering Plant Document Hub
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          {siteConfig.name}
        </h1>
        <p className="mt-2 text-xl text-zinc-300">{siteConfig.nameEn}</p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">
          플랜트 엔지니어링에 필요한 각종 사양서(Spec.), 데이터시트(Data Sheet), 도면(Drawing),
          규격(Standard), 보고서(Report), 매뉴얼(Manual), 절차서(Procedure)를 한 곳에서 검색·열람할
          수 있습니다.
        </p>

        <div className="mt-10 flex flex-wrap gap-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-zinc-700 bg-zinc-800/60 px-6 py-4 text-center"
            >
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="mt-1 text-xs text-zinc-400">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <a
            href="#catalog"
            className="inline-block rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            문서 카탈로그 보기 →
          </a>
        </div>
      </div>
    </section>
  );
}
