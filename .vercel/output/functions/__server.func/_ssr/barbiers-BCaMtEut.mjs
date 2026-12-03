import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { i as Panel, o as StatusBadge, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as demoBarbers } from "./demo-barbers-BbXOQZqD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/barbiers-BCaMtEut.js
var import_jsx_runtime = require_jsx_runtime();
function AdminBarbersPage() {
	const qc = useQueryClient();
	const { data: barbers = [], isLoading } = useQuery({
		queryKey: ["admin-all-barbers"],
		queryFn: async () => {
			const { data } = await supabase.from("barbers").select("*").order("created_at", { ascending: false });
			return data && data.length > 0 ? data : demoBarbers;
		}
	});
	async function toggleStatus(id, currentStatus) {
		const nextStatus = currentStatus === "active" ? "suspended" : "active";
		const { error } = await supabase.from("barbers").update({ status: nextStatus }).eq("id", id);
		if (error) {
			toast.error("Action impossible", { description: error.message });
			return;
		}
		toast.success(nextStatus === "active" ? "Barbier activé" : "Barbier suspendu");
		qc.invalidateQueries({ queryKey: ["admin-all-barbers"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Gestion des Salons & Barbiers",
		subtitle: "Vérifiez les nouveaux salons partenaires, modérez leur statut et inspectez leur profil."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: `Tous les salons enregistrés (${barbers.length})`,
		children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-12 text-center text-muted-foreground text-xs",
			children: "Chargement des barbiers..."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-left text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b border-border bg-muted/30 uppercase text-[10px] text-muted-foreground font-bold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Salon / Nom"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Ville"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Contact"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Statut"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4 text-right",
							children: "Actions"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: barbers.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "hover:bg-muted/20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-3.5 px-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-sm text-foreground",
									children: b.salon_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground text-[11px]",
									children: [
										b.first_name,
										" ",
										b.last_name
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3.5 px-4 text-foreground font-medium",
								children: b.city
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3.5 px-4 text-muted-foreground",
								children: b.phone || b.email || "Non renseigné"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3.5 px-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: b.status || "active" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3.5 px-4 text-right",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: b.status === "active" ? "destructive" : "outline",
									onClick: () => toggleStatus(b.id, b.status || "active"),
									className: "text-xs font-bold",
									children: b.status === "active" ? "Suspendre" : "Activer"
								})
							})
						]
					}, b.id))
				})]
			})
		})
	})] });
}
//#endregion
export { AdminBarbersPage as component };
