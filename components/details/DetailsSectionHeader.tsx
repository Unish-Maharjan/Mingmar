export default function DetailsSectionHeader({
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="mt-1 font-oswald text-2xl font-bold uppercase  tracking-widest text-[#1C1C1C] sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
