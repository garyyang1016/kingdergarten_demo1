import SectionTitle from "../ui/SectionTitle";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { useBookingForm } from "../../hooks/useBookingForm";

export default function VisitBooking() {
  const { formData, errors, status, serverError, handleChange, handleSubmit, reset } =
    useBookingForm();

  if (status === "success") {
    return (
      <section id="booking" className="py-16 md:py-24 bg-yellow-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-blue-900 mb-2">預約成功！</h2>
          <p className="text-gray-600 mb-6">
            感謝您的預約！我們將盡快與您聯繫確認參觀時間。
          </p>
          <Button variant="primary" onClick={reset}>
            再次預約
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-16 md:py-24 bg-yellow-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <div className="lg:w-2/5">
            <SectionTitle>預約參觀</SectionTitle>
            <p className="text-gray-600 mb-4">
              歡迎預約參觀快樂陽光幼兒園！請填寫以下資料，我們將儘快與您聯繫安排參觀時間。
            </p>
            <div className="bg-white rounded-xl p-5 shadow-sm space-y-2 text-sm text-gray-500">
              <p>📞 (02) 1234-5678</p>
              <p>📧 happysun@example.com</p>
              <p>📍 台北市陽光路 88 號</p>
              <p>🕐 週一至週五 08:00-18:00</p>
            </div>
          </div>

          <div className="lg:w-3/5 w-full">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  id="name"
                  label="家長姓名 *"
                  placeholder="請輸入姓名"
                  value={formData.name}
                  error={errors.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
                <Input
                  id="phone"
                  label="聯絡電話 *"
                  placeholder="請輸入電話"
                  value={formData.phone}
                  error={errors.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                />
                <Input
                  id="email"
                  label="電子郵件 *"
                  placeholder="請輸入 Email"
                  value={formData.email}
                  error={errors.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                />
                <Input
                  id="visit_date"
                  label="希望參觀日期 *"
                  type="date"
                  value={formData.visit_date}
                  error={errors.visit_date}
                  onChange={(e) => handleChange("visit_date", e.target.value)}
                />
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="child_age"
                    className="text-sm font-medium text-blue-900"
                  >
                    幼兒年齡 *
                  </label>
                  <select
                    id="child_age"
                    value={formData.child_age || ""}
                    onChange={(e) =>
                      handleChange("child_age", Number(e.target.value))
                    }
                    className={`rounded-xl border-2 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-600 ${
                      errors.child_age ? "border-red-400" : "border-gray-200"
                    }`}
                  >
                    <option value="">請選擇年齡</option>
                    {[2, 3, 4, 5, 6].map((age) => (
                      <option key={age} value={age}>
                        {age} 歲
                      </option>
                    ))}
                  </select>
                  {errors.child_age && (
                    <span className="text-xs text-red-500 mt-0.5">
                      {errors.child_age}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-blue-900"
                  >
                    留言（選填）
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="如有特殊需求或想詢問的事項，請在此留言"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className="rounded-xl border-2 border-gray-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-600 resize-none"
                  />
                </div>
              </div>

              {serverError && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl">
                  {serverError}
                </div>
              )}

              <Button
                variant="accent"
                loading={status === "loading"}
                className="w-full mt-6 justify-center"
                onClick={handleSubmit}
              >
                送出預約
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
