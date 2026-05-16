import SectionTitle from "../ui/SectionTitle";

const VALUES = [
  { icon: "❤️", title: "愛與關懷", desc: "在溫暖的環境中建立安全感與信任感" },
  { icon: "🔍", title: "探索學習", desc: "透過遊戲與探索激發好奇心與創造力" },
  { icon: "🌱", title: "多元發展", desc: "重視每個孩子的獨特潛能與成長節奏" },
  { icon: "⭐", title: "品格教育", desc: "培養尊重、分享、感恩的優良品格" },
];

export default function TeachingPhilosophy() {
  return (
    <section id="philosophy" className="py-16 md:py-24 bg-blue-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle>教學理念</SectionTitle>
        <p className="text-gray-600 mb-10 max-w-2xl">
          我們相信每個孩子都是獨特的種子，在適當的陽光、空氣與水分下，都能綻放屬於自己的光芒。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-3">{v.icon}</div>
              <h3 className="font-bold text-blue-900 mb-2">{v.title}</h3>
              <p className="text-sm text-gray-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
