type SectionHeadingProps = {
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        {title}
      </h2>
      <div className="mt-2 h-1 w-12 rounded-full bg-zinc-900 dark:bg-zinc-50" />
      {subtitle && (
        <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">{subtitle}</p>
      )}
    </div>
  );
}
