import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ChevronRight, S as Quote, q as ChevronLeft, t as ZoomIn, u as Star } from "../_libs/lucide-react.mjs";
import { n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-nZeXTNjY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ReviewWidgets-ByGwistP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PhotoGallery({ photos }) {
	const [selectedIndex, setSelectedIndex] = (0, import_react.useState)(null);
	if (!photos.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4",
		children: photos.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: () => setSelectedIndex(idx),
			className: "group relative aspect-square overflow-hidden rounded-xl border border-border bg-muted cursor-pointer shadow-soft hover:shadow-card transition-all",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: p.image_url,
					alt: p.caption || "Coiffure barber",
					className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "size-5 text-amber-400" })
					})
				}),
				p.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2.5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-white truncate",
						children: p.caption
					})
				})
			]
		}, p.id || idx))
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: selectedIndex !== null,
		onOpenChange: (open) => !open && setSelectedIndex(null),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-4xl border-0 bg-black/95 p-0 text-white",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "sr-only",
				children: "Agrandissement photo"
			}), selectedIndex !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex flex-col items-center justify-center p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-h-[80vh] w-full flex items-center justify-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: photos[selectedIndex]?.image_url,
						alt: photos[selectedIndex]?.caption || "",
						className: "max-h-[75vh] max-w-full rounded-lg object-contain"
					}), photos.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedIndex((prev) => prev !== null ? prev > 0 ? prev - 1 : photos.length - 1 : 0),
						className: "absolute left-2 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors",
						"aria-label": "Photo précédente",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedIndex((prev) => prev !== null ? prev < photos.length - 1 ? prev + 1 : 0 : 0),
						className: "absolute right-2 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors",
						"aria-label": "Photo suivante",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-6" })
					})] })]
				}), photos[selectedIndex]?.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center text-sm font-medium text-white/90",
					children: photos[selectedIndex]?.caption
				})]
			})]
		})
	})] });
}
function ReviewWidgets({ reviews = [] }) {
	const displayReviews = reviews.length > 0 ? reviews : [
		{
			id: "rev-1",
			barber_id: "demo",
			client_user_id: "1",
			author_name: "Yassine Mansour",
			rating: 5,
			comment: "Rendez-vous pris à 14h, pris sur le fauteuil à 14h pile. Dégradé américain net et précis. Rien à redire !",
			created_at: "Hier"
		},
		{
			id: "rev-2",
			barber_id: "demo",
			client_user_id: "2",
			author_name: "Amine Toumi",
			rating: 5,
			comment: "Le service serviette chaude et taille de barbe avec les huiles naturelles est juste exceptionnel. Très propre.",
			created_at: "Il y a 3 jours"
		},
		{
			id: "rev-3",
			barber_id: "demo",
			client_user_id: "3",
			author_name: "Karim Belhadj",
			rating: 5,
			comment: "Fini de poireauter 2 heures le samedi après-midi au salon ! BarberCraft m'a fait gagner un temps précieux.",
			created_at: "Il y a 1 semaine"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-6 md:grid-cols-3",
		children: displayReviews.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-soft",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-1 text-amber-500",
					children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `size-4 ${i < r.rating ? "fill-amber-500" : "text-muted"}` }, i))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "size-6 text-muted-foreground/20" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-foreground/90 leading-relaxed italic",
				children: [
					"\"",
					r.comment,
					"\""
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 border-t border-border pt-4 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-sm font-bold text-foreground",
					children: r.author_name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: r.created_at
				})]
			})]
		}, r.id))
	});
}
//#endregion
export { ReviewWidgets as n, PhotoGallery as t };
