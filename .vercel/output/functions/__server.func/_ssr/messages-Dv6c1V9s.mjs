import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { M as Mail, T as Phone } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as telLink, t as fmtDate } from "./format-C5H2IjTt.mjs";
import { i as Panel, n as EmptyState, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messages-Dv6c1V9s.js
var import_jsx_runtime = require_jsx_runtime();
function AdminMessagesPage() {
	const { data: messages = [], isLoading } = useQuery({
		queryKey: ["admin-contact-messages"],
		queryFn: async () => {
			const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
			return data ?? [];
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Messages de Contact & Demandes Partenaires",
		subtitle: "Messages envoyés depuis le formulaire de contact du site public."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: `Boîte de réception (${messages.length})`,
		children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-12 text-center text-muted-foreground text-xs",
			children: "Chargement..."
		}) : messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: Mail,
			title: "Aucun message pour l'instant",
			text: "Les messages envoyés par les visiteurs du site s'afficheront ici."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-4",
			children: messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-border p-4 hover:bg-muted/20 space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/50 pb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-bold text-sm text-foreground",
							children: m.subject
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								"De : ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: m.name
								}),
								" (",
								m.email,
								")"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-muted-foreground",
							children: fmtDate(m.created_at, "dd/MM/yyyy HH:mm")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-foreground/90 leading-relaxed whitespace-pre-wrap",
						children: m.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-1 flex items-center gap-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject)}`,
							className: "font-bold text-amber-500 hover:underline flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-3.5" }), " Répondre par email"]
						}), m.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: telLink(m.phone),
							className: "text-muted-foreground hover:text-foreground flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5" }),
								" ",
								m.phone
							]
						})]
					})
				]
			}, m.id))
		})
	})] });
}
//#endregion
export { AdminMessagesPage as component };
