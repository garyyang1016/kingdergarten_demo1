interface SectionTitleProps {
  children: React.ReactNode;
}

export default function SectionTitle({ children }: SectionTitleProps) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <div className="w-1 h-8 bg-blue-600 rounded-full" />
      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
      <h2 className="text-3xl font-bold text-blue-900">{children}</h2>
    </div>
  );
}
