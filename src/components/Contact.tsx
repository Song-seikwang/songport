import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-zinc-200 px-6 py-20 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="연락처"
          subtitle="문서 요청, 추가 등록 또는 문의 사항이 있으시면 연락주세요."
        />

        <div className="max-w-lg rounded-2xl border border-zinc-200 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-900">
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 text-xs">
                담당자
              </dt>
              <dd className="mt-1 text-base font-medium text-zinc-900 dark:text-zinc-50">
                {siteConfig.name} ({siteConfig.nameEn})
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 text-xs">
                소속
              </dt>
              <dd className="mt-1 text-base font-medium text-zinc-900 dark:text-zinc-50">
                {siteConfig.company}
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 text-xs">
                이메일
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-blue-600 hover:underline dark:text-blue-400"
                >
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 text-xs">
                위치
              </dt>
              <dd className="mt-1 text-zinc-700 dark:text-zinc-300">{siteConfig.location}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
