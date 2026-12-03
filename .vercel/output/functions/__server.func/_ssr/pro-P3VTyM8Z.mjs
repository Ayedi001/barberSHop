import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Q as CalendarCheck, T as Phone, U as ClipboardList, Y as Check, f as Sparkles, i as Users, n as X, r as Wallet, rt as ArrowRight, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as endOfMonth, i as startOfMonth, l as startOfDay, o as endOfDay } from "../_libs/date-fns.mjs";
import { a as formatDT, i as fmtTime, s as telLink, t as fmtDate } from "./format-C5H2IjTt.mjs";
import { a as StatCard, i as Panel, n as EmptyState, o as StatusBadge, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useMyBarber } from "./pro-CagjZRlZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pro-P3VTyM8Z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProDashboard() {
	const { data: barber, isLoading } = useMyBarber();
	const qc = useQueryClient();
	const [seeding, setSeeding] = (0, import_react.useState)(false);
	const monthStart = startOfMonth(/* @__PURE__ */ new Date()).toISOString();
	const monthEnd = endOfMonth(/* @__PURE__ */ new Date()).toISOString();
	const todayStart = startOfDay(/* @__PURE__ */ new Date()).toISOString();
	const todayEnd = endOfDay(/* @__PURE__ */ new Date()).toISOString();
	const { data: stats } = useQuery({
		queryKey: ["pro-stats", barber?.id],
		enabled: !!barber,
		queryFn: async () => {
			const bid = barber.id;
			const [todayAppts, monthPayments, clients, requests] = await Promise.all([
				supabase.from("appointments").select("id, status").eq("barber_id", bid).gte("starts_at", todayStart).lte("starts_at", todayEnd).neq("status", "cancelled"),
				supabase.from("payments").select("amount").eq("barber_id", bid).gte("paid_at", monthStart).lte("paid_at", monthEnd),
				supabase.from("clients").select("id", {
					count: "exact",
					head: true
				}).eq("barber_id", bid).eq("status", "active"),
				supabase.from("booking_requests").select("id", {
					count: "exact",
					head: true
				}).eq("barber_id", bid).eq("status", "pending")
			]);
			const cash = (monthPayments.data ?? []).reduce((s, p) => s + Number(p.amount), 0);
			return {
				todayCount: todayAppts.data?.length ?? 0,
				cash,
				clientsCount: clients.count ?? 0,
				requestsCount: requests.count ?? 0
			};
		}
	});
	const { data: upcoming = [] } = useQuery({
		queryKey: ["pro-upcoming", barber?.id],
		enabled: !!barber,
		queryFn: async () => {
			const { data } = await supabase.from("appointments").select("id, client_name, client_phone, service_name, duration_minutes, price, starts_at, status").eq("barber_id", barber.id).gte("starts_at", (/* @__PURE__ */ new Date()).toISOString()).neq("status", "cancelled").order("starts_at").limit(5);
			return data ?? [];
		}
	});
	const { data: pendingRequests = [] } = useQuery({
		queryKey: ["pro-pending-requests", barber?.id],
		enabled: !!barber,
		queryFn: async () => {
			const { data } = await supabase.from("booking_requests").select("id, client_name, client_phone, service_name, desired_date, desired_time, price, notes").eq("barber_id", barber.id).eq("status", "pending").order("created_at", { ascending: false }).limit(4);
			return data ?? [];
		}
	});
	async function seedDemo() {
		setSeeding(true);
		const { error } = await supabase.rpc("seed_my_barber_demo_data");
		setSeeding(false);
		if (error) {
			toast.error("Impossible de charger la démo", { description: error.message });
			return;
		}
		toast.success("Données de démo barbier créées !", { description: "Clients, prestations, rendez-vous et caisse ont été peuplés." });
		qc.invalidateQueries();
	}
	async function handleRequestDecision(id, decision) {
		const { error } = await supabase.from("booking_requests").update({
			status: decision,
			decided_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", id);
		if (error) {
			toast.error("Action impossible", { description: error.message });
			return;
		}
		toast.success(decision === "accepted" ? "Demande acceptée !" : "Demande refusée.");
		qc.invalidateQueries();
	}
	async function completeAppointment(id) {
		const { error } = await supabase.from("appointments").update({ status: "completed" }).eq("id", id);
		if (error) {
			toast.error("Mise à jour impossible", { description: error.message });
			return;
		}
		toast.success("Rendez-vous marqué comme effectué !");
		qc.invalidateQueries();
	}
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-24 text-center text-muted-foreground",
		children: "Chargement de votre espace..."
	});
	if (!barber) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: Scissors,
		title: "Fiche barbier non configurée",
		text: "Votre compte n'est pas encore associé à un salon de coiffure."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: `Bonjour ${barber.first_name} 💈`,
				subtitle: `Gestion du planning et activité de ${barber.salon_name}.`,
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: seedDemo,
					disabled: seeding,
					className: "border-amber-500/40 text-amber-600 dark:text-amber-400 font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 mr-2" }), seeding ? "Création des données..." : "Charger des données de démo"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "RDV Aujourd'hui",
						value: stats?.todayCount ?? "0",
						icon: CalendarCheck,
						tone: "brand"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Caisse ce mois",
						value: stats ? formatDT(stats.cash) : "0 DT",
						icon: Wallet,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Clients enregistrés",
						value: stats?.clientsCount ?? "0",
						icon: Users
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Demandes en attente",
						value: stats?.requestsCount ?? "0",
						icon: ClipboardList,
						tone: "warning"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Prochains rendez-vous au salon",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/pro/planning",
						className: "inline-flex items-center text-xs font-bold text-amber-500 hover:underline",
						children: ["Voir le planning complet ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5 ml-1" })]
					}),
					children: upcoming.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-8 text-center text-sm text-muted-foreground",
						children: "Aucun rendez-vous à venir. Chargez des données de démo pour tester !"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: upcoming.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "py-3.5 flex items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-sm text-foreground",
									children: a.client_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: a.status })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground mt-0.5",
								children: [
									a.service_name,
									" • ",
									fmtDate(a.starts_at, "d MMMM"),
									" à ",
									fmtTime(a.starts_at)
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									a.client_phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: telLink(a.client_phone),
										className: "grid size-8 place-items-center rounded-lg border border-border text-muted-foreground hover:text-amber-500 hover:bg-muted",
										title: "Appeler le client",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display font-bold text-sm text-foreground",
										children: formatDT(a.price)
									}),
									a.status === "confirmed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "ghost",
										onClick: () => completeAppointment(a.id),
										className: "h-8 text-xs text-emerald-600 hover:text-emerald-700 hover:bg-emerald-500/10",
										title: "Marquer comme terminé",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 mr-1" }), " Fait"]
									})
								]
							})]
						}, a.id))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Demandes de réservation en ligne",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/pro/demandes",
						className: "inline-flex items-center text-xs font-bold text-amber-500 hover:underline",
						children: ["Toutes les demandes ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5 ml-1" })]
					}),
					children: pendingRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-8 text-center text-sm text-muted-foreground",
						children: "Toutes les demandes ont été traitées."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: pendingRequests.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-sm text-foreground",
									children: r.client_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-0.5",
									children: [
										r.service_name,
										" • Le ",
										fmtDate(r.desired_date, "d MMMM"),
										" à ",
										r.desired_time
									]
								}),
								r.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-amber-600 dark:text-amber-400 mt-1 italic",
									children: [
										"\"",
										r.notes,
										"\""
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 self-end sm:self-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									onClick: () => handleRequestDecision(r.id, "accepted"),
									className: "h-8 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 mr-1" }), " Accepter"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => handleRequestDecision(r.id, "rejected"),
									className: "h-8 text-xs text-red-500 hover:bg-red-500/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5 mr-1" }), " Refuser"]
								})]
							})]
						}, r.id))
					})
				})]
			})
		]
	});
}
//#endregion
export { ProDashboard as component };
