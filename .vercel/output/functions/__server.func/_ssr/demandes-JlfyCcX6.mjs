import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as formatDT, i as fmtTime, t as fmtDate } from "./format-C5H2IjTt.mjs";
import { i as Panel, o as StatusBadge, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/demandes-JlfyCcX6.js
var import_jsx_runtime = require_jsx_runtime();
function AdminAppointmentsPage() {
	const { data: appts = [], isLoading } = useQuery({
		queryKey: ["admin-all-appointments"],
		queryFn: async () => {
			const { data } = await supabase.from("appointments").select("id, client_name, client_phone, service_name, starts_at, price, status, barbers(salon_name)").order("starts_at", { ascending: false }).limit(50);
			return data ?? [];
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Supervision des Rendez-vous & Réservations",
		subtitle: "Flux en temps réel de tous les rendez-vous pris à travers les salons partenaires."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: `Derniers rendez-vous plateforme (${appts.length})`,
		children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-12 text-center text-muted-foreground text-xs",
			children: "Chargement..."
		}) : appts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-8 text-center text-xs text-muted-foreground",
			children: "Aucun rendez-vous enregistré."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-left text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b border-border bg-muted/30 uppercase text-[10px] text-muted-foreground font-bold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Date & Heure"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Salon Barbier"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Client"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Prestation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Montant"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4 text-right",
							children: "Statut"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: appts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "hover:bg-muted/20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-3.5 px-4 text-muted-foreground font-medium",
								children: [
									fmtDate(a.starts_at, "dd/MM/yyyy"),
									" à ",
									fmtTime(a.starts_at)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3.5 px-4 font-bold text-foreground",
								children: a.barbers?.salon_name || "Salon Barbier"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-3.5 px-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-foreground",
									children: a.client_name
								}), a.client_phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground",
									children: a.client_phone
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3.5 px-4 text-foreground font-medium",
								children: a.service_name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3.5 px-4 font-display font-extrabold text-foreground",
								children: formatDT(a.price)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3.5 px-4 text-right",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: a.status })
							})
						]
					}, a.id))
				})]
			})
		})
	})] });
}
//#endregion
export { AdminAppointmentsPage as component };
