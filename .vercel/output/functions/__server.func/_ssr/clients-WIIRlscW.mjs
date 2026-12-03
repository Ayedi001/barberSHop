import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as fmtDate } from "./format-C5H2IjTt.mjs";
import { i as Panel, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clients-WIIRlscW.js
var import_jsx_runtime = require_jsx_runtime();
function AdminClientsPage() {
	const { data: users = [], isLoading } = useQuery({
		queryKey: ["admin-all-users"],
		queryFn: async () => {
			const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
			return data ?? [];
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Utilisateurs & Profils Clients",
		subtitle: "Répertoire global des comptes utilisateurs enregistrés sur la plateforme BarberCraft."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: `Comptes enregistrés (${users.length})`,
		children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-12 text-center text-muted-foreground text-xs",
			children: "Chargement des comptes..."
		}) : users.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-8 text-center text-xs text-muted-foreground",
			children: "Aucun profil utilisateur."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-left text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b border-border bg-muted/30 uppercase text-[10px] text-muted-foreground font-bold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Nom complet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Email"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Téléphone"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Ville"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 px-4",
							children: "Date d'inscription"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: users.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "hover:bg-muted/20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4 font-bold text-foreground",
								children: u.full_name || "Utilisateur"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4 text-muted-foreground",
								children: u.email || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4 text-muted-foreground",
								children: u.phone || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4 text-foreground",
								children: u.city || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-4 text-muted-foreground",
								children: fmtDate(u.created_at, "dd/MM/yyyy")
							})
						]
					}, u.id))
				})]
			})
		})
	})] });
}
//#endregion
export { AdminClientsPage as component };
