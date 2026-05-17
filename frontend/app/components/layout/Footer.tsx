export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-2">☀️ 快樂陽光幼兒園</h3>
          <p className="text-sm opacity-80">
            讓每個孩子在陽光下快樂成長
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-2">聯絡資訊</h4>
          <ul className="text-sm opacity-80 space-y-1">
            <li>📞 (02) 1234-5678</li>
            <li>📧 happysun@example.com</li>
            <li>📍 台北市陽光路 88 號</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-2">追蹤我們</h4>
          <div className="flex gap-3 text-2xl opacity-80">
            <span>📘</span>
            <span>📷</span>
            <span>🎬</span>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-8 pt-6 border-t border-blue-800 text-center text-sm opacity-60">
        © 2026 快樂陽光幼兒園 All Rights Reserved.
      </div>
    </footer>
  );
}
