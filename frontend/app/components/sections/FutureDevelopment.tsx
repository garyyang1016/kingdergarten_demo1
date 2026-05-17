import SectionTitle from "../ui/SectionTitle";

const MILESTONES = [
  { year: "2026 Q1", title: "雙語教學導入", desc: "引進中英文沉浸式教學環境" },
  { year: "2026 Q3", title: "科技教室建置", desc: "建置互動式數位學習空間" },
  { year: "2027 Q1", title: "戶外探索園區", desc: "擴建自然探索與生態觀察區" },
  { year: "2027 Q3", title: "社區共學網絡", desc: "串聯在地資源，建立社區共學平台" },
];

export default function FutureDevelopment() {
  return (
    <section id="future" className="py-16 md:py-24 bg-yellow-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle>未來發展</SectionTitle>
        <p className="text-gray-600 mb-10 max-w-2xl">
          我們持續規劃與成長，為孩子們打造更優質的學習環境。
        </p>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 -translate-x-1/2" />
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-0.5 bg-blue-200" />

          {MILESTONES.map((m, i) => (
            <div
              key={m.year}
              className={`relative flex items-start mb-12 md:mb-16 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-yellow-500 rounded-full border-4 border-white shadow z-10" />

              <div
                className={`ml-10 md:ml-0 md:w-[calc(50%-32px)] ${
                  i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                }`}
              >
                <span className="inline-block bg-yellow-100 text-blue-900 font-bold text-xs px-3 py-1 rounded-full mb-2">
                  {m.year}
                </span>
                <h3 className="text-lg font-bold text-blue-900 mb-1">
                  {m.title}
                </h3>
                <p className="text-sm text-gray-500">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
