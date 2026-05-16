import SectionTitle from "../ui/SectionTitle";

const TEACHERS = [
  { name: "王美華", title: "園長", tags: ["幼兒教育", "園務管理"], color: "bg-blue-100" },
  { name: "李明慧", title: "主教老師", tags: ["語言發展", "繪本教學"], color: "bg-yellow-100" },
  { name: "張雅婷", title: "主教老師", tags: ["藝術創作", "感統訓練"], color: "bg-blue-100" },
  { name: "陳志豪", title: "體能老師", tags: ["體能活動", "戶外教學"], color: "bg-yellow-100" },
];

export default function TeacherShowcase() {
  return (
    <section id="teachers" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle>師資介紹</SectionTitle>
        <p className="text-gray-600 mb-10 max-w-2xl">
          我們擁有一群專業、熱情、有愛心的師資團隊，陪伴孩子健康快樂地成長。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEACHERS.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border border-gray-100"
            >
              <div
                className={`w-20 h-20 ${t.color} rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-blue-600`}
              >
                {t.name[0]}
              </div>
              <h3 className="font-bold text-blue-900">{t.name}</h3>
              <p className="text-sm text-blue-600 font-medium mb-3">
                {t.title}
              </p>
              <div className="flex flex-wrap gap-1.5 justify-center">
                {t.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-blue-50 text-blue-800 text-xs px-2.5 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
