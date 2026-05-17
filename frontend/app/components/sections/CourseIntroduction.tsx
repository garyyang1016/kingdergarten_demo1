import SectionTitle from "../ui/SectionTitle";

const COURSES = [
  { icon: "🔤", title: "語言發展", desc: "注音符號、繪本閱讀、口語表達" },
  { icon: "🔢", title: "數學邏輯", desc: "數感建立、形狀辨識、邏輯推理遊戲" },
  { icon: "🎨", title: "藝術創作", desc: "繪畫、黏土、剪貼，發揮無限想像力" },
  { icon: "🤸", title: "體能活動", desc: "戶外遊戲、體操、協調性訓練" },
  { icon: "🎵", title: "音樂律動", desc: "節奏打擊、唱歌律動、樂器探索" },
];

export default function CourseIntroduction() {
  return (
    <section id="courses" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle>課程介紹</SectionTitle>
        <p className="text-gray-600 mb-10 max-w-2xl">
          我們提供多元豐富的課程設計，讓孩子在不同領域中探索興趣、發展能力。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COURSES.map((c) => (
            <div
              key={c.title}
              className="bg-white rounded-xl p-6 text-center border border-gray-100 hover:border-blue-200 transition-colors"
            >
              <div className="text-3xl mb-3">{c.icon}</div>
              <h3 className="font-bold text-blue-900 mb-2">{c.title}</h3>
              <p className="text-xs text-gray-500">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
