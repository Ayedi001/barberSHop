import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { H as Clock, Q as CalendarCheck, W as CircleCheck, f as Sparkles, j as MapPin, rt as ArrowRight, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { o as useAuth } from "./auth-DTTWDyuz.mjs";
import { a as formatDT, i as fmtTime, t as fmtDate } from "./format-C5H2IjTt.mjs";
import { a as StatCard, i as Panel, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { n as useMyProfile } from "./client-DjXHjcfl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/client-B_h7K2T_.js
var import_jsx_runtime = require_jsx_runtime();
function ClientDashboard() {
	const { user } = useAuth();
	const { data: profile } = useMyProfile();
	const { data: nextAppt } = useQuery({
		queryKey: ["client-next-appt", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const { data } = await supabase.from("appointments").select("id, starts_at, service_name, duration_minutes, price, status, barber_id, barbers(salon_name, city, phone)").or(`client_user_id.eq.${user.id},client_phone.eq.${profile?.phone ?? ""}`).gte("starts_at", (/* @__PURE__ */ new Date()).toISOString()).neq("status", "cancelled").order("starts_at").limit(1);
			return data?.[0] ?? null;
		}
	});
	const { data: pastCount = 0 } = useQuery({
		queryKey: ["client-past-count", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const { count } = await supabase.from("appointments").select("id", {
				count: "exact",
				head: true
			}).or(`client_user_id.eq.${user.id},client_phone.eq.${profile?.phone ?? ""}`).eq("status", "completed");
			return count ?? 0;
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: `Bienvenue ${profile?.full_name || "sur BarberCraft"} 👋`,
				subtitle: "Suivez vos prochains rendez-vous de coiffure et retrouvez vos salons préférés.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/barbiers",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-4 mr-2" }), " Réserver un créneau"]
					})
				})
			}),
			nextAppt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border-2 border-amber-500/50 bg-gradient-to-r from-card to-amber-500/10 p-6 md:p-8 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), " Prochain Rendez-vous"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row md:items-center justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-extrabold text-foreground",
							children: nextAppt.barbers?.salon_name || "Salon Barbier"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted-foreground font-medium",
							children: [
								nextAppt.service_name,
								" • ",
								formatDT(nextAppt.price)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-3 py-1.5 text-amber-700 dark:text-amber-300",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" }),
									fmtDate(nextAppt.starts_at, "EEEE d MMMM yyyy"),
									" à ",
									fmtTime(nextAppt.starts_at)
								]
							}), nextAppt.barbers?.city && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 text-amber-500" }),
									" ",
									nextAppt.barbers.city
								]
							})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							size: "sm",
							className: "font-bold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/client/planning",
								children: "Gérer mon RDV"
							})
						})
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-dashed border-border bg-card p-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "mx-auto size-12 text-amber-500/50 mb-3" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold",
						children: "Aucun rendez-vous planifié"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground max-w-sm mx-auto",
						children: "Envie d'un nouveau dégradé ou d'un rituel barbe relaxant ? Trouvez votre barbier en un clic."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "mt-4 bg-amber-500 text-black font-extrabold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/barbiers",
							children: "Prendre rendez-vous"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Passages au salon",
						value: pastCount,
						icon: CircleCheck,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Statut fidélité",
						value: "Client Privilège",
						icon: Sparkles,
						tone: "brand"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Zéro file d'attente",
						value: "100% garanti",
						icon: Clock
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Salons recommandés pour vous",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/barbiers",
					className: "text-xs font-bold text-amber-500 hover:underline flex items-center",
					children: ["Voir tous les salons ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5 ml-1" })]
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground mb-4",
					children: "Réservez à nouveau chez nos artisans les plus plébiscités :"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/barbiers",
						className: "flex items-center gap-4 rounded-xl border border-border p-4 hover:border-amber-500/50 hover:bg-muted/30 transition-all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-12 place-items-center rounded-xl bg-amber-500/15 text-amber-600 font-extrabold text-sm",
							children: "GC"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold text-sm text-foreground",
							children: "The Gentlemen's Club"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "La Marsa • Note 4.9 ★"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/barbiers",
						className: "flex items-center gap-4 rounded-xl border border-border p-4 hover:border-amber-500/50 hover:bg-muted/30 transition-all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-12 place-items-center rounded-xl bg-amber-500/15 text-amber-600 font-extrabold text-sm",
							children: "BK"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold text-sm text-foreground",
							children: "Barber King Studio"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Ennasr 2, Ariana • Note 4.9 ★"
						})] })]
					})]
				})]
			})
		]
	});
}
//#endregion
export { ClientDashboard as component };
