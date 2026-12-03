import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { O as MessageCircle, T as Phone, j as MapPin, u as Star, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { o as useAuth } from "./auth-DTTWDyuz.mjs";
import { c as waLink, s as telLink } from "./format-C5H2IjTt.mjs";
import { r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { t as demoBarbers } from "./demo-barbers-BbXOQZqD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mon-barbier-CStfSemW.js
var import_jsx_runtime = require_jsx_runtime();
function MyBarbersPage() {
	const { user } = useAuth();
	const { data: barbers = demoBarbers.slice(0, 3) } = useQuery({
		queryKey: ["client-favorite-barbers", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const { data } = await supabase.from("barbers").select("*").eq("status", "active").limit(3);
			return data && data.length > 0 ? data : demoBarbers.slice(0, 3);
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Mes Salons & Barbiers",
		subtitle: "Retrouvez vos adresses habituelles pour reprendre rendez-vous en un instant.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/barbiers",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-4 mr-2" }), " Découvrir d'autres salons"]
			})
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
		children: barbers.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-card transition-all",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "size-14 rounded-full overflow-hidden border border-border bg-muted shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: b.avatar_url || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
						alt: b.salon_name,
						className: "h-full w-full object-cover"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold text-foreground",
						children: b.salon_name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground font-medium flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3 text-amber-500" }),
							" ",
							b.city
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 text-xs text-amber-500 font-bold mt-0.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-3.5 fill-amber-500" }),
							" ",
							b.rating?.toFixed(1) || "4.9"
						]
					})
				] })]
			}), b.short_bio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs text-muted-foreground line-clamp-2 leading-relaxed",
				children: b.short_bio
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 pt-4 border-t border-border flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1.5",
					children: [b.whatsapp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: waLink(b.whatsapp),
						target: "_blank",
						rel: "noreferrer",
						className: "grid size-9 place-items-center rounded-xl border border-border text-emerald-500 hover:bg-emerald-500/10",
						title: "WhatsApp",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" })
					}), b.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: telLink(b.phone),
						className: "grid size-9 place-items-center rounded-xl border border-border text-muted-foreground hover:text-amber-500 hover:bg-muted",
						title: "Appeler",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "sm",
					className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold text-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/barbier/$slug",
						params: { slug: b.slug },
						children: "Réserver"
					})
				})]
			})]
		}, b.id))
	})] });
}
//#endregion
export { MyBarbersPage as component };
