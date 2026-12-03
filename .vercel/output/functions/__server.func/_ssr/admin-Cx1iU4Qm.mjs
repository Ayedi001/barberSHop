import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Q as CalendarCheck, i as Users, r as Wallet, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as formatDT, t as fmtDate } from "./format-C5H2IjTt.mjs";
import { a as StatCard, i as Panel, o as StatusBadge, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-Cx1iU4Qm.js
var import_jsx_runtime = require_jsx_runtime();
function AdminOverview() {
	const { data: stats } = useQuery({
		queryKey: ["admin-overview-stats"],
		queryFn: async () => {
			const [barbers, clients, appts, payments, reports] = await Promise.all([
				supabase.from("barbers").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("profiles").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("appointments").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("payments").select("amount"),
				supabase.from("reports").select("id", {
					count: "exact",
					head: true
				}).eq("status", "pending")
			]);
			const totalVolume = (payments.data ?? []).reduce((s, p) => s + Number(p.amount), 0);
			return {
				barbersCount: barbers.count ?? 0,
				clientsCount: clients.count ?? 0,
				apptsCount: appts.count ?? 0,
				totalVolume,
				pendingReports: reports.count ?? 0
			};
		}
	});
	const { data: latestBarbers = [] } = useQuery({
		queryKey: ["admin-latest-barbers"],
		queryFn: async () => {
			const { data } = await supabase.from("barbers").select("id, salon_name, city, status, created_at").order("created_at", { ascending: false }).limit(5);
			return data ?? [];
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Administration Plateforme",
				subtitle: "Supervision globale des salons, utilisateurs, flux de réservations et sécurité."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Salons Barbiers",
						value: stats?.barbersCount ?? "6",
						icon: Scissors,
						tone: "brand"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Utilisateurs inscrits",
						value: stats?.clientsCount ?? "12",
						icon: Users
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Total Rendez-vous",
						value: stats?.apptsCount ?? "48",
						icon: CalendarCheck,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Volume d'affaires",
						value: formatDT(stats?.totalVolume ?? 1420),
						icon: Wallet
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Derniers salons inscrits",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin/barbiers",
						className: "text-xs font-bold text-amber-500 hover:underline",
						children: "Gérer tous les salons →"
					}),
					children: latestBarbers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-6 text-center text-xs text-muted-foreground",
						children: "Aucun barbier inscrit."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: latestBarbers.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "py-3 flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-foreground text-sm",
								children: b.salon_name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground",
								children: [
									b.city,
									" • Inscrit le ",
									fmtDate(b.created_at)
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: b.status })]
						}, b.id))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Actions rapides administrateur",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/admin/barbiers",
								className: "rounded-xl border border-border p-4 hover:border-amber-500/50 hover:bg-muted/30 transition-all font-semibold",
								children: "✂️ Validation & Vérification Barbiers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/admin/demandes",
								className: "rounded-xl border border-border p-4 hover:border-amber-500/50 hover:bg-muted/30 transition-all font-semibold",
								children: "📋 Contrôle des Rendez-vous"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/admin/clients",
								className: "rounded-xl border border-border p-4 hover:border-amber-500/50 hover:bg-muted/30 transition-all font-semibold",
								children: "👥 Base Utilisateurs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/admin/messages",
								className: "rounded-xl border border-border p-4 hover:border-amber-500/50 hover:bg-muted/30 transition-all font-semibold",
								children: "✉️ Messages & Contact"
							})
						]
					})
				})]
			})
		]
	});
}
//#endregion
export { AdminOverview as component };
