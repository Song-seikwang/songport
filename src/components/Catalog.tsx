"use client";

import { useState, useMemo } from "react";
import { docs, categories, type DocCategory, type Doc } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const FILE_TYPE_BADGE: Record<Doc["fileType"], string> = {
  PDF: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  Excel: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  AutoCAD: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  Word: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  Link: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
};

export default function Catalog() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<DocCategory | "All">("All");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return docs.filter((doc) => {
      const matchCat = activeCategory === "All" || doc.category === activeCategory;
      const matchQuery =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q) ||
        doc.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [query, activeCategory]);

  return (
    <section id="catalog" className="border-t border-zinc-200 px-6 py-20 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="문서 카탈로그"
          subtitle="사양서, 데이터시트, 도면 등 모든 기술 문서를 검색하고 열람하세요."
        />

        {/* Search & Filter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <input
            type="text"
            placeholder="제목, 설명, 태그로 검색..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:ring-blue-800 sm:max-w-sm"
          />
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {filtered.length}건 표시 중
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory("All")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeCategory === "All"
                ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                : "border border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
            }`}
          >
            전체
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat.name
                  ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                  : "border border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Document Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center text-zinc-400 dark:text-zinc-600">
            검색 결과가 없습니다.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((doc) => {
              const cat = categories.find((c) => c.name === doc.category);
              return (
                <article
                  key={doc.id}
                  className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  {/* Top row */}
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${cat?.color ?? ""}`}
                    >
                      {cat?.icon} {doc.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${FILE_TYPE_BADGE[doc.fileType]}`}
                    >
                      {doc.fileType}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                    {doc.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {doc.description}
                  </p>

                  {/* Tags */}
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {doc.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {/* Footer */}
                  <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <div className="text-xs text-zinc-400">
                      <span className="font-medium text-zinc-600 dark:text-zinc-300">
                        {doc.revision}
                      </span>{" "}
                      · {doc.date}
                    </div>
                    {doc.url ? (
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-blue-600 transition-colors hover:text-blue-500 dark:text-blue-400"
                      >
                        열람 →
                      </a>
                    ) : (
                      <span className="text-xs text-zinc-400">내부 문서</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
