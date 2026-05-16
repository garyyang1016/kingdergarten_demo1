import { useState } from "react";

const NAV_ITEMS = [
  { label: "教學理念", href: "#philosophy" },
  { label: "課程介紹", href: "#courses" },
  { label: "未來發展", href: "#future" },
  { label: "師資介紹", href: "#teachers" },
  { label: "預約參觀", href: "#booking" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-blue-600 text-white z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-extrabold tracking-wide">
          ☀️ 快樂陽光幼兒園
        </a>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-yellow-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
          aria-label="選單"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-blue-800 px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-yellow-300 transition-colors"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
