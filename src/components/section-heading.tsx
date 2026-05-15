export function SectionHeading({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-xl font-black sm:text-2xl">{title}</h2>
      {action}
    </div>
  );
}
