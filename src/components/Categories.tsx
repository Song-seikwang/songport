import { categories } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Categories() {
  return (
    <section id="categories" className="border-t border-zinc-200 px-6 py-20 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="문서 카테고리"
          subtitle="등록된 문서를 종류별로 분류하여 관리합니다."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href={`#catalog`}
              className={`flex items-start gap-3 rounded-xl border p-5 transition-shadow hover:shadow-md ${cat.color}`}
            >
              <span className="text-2xl">{cat.icon}</span>
              <div>
                <p className="font-semibold">{cat.name}</p>
                <p className="mt-1 text-xs leading-snug opacity-80">{cat.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
