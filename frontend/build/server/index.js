import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region node_modules/@react-router/dev/dist/config/defaults/entry.server.node.tsx
var entry_server_node_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	return new Promise((resolve, reject) => {
		let shellRendered = false;
		let userAgent = request.headers.get("user-agent");
		let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
		let timeoutId = setTimeout(() => abort(), streamTimeout + 1e3);
		const { pipe, abort } = renderToPipeableStream(/* @__PURE__ */ jsx(ServerRouter, {
			context: routerContext,
			url: request.url
		}), {
			[readyOption]() {
				shellRendered = true;
				const body = new PassThrough({ final(callback) {
					clearTimeout(timeoutId);
					timeoutId = void 0;
					callback();
				} });
				const stream = createReadableStreamFromReadable(body);
				responseHeaders.set("Content-Type", "text/html");
				pipe(body);
				resolve(new Response(stream, {
					headers: responseHeaders,
					status: responseStatusCode
				}));
			},
			onShellError(error) {
				reject(error);
			},
			onError(error) {
				responseStatusCode = 500;
				if (shellRendered) console.error(error);
			}
		});
	});
}
//#endregion
//#region app/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({
	ErrorBoundary: () => ErrorBoundary,
	Layout: () => Layout,
	default: () => root_default
});
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "zh-Hant-TW",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1.0"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			}),
			/* @__PURE__ */ jsx(Links, {}),
			/* @__PURE__ */ jsx(Meta, {})
		] }), /* @__PURE__ */ jsxs("body", { children: [
			children,
			/* @__PURE__ */ jsx(ScrollRestoration, {}),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
}
var root_default = UNSAFE_withComponentProps(function Root() {
	return /* @__PURE__ */ jsx(Outlet, {});
});
var ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary() {
	return /* @__PURE__ */ jsxs("html", {
		lang: "zh-Hant-TW",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1.0"
			}),
			/* @__PURE__ */ jsx("title", { children: "發生錯誤 — 快樂陽光幼兒園" })
		] }), /* @__PURE__ */ jsx("body", { children: /* @__PURE__ */ jsxs("div", {
			style: {
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				minHeight: "100vh",
				fontFamily: "sans-serif"
			},
			children: [/* @__PURE__ */ jsx("h1", {
				style: {
					fontSize: "2rem",
					marginBottom: "1rem"
				},
				children: "暫時出現問題"
			}), /* @__PURE__ */ jsx("p", { children: "請稍後再試，或聯繫我們。" })]
		}) })]
	});
});
//#endregion
//#region app/components/layout/Header.tsx
var NAV_ITEMS = [
	{
		label: "教學理念",
		href: "#philosophy"
	},
	{
		label: "課程介紹",
		href: "#courses"
	},
	{
		label: "未來發展",
		href: "#future"
	},
	{
		label: "師資介紹",
		href: "#teachers"
	},
	{
		label: "預約參觀",
		href: "#booking"
	}
];
function Header() {
	const [open, setOpen] = useState(false);
	return /* @__PURE__ */ jsxs("header", {
		className: "fixed top-0 left-0 w-full bg-blue-600 text-white z-50 shadow-md",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "max-w-6xl mx-auto px-4 h-16 flex items-center justify-between",
			children: [
				/* @__PURE__ */ jsx("a", {
					href: "#",
					className: "text-xl font-extrabold tracking-wide",
					children: "☀️ 快樂陽光幼兒園"
				}),
				/* @__PURE__ */ jsx("nav", {
					className: "hidden md:flex gap-6 text-sm font-medium",
					children: NAV_ITEMS.map((item) => /* @__PURE__ */ jsx("a", {
						href: item.href,
						className: "hover:text-yellow-300 transition-colors",
						children: item.label
					}, item.href))
				}),
				/* @__PURE__ */ jsx("button", {
					className: "md:hidden text-2xl",
					onClick: () => setOpen(!open),
					"aria-label": "選單",
					children: open ? "✕" : "☰"
				})
			]
		}), open && /* @__PURE__ */ jsx("nav", {
			className: "md:hidden bg-blue-800 px-4 pb-4 flex flex-col gap-3 text-sm font-medium",
			children: NAV_ITEMS.map((item) => /* @__PURE__ */ jsx("a", {
				href: item.href,
				className: "hover:text-yellow-300 transition-colors",
				onClick: () => setOpen(false),
				children: item.label
			}, item.href))
		})]
	});
}
//#endregion
//#region app/components/layout/Hero.tsx
function Hero() {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative bg-gradient-to-br from-blue-600 to-blue-400 text-white pt-24 pb-20 md:pt-32 md:pb-28",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "max-w-6xl mx-auto px-4 text-center",
				children: [
					/* @__PURE__ */ jsx("h1", {
						className: "text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4",
						children: "快樂陽光幼兒園"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto",
						children: "讓每個孩子，在陽光下快樂成長 🌱"
					}),
					/* @__PURE__ */ jsx("a", {
						href: "#booking",
						className: "inline-block bg-yellow-500 text-blue-900 font-bold rounded-xl px-10 py-4 text-lg hover:bg-yellow-700 transition-colors shadow-lg",
						children: "預約參觀 →"
					})
				]
			}),
			/* @__PURE__ */ jsx("div", { className: "absolute top-10 left-10 w-24 h-24 bg-yellow-300/20 rounded-full blur-xl" }),
			/* @__PURE__ */ jsx("div", { className: "absolute bottom-10 right-10 w-32 h-32 bg-yellow-300/10 rounded-full blur-xl" })
		]
	});
}
//#endregion
//#region app/components/ui/SectionTitle.tsx
function SectionTitle({ children }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex items-center gap-3 mb-10",
		children: [
			/* @__PURE__ */ jsx("div", { className: "w-1 h-8 bg-blue-600 rounded-full" }),
			/* @__PURE__ */ jsx("div", { className: "w-3 h-3 bg-yellow-500 rounded-full" }),
			/* @__PURE__ */ jsx("h2", {
				className: "text-3xl font-bold text-blue-900",
				children
			})
		]
	});
}
//#endregion
//#region app/components/sections/TeachingPhilosophy.tsx
var VALUES = [
	{
		icon: "❤️",
		title: "愛與關懷",
		desc: "在溫暖的環境中建立安全感與信任感"
	},
	{
		icon: "🔍",
		title: "探索學習",
		desc: "透過遊戲與探索激發好奇心與創造力"
	},
	{
		icon: "🌱",
		title: "多元發展",
		desc: "重視每個孩子的獨特潛能與成長節奏"
	},
	{
		icon: "⭐",
		title: "品格教育",
		desc: "培養尊重、分享、感恩的優良品格"
	}
];
function TeachingPhilosophy() {
	return /* @__PURE__ */ jsx("section", {
		id: "philosophy",
		className: "py-16 md:py-24 bg-blue-50",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-6xl mx-auto px-4",
			children: [
				/* @__PURE__ */ jsx(SectionTitle, { children: "教學理念" }),
				/* @__PURE__ */ jsx("p", {
					className: "text-gray-600 mb-10 max-w-2xl",
					children: "我們相信每個孩子都是獨特的種子，在適當的陽光、空氣與水分下，都能綻放屬於自己的光芒。"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
					children: VALUES.map((v) => /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "text-4xl mb-3",
								children: v.icon
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "font-bold text-blue-900 mb-2",
								children: v.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-sm text-gray-500",
								children: v.desc
							})
						]
					}, v.title))
				})
			]
		})
	});
}
//#endregion
//#region app/components/sections/CourseIntroduction.tsx
var COURSES = [
	{
		icon: "🔤",
		title: "語言發展",
		desc: "注音符號、繪本閱讀、口語表達"
	},
	{
		icon: "🔢",
		title: "數學邏輯",
		desc: "數感建立、形狀辨識、邏輯推理遊戲"
	},
	{
		icon: "🎨",
		title: "藝術創作",
		desc: "繪畫、黏土、剪貼，發揮無限想像力"
	},
	{
		icon: "🤸",
		title: "體能活動",
		desc: "戶外遊戲、體操、協調性訓練"
	},
	{
		icon: "🎵",
		title: "音樂律動",
		desc: "節奏打擊、唱歌律動、樂器探索"
	}
];
function CourseIntroduction() {
	return /* @__PURE__ */ jsx("section", {
		id: "courses",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-6xl mx-auto px-4",
			children: [
				/* @__PURE__ */ jsx(SectionTitle, { children: "課程介紹" }),
				/* @__PURE__ */ jsx("p", {
					className: "text-gray-600 mb-10 max-w-2xl",
					children: "我們提供多元豐富的課程設計，讓孩子在不同領域中探索興趣、發展能力。"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4",
					children: COURSES.map((c) => /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-xl p-6 text-center border border-gray-100 hover:border-blue-200 transition-colors",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "text-3xl mb-3",
								children: c.icon
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "font-bold text-blue-900 mb-2",
								children: c.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-xs text-gray-500",
								children: c.desc
							})
						]
					}, c.title))
				})
			]
		})
	});
}
//#endregion
//#region app/components/sections/FutureDevelopment.tsx
var MILESTONES = [
	{
		year: "2026 Q1",
		title: "雙語教學導入",
		desc: "引進中英文沉浸式教學環境"
	},
	{
		year: "2026 Q3",
		title: "科技教室建置",
		desc: "建置互動式數位學習空間"
	},
	{
		year: "2027 Q1",
		title: "戶外探索園區",
		desc: "擴建自然探索與生態觀察區"
	},
	{
		year: "2027 Q3",
		title: "社區共學網絡",
		desc: "串聯在地資源，建立社區共學平台"
	}
];
function FutureDevelopment() {
	return /* @__PURE__ */ jsx("section", {
		id: "future",
		className: "py-16 md:py-24 bg-yellow-50",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-6xl mx-auto px-4",
			children: [
				/* @__PURE__ */ jsx(SectionTitle, { children: "未來發展" }),
				/* @__PURE__ */ jsx("p", {
					className: "text-gray-600 mb-10 max-w-2xl",
					children: "我們持續規劃與成長，為孩子們打造更優質的學習環境。"
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ jsx("div", { className: "hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 -translate-x-1/2" }),
						/* @__PURE__ */ jsx("div", { className: "md:hidden absolute left-4 top-0 bottom-0 w-0.5 bg-blue-200" }),
						MILESTONES.map((m, i) => /* @__PURE__ */ jsxs("div", {
							className: `relative flex items-start mb-12 md:mb-16 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`,
							children: [/* @__PURE__ */ jsx("div", { className: "absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-yellow-500 rounded-full border-4 border-white shadow z-10" }), /* @__PURE__ */ jsxs("div", {
								className: `ml-10 md:ml-0 md:w-[calc(50%-32px)] ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`,
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "inline-block bg-yellow-100 text-blue-900 font-bold text-xs px-3 py-1 rounded-full mb-2",
										children: m.year
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "text-lg font-bold text-blue-900 mb-1",
										children: m.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-sm text-gray-500",
										children: m.desc
									})
								]
							})]
						}, m.year))
					]
				})
			]
		})
	});
}
//#endregion
//#region app/components/sections/TeacherShowcase.tsx
var TEACHERS = [
	{
		name: "王美華",
		title: "園長",
		tags: ["幼兒教育", "園務管理"],
		color: "bg-blue-100"
	},
	{
		name: "李明慧",
		title: "主教老師",
		tags: ["語言發展", "繪本教學"],
		color: "bg-yellow-100"
	},
	{
		name: "張雅婷",
		title: "主教老師",
		tags: ["藝術創作", "感統訓練"],
		color: "bg-blue-100"
	},
	{
		name: "陳志豪",
		title: "體能老師",
		tags: ["體能活動", "戶外教學"],
		color: "bg-yellow-100"
	}
];
function TeacherShowcase() {
	return /* @__PURE__ */ jsx("section", {
		id: "teachers",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-6xl mx-auto px-4",
			children: [
				/* @__PURE__ */ jsx(SectionTitle, { children: "師資介紹" }),
				/* @__PURE__ */ jsx("p", {
					className: "text-gray-600 mb-10 max-w-2xl",
					children: "我們擁有一群專業、熱情、有愛心的師資團隊，陪伴孩子健康快樂地成長。"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
					children: TEACHERS.map((t) => /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border border-gray-100",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: `w-20 h-20 ${t.color} rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-blue-600`,
								children: t.name[0]
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "font-bold text-blue-900",
								children: t.name
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-sm text-blue-600 font-medium mb-3",
								children: t.title
							}),
							/* @__PURE__ */ jsx("div", {
								className: "flex flex-wrap gap-1.5 justify-center",
								children: t.tags.map((tag) => /* @__PURE__ */ jsx("span", {
									className: "bg-blue-50 text-blue-800 text-xs px-2.5 py-0.5 rounded-full",
									children: tag
								}, tag))
							})
						]
					}, t.name))
				})
			]
		})
	});
}
//#endregion
//#region app/components/ui/Input.tsx
function Input({ label, error, id, className = "", ...props }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-1",
		children: [
			/* @__PURE__ */ jsx("label", {
				htmlFor: id,
				className: "text-sm font-medium text-blue-900",
				children: label
			}),
			/* @__PURE__ */ jsx("input", {
				id,
				className: `rounded-xl border-2 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-600 ${error ? "border-red-400" : "border-gray-200"} ${className}`,
				...props
			}),
			error && /* @__PURE__ */ jsx("span", {
				className: "text-xs text-red-500 mt-0.5",
				children: error
			})
		]
	});
}
//#endregion
//#region app/components/ui/Button.tsx
function Button({ children, variant = "primary", loading = false, className = "", disabled, ...props }) {
	return /* @__PURE__ */ jsxs("button", {
		className: `rounded-xl px-8 py-3 font-bold text-base transition-all duration-200 disabled:opacity-50 inline-flex items-center gap-2 ${{
			primary: "bg-blue-600 text-white hover:bg-blue-800",
			accent: "bg-yellow-500 text-blue-900 hover:bg-yellow-700"
		}[variant]} ${className}`,
		disabled: disabled || loading,
		...props,
		children: [loading && /* @__PURE__ */ jsx("span", { className: "inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" }), children]
	});
}
//#endregion
//#region app/lib/api.ts
var API_BASE = "http://localhost:8080";
async function submitBooking(data) {
	const res = await fetch(`${API_BASE}/api/v1/bookings`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data)
	});
	if (!res.ok) throw await res.json();
	return res.json();
}
//#endregion
//#region app/hooks/useBookingForm.ts
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var PHONE_REGEX = /^\d{8,20}$/;
function useBookingForm() {
	const [formData, setFormData] = useState({
		name: "",
		phone: "",
		email: "",
		visit_date: "",
		child_age: 0,
		message: ""
	});
	const [errors, setErrors] = useState({});
	const [status, setStatus] = useState("idle");
	const [serverError, setServerError] = useState("");
	function validate() {
		const e = {};
		if (!formData.name.trim()) e.name = "此欄位為必填";
		if (!formData.phone.trim()) e.phone = "此欄位為必填";
		else if (!PHONE_REGEX.test(formData.phone)) e.phone = "請輸入有效的電話號碼";
		if (!formData.email.trim()) e.email = "此欄位為必填";
		else if (!EMAIL_REGEX.test(formData.email)) e.email = "請輸入有效的電子郵件地址";
		if (!formData.visit_date) e.visit_date = "此欄位為必填";
		else if (formData.visit_date < (/* @__PURE__ */ new Date()).toISOString().split("T")[0]) e.visit_date = "請選擇未來的日期";
		if (!formData.child_age) e.child_age = "此欄位為必填";
		return e;
	}
	function handleChange(field, value) {
		setFormData((prev) => ({
			...prev,
			[field]: value
		}));
		setErrors((prev) => ({
			...prev,
			[field]: void 0
		}));
	}
	async function handleSubmit() {
		const validationErrors = validate();
		setErrors(validationErrors);
		if (Object.keys(validationErrors).length > 0) return;
		setStatus("loading");
		setServerError("");
		try {
			await submitBooking(formData);
			setStatus("success");
		} catch (err) {
			const apiErr = err;
			if (apiErr.details) {
				const fieldErrors = {};
				apiErr.details.forEach((d) => {
					fieldErrors[d.field] = d.message;
				});
				setErrors(fieldErrors);
			} else setServerError(apiErr.error || "連線異常，請稍後再試");
			setStatus("error");
		}
	}
	function reset() {
		setFormData({
			name: "",
			phone: "",
			email: "",
			visit_date: "",
			child_age: 0,
			message: ""
		});
		setErrors({});
		setStatus("idle");
		setServerError("");
	}
	return {
		formData,
		errors,
		status,
		serverError,
		handleChange,
		handleSubmit,
		reset
	};
}
//#endregion
//#region app/components/booking/VisitBooking.tsx
function VisitBooking() {
	const { formData, errors, status, serverError, handleChange, handleSubmit, reset } = useBookingForm();
	if (status === "success") return /* @__PURE__ */ jsx("section", {
		id: "booking",
		className: "py-16 md:py-24 bg-yellow-50",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-6xl mx-auto px-4 text-center",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "text-5xl mb-4",
					children: "✅"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-2xl font-bold text-blue-900 mb-2",
					children: "預約成功！"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-gray-600 mb-6",
					children: "感謝您的預約！我們將盡快與您聯繫確認參觀時間。"
				}),
				/* @__PURE__ */ jsx(Button, {
					variant: "primary",
					onClick: reset,
					children: "再次預約"
				})
			]
		})
	});
	return /* @__PURE__ */ jsx("section", {
		id: "booking",
		className: "py-16 md:py-24 bg-yellow-50",
		children: /* @__PURE__ */ jsx("div", {
			className: "max-w-6xl mx-auto px-4",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col lg:flex-row gap-10 items-start",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "lg:w-2/5",
					children: [
						/* @__PURE__ */ jsx(SectionTitle, { children: "預約參觀" }),
						/* @__PURE__ */ jsx("p", {
							className: "text-gray-600 mb-4",
							children: "歡迎預約參觀快樂陽光幼兒園！請填寫以下資料，我們將儘快與您聯繫安排參觀時間。"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "bg-white rounded-xl p-5 shadow-sm space-y-2 text-sm text-gray-500",
							children: [
								/* @__PURE__ */ jsx("p", { children: "📞 (02) 1234-5678" }),
								/* @__PURE__ */ jsx("p", { children: "📧 happysun@example.com" }),
								/* @__PURE__ */ jsx("p", { children: "📍 台北市陽光路 88 號" }),
								/* @__PURE__ */ jsx("p", { children: "🕐 週一至週五 08:00-18:00" })
							]
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "lg:w-3/5 w-full",
					children: /* @__PURE__ */ jsxs("div", {
						className: "bg-white rounded-xl p-6 shadow-sm",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4",
								children: [
									/* @__PURE__ */ jsx(Input, {
										id: "name",
										label: "家長姓名 *",
										placeholder: "請輸入姓名",
										value: formData.name,
										error: errors.name,
										onChange: (e) => handleChange("name", e.target.value)
									}),
									/* @__PURE__ */ jsx(Input, {
										id: "phone",
										label: "聯絡電話 *",
										placeholder: "請輸入電話",
										value: formData.phone,
										error: errors.phone,
										onChange: (e) => handleChange("phone", e.target.value)
									}),
									/* @__PURE__ */ jsx(Input, {
										id: "email",
										label: "電子郵件 *",
										placeholder: "請輸入 Email",
										value: formData.email,
										error: errors.email,
										onChange: (e) => handleChange("email", e.target.value)
									}),
									/* @__PURE__ */ jsx(Input, {
										id: "visit_date",
										label: "希望參觀日期 *",
										type: "date",
										value: formData.visit_date,
										error: errors.visit_date,
										onChange: (e) => handleChange("visit_date", e.target.value)
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex flex-col gap-1",
										children: [
											/* @__PURE__ */ jsx("label", {
												htmlFor: "child_age",
												className: "text-sm font-medium text-blue-900",
												children: "幼兒年齡 *"
											}),
											/* @__PURE__ */ jsxs("select", {
												id: "child_age",
												value: formData.child_age || "",
												onChange: (e) => handleChange("child_age", Number(e.target.value)),
												className: `rounded-xl border-2 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-600 ${errors.child_age ? "border-red-400" : "border-gray-200"}`,
												children: [/* @__PURE__ */ jsx("option", {
													value: "",
													children: "請選擇年齡"
												}), [
													2,
													3,
													4,
													5,
													6
												].map((age) => /* @__PURE__ */ jsxs("option", {
													value: age,
													children: [age, " 歲"]
												}, age))]
											}),
											errors.child_age && /* @__PURE__ */ jsx("span", {
												className: "text-xs text-red-500 mt-0.5",
												children: errors.child_age
											})
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex flex-col gap-1 md:col-span-2",
										children: [/* @__PURE__ */ jsx("label", {
											htmlFor: "message",
											className: "text-sm font-medium text-blue-900",
											children: "留言（選填）"
										}), /* @__PURE__ */ jsx("textarea", {
											id: "message",
											rows: 3,
											placeholder: "如有特殊需求或想詢問的事項，請在此留言",
											value: formData.message,
											onChange: (e) => handleChange("message", e.target.value),
											className: "rounded-xl border-2 border-gray-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-600 resize-none"
										})]
									})
								]
							}),
							serverError && /* @__PURE__ */ jsx("div", {
								className: "mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl",
								children: serverError
							}),
							/* @__PURE__ */ jsx(Button, {
								variant: "accent",
								loading: status === "loading",
								className: "w-full mt-6 justify-center",
								onClick: handleSubmit,
								children: "送出預約"
							})
						]
					})
				})]
			})
		})
	});
}
//#endregion
//#region app/components/layout/Footer.tsx
function Footer() {
	return /* @__PURE__ */ jsxs("footer", {
		className: "bg-blue-900 text-white py-10",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
					className: "font-bold text-lg mb-2",
					children: "☀️ 快樂陽光幼兒園"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-sm opacity-80",
					children: "讓每個孩子在陽光下快樂成長"
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
					className: "font-bold mb-2",
					children: "聯絡資訊"
				}), /* @__PURE__ */ jsxs("ul", {
					className: "text-sm opacity-80 space-y-1",
					children: [
						/* @__PURE__ */ jsx("li", { children: "📞 (02) 1234-5678" }),
						/* @__PURE__ */ jsx("li", { children: "📧 happysun@example.com" }),
						/* @__PURE__ */ jsx("li", { children: "📍 台北市陽光路 88 號" })
					]
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
					className: "font-bold mb-2",
					children: "追蹤我們"
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex gap-3 text-2xl opacity-80",
					children: [
						/* @__PURE__ */ jsx("span", { children: "📘" }),
						/* @__PURE__ */ jsx("span", { children: "📷" }),
						/* @__PURE__ */ jsx("span", { children: "🎬" })
					]
				})] })
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "max-w-6xl mx-auto px-4 mt-8 pt-6 border-t border-blue-800 text-center text-sm opacity-60",
			children: "© 2026 快樂陽光幼兒園 All Rights Reserved."
		})]
	});
}
//#endregion
//#region app/routes/_index.tsx
var _index_exports = /* @__PURE__ */ __exportAll({
	default: () => _index_default,
	loader: () => loader$1,
	meta: () => meta
});
function loader$1() {
	const canonical = "https://kingdergarten.vercel.app";
	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [{
			"@type": "EducationalOrganization",
			name: "快樂陽光幼兒園",
			description: "快樂陽光幼兒園位於台北市，提供 2-6 歲幼兒多元課程，包含語言發展、數學邏輯、藝術創作、體能活動與音樂律動，以愛與關懷陪伴孩子快樂成長。",
			url: canonical,
			telephone: "(02) 1234-5678",
			email: "happysun@example.com",
			address: {
				"@type": "PostalAddress",
				streetAddress: "陽光路 88 號",
				addressLocality: "台北市",
				addressCountry: "TW"
			}
		}, {
			"@type": "ChildCare",
			name: "快樂陽光幼兒園",
			address: {
				"@type": "PostalAddress",
				streetAddress: "陽光路 88 號",
				addressLocality: "台北市",
				addressCountry: "TW"
			},
			geo: {
				"@type": "GeoCoordinates",
				latitude: 25.033,
				longitude: 121.5654
			},
			openingHoursSpecification: [{
				"@type": "OpeningHoursSpecification",
				dayOfWeek: [
					"Monday",
					"Tuesday",
					"Wednesday",
					"Thursday",
					"Friday"
				],
				opens: "08:00",
				closes: "18:00"
			}]
		}]
	};
	return {
		title: "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
		description: "快樂陽光幼兒園位於台北市，提供 2-6 歲幼兒多元課程 — 語言發展、數學邏輯、藝術創作、體能活動、音樂律動。預約參觀體驗陽光般的教育環境。",
		"og:title": "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
		"og:description": "台北市優質幼兒園，語言發展、數學邏輯、藝術創作、體能活動、音樂律動多元課程。",
		"og:image": `${canonical}/og-image.svg`,
		"og:url": canonical,
		"og:type": "website",
		"twitter:card": "summary_large_image",
		"twitter:title": "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
		"twitter:description": "台北市優質幼兒園，語言發展、數學邏輯、藝術創作、體能活動、音樂律動多元課程。",
		"twitter:image": `${canonical}/og-image.svg`,
		canonical,
		jsonLd
	};
}
function meta({ data }) {
	if (!data) return [];
	return [
		{ title: data.title },
		{
			name: "description",
			content: data.description
		},
		{
			property: "og:title",
			content: data["og:title"]
		},
		{
			property: "og:description",
			content: data["og:description"]
		},
		{
			property: "og:image",
			content: data["og:image"]
		},
		{
			property: "og:url",
			content: data["og:url"]
		},
		{
			property: "og:type",
			content: data["og:type"]
		},
		{
			name: "twitter:card",
			content: data["twitter:card"]
		},
		{
			name: "twitter:title",
			content: data["twitter:title"]
		},
		{
			name: "twitter:description",
			content: data["twitter:description"]
		},
		{
			name: "twitter:image",
			content: data["twitter:image"]
		},
		{
			tagName: "link",
			rel: "canonical",
			href: data.canonical
		},
		{ "script:ld+json": data.jsonLd }
	];
}
var _index_default = UNSAFE_withComponentProps(function Index() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(Header, {}),
		/* @__PURE__ */ jsxs("main", { children: [
			/* @__PURE__ */ jsx(Hero, {}),
			/* @__PURE__ */ jsx(TeachingPhilosophy, {}),
			/* @__PURE__ */ jsx(CourseIntroduction, {}),
			/* @__PURE__ */ jsx(FutureDevelopment, {}),
			/* @__PURE__ */ jsx(TeacherShowcase, {}),
			/* @__PURE__ */ jsx(VisitBooking, {})
		] }),
		/* @__PURE__ */ jsx(Footer, {})
	] });
});
//#endregion
//#region app/routes/robots[.]txt.ts
var robots___txt_exports = /* @__PURE__ */ __exportAll({ loader: () => loader });
async function loader() {
	return new Response(`User-agent: *\nAllow: /\nSitemap: https://kingdergarten.vercel.app/sitemap.xml\n`, { headers: { "Content-Type": "text/plain" } });
}
//#endregion
//#region \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-BykZO8_R.js",
		"imports": ["/assets/jsx-runtime-nl4niLhI.js"],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": true,
			"module": "/assets/root-CvzjIeCH.js",
			"imports": ["/assets/jsx-runtime-nl4niLhI.js"],
			"css": ["/assets/root-B6UG9Bz7.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/_index": {
			"id": "routes/_index",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": true,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/_index-Ck-F0Erp.js",
			"imports": ["/assets/jsx-runtime-nl4niLhI.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/robots[.]txt": {
			"id": "routes/robots[.]txt",
			"parentId": "root",
			"path": "robots.txt",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": true,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": false,
			"hasErrorBoundary": false,
			"module": "/assets/robots_._txt-CgAdZM42.js",
			"imports": [],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-9df52455.js",
	"version": "9df52455",
	"sri": void 0
};
//#endregion
//#region \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = {
	"unstable_optimizeDeps": false,
	"v8_passThroughRequests": false,
	"unstable_trailingSlashAwareDataRequests": false,
	"unstable_previewServerPrerendering": false,
	"v8_middleware": false,
	"v8_splitRouteModules": false,
	"v8_viteEnvironmentApi": false
};
var ssr = true;
var isSpaMode = false;
var prerender = [];
var routeDiscovery = {
	"mode": "lazy",
	"manifestPath": "/__manifest"
};
var publicPath = "/";
var entry = { module: entry_server_node_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"routes/_index": {
		id: "routes/_index",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: _index_exports
	},
	"routes/robots[.]txt": {
		id: "routes/robots[.]txt",
		parentId: "root",
		path: "robots.txt",
		index: void 0,
		caseSensitive: void 0,
		module: robots___txt_exports
	}
};
var allowedActionOrigins = false;
//#endregion
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr };
