import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { O as MessageCircle, T as Phone, U as ClipboardList, Y as Check, n as X } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as formatDT, c as waLink, s as telLink, t as fmtDate } from "./format-C5H2IjTt.mjs";
import { n as EmptyState, o as StatusBadge, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useMyBarber } from "./pro-CagjZRlZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/demandes-CLCyrown.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RequestsPage() {
	const { data: barber } = useMyBarber();
	const qc = useQueryClient();
	const [filter, setFilter] = (0, import_react.useState)("pending");
	const { data: requests = [], isLoading } = useQuery({
		queryKey: [
			"pro-all-requests",
			barber?.id,
			filter
		],
		enabled: !!barber,
		queryFn: async () => {
			let q = supabase.from("booking_requests").select("*").eq("barber_id", barber.id).order("created_at", { ascending: false });
			if (filter !== "all") q = q.eq("status", filter);
			const { data, error } = await q;
			if (error) throw error;
			return data ?? [];
		}
	});
	async function handleDecision(req, decision) {
		const { error } = await supabase.from("booking_requests").update({
			status: decision,
			decided_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", req.id);
		if (error) {
			toast.error("Action impossible", { description: error.message });
			return;
		}
		if (decision === "accepted") {
			const startIso = (/* @__PURE__ */ new Date(`${req.desired_date}T${req.desired_time}:00`)).toISOString();
			const endIso = new Date(new Date(startIso).getTime() + 18e5).toISOString();
			await supabase.from("appointments").insert({
				barber_id: barber.id,
				client_name: req.client_name,
				client_phone: req.client_phone,
				client_email: req.client_email,
				service_name: req.service_name,
				price: req.price || 25,
				starts_at: startIso,
				ends_at: endIso,
				status: "confirmed",
				notes: req.notes
			});
			toast.success("Demande acceptée et ajoutée au planning !");
		} else toast.success("Demande refusée.");
		qc.invalidateQueries();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Demandes de Réservation en Ligne",
			subtitle: "Consultez et validez les rendez-vous pris par vos clients sur la plateforme."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-6 flex gap-2 border-b border-border pb-3",
			children: [
				"pending",
				"accepted",
				"rejected",
				"all"
			].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setFilter(f),
				className: `rounded-xl px-4 py-2 text-xs font-bold transition-all ${filter === f ? "bg-amber-500 text-black shadow-soft" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`,
				children: f === "pending" ? "En attente" : f === "accepted" ? "Acceptées" : f === "rejected" ? "Refusées" : "Toutes"
			}, f))
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-20 text-center text-muted-foreground",
			children: "Chargement des demandes..."
		}) : requests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: ClipboardList,
			title: "Aucune demande",
			text: "Vous n'avez aucune demande dans cette catégorie pour le moment."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3",
			children: requests.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card transition-all",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-foreground",
							children: r.client_name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground mt-1 font-medium",
						children: [
							r.service_name,
							" • Le",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: fmtDate(r.desired_date, "EEEE d MMMM")
							}),
							" ",
							"à ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: r.desired_time
							}),
							" (",
							formatDT(r.price),
							")"
						]
					}),
					r.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-amber-600 dark:text-amber-400 mt-1 italic",
						children: [
							"Note du client : \"",
							r.notes,
							"\""
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 self-end sm:self-center",
					children: [r.client_phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: waLink(r.client_phone, `Bonjour ${r.client_name}, concernant votre réservation chez ${barber?.salon_name}...`),
						target: "_blank",
						rel: "noreferrer",
						className: "grid size-9 place-items-center rounded-xl border border-border text-emerald-500 hover:bg-emerald-500/10",
						title: "Envoyer un WhatsApp",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: telLink(r.client_phone),
						className: "grid size-9 place-items-center rounded-xl border border-border text-muted-foreground hover:text-amber-500 hover:bg-muted",
						title: "Appeler",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" })
					})] }), r.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						onClick: () => handleDecision(r, "accepted"),
						className: "bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 mr-1" }), " Accepter"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						onClick: () => handleDecision(r, "rejected"),
						className: "text-xs text-red-500 hover:bg-red-500/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5 mr-1" }), " Refuser"]
					})] })]
				})]
			}, r.id))
		})
	] });
}
//#endregion
export { RequestsPage as component };
