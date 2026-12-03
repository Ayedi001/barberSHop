import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { x as Receipt } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { o as useAuth } from "./auth-DTTWDyuz.mjs";
import { a as formatDT, t as fmtDate } from "./format-C5H2IjTt.mjs";
import { i as Panel, n as EmptyState, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/paiements-BjbDa0WV.js
var import_jsx_runtime = require_jsx_runtime();
function ClientPaymentsPage() {
	const { user } = useAuth();
	const { data: payments = [], isLoading } = useQuery({
		queryKey: ["client-payments", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const { data } = await supabase.from("payments").select("id, amount, method, note, paid_at, barbers(salon_name)").order("paid_at", { ascending: false });
			return data ?? [];
		}
	});
	payments.reduce((s, p) => s + Number(p.amount), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Mes Reçus & Règlements",
		subtitle: "Historique de vos paiements et justificatifs de prestations en salon."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: "Historique des paiements au salon",
		children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-12 text-center text-muted-foreground",
			children: "Chargement des reçus..."
		}) : payments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: Receipt,
			title: "Aucun reçu pour l'instant",
			text: "Vos justificatifs de paiement apparaîtront ici après chaque séance terminée."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-left text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b border-border bg-muted/30 uppercase text-[10px] text-muted-foreground font-bold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Date"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Salon"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Prestation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Règlement"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4 text-right",
							children: "Montant"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: payments.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "hover:bg-muted/20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4 text-muted-foreground font-medium",
								children: fmtDate(p.paid_at, "dd/MM/yyyy HH:mm")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4 font-bold text-foreground",
								children: p.barbers?.salon_name || "Salon Barbier"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4 text-foreground font-medium",
								children: p.note || "Prestation Coiffure & Barbe"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase",
									children: p.method === "cash" ? "Espèces" : p.method === "card" ? "Carte" : "Virement"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4 text-right font-display font-bold text-sm text-foreground",
								children: formatDT(p.amount)
							})
						]
					}, p.id))
				})]
			})
		})
	})] });
}
//#endregion
export { ClientPaymentsPage as component };
