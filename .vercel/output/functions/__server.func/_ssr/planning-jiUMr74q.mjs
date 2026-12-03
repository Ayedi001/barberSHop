import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { H as Clock, Q as CalendarCheck, j as MapPin, n as X, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { o as useAuth } from "./auth-DTTWDyuz.mjs";
import { a as formatDT, i as fmtTime, t as fmtDate } from "./format-C5H2IjTt.mjs";
import { n as EmptyState, o as StatusBadge, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useMyProfile } from "./client-DjXHjcfl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/planning-jiUMr74q.js
var import_jsx_runtime = require_jsx_runtime();
function ClientPlanningPage() {
	const { user } = useAuth();
	const { data: profile } = useMyProfile();
	const qc = useQueryClient();
	const { data: appointments = [], isLoading } = useQuery({
		queryKey: ["client-appointments", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const { data, error } = await supabase.from("appointments").select("id, starts_at, service_name, duration_minutes, price, status, notes, barber_id, barbers(salon_name, city, address, phone)").or(`client_user_id.eq.${user.id},client_phone.eq.${profile?.phone ?? ""}`).order("starts_at", { ascending: false });
			if (error) return [];
			return data ?? [];
		}
	});
	async function cancelAppointment(id) {
		const { error } = await supabase.from("appointments").update({ status: "cancelled" }).eq("id", id);
		if (error) {
			toast.error("Impossible d'annuler le rendez-vous", { description: error.message });
			return;
		}
		toast.success("Rendez-vous annulé.");
		qc.invalidateQueries({ queryKey: ["client-appointments"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Mes Rendez-vous",
		subtitle: "Retrouvez l'historique complet de vos passages en salon et vos prochaines séances de coiffure.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/barbiers",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-4 mr-2" }), " Prendre un nouveau RDV"]
			})
		})
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-20 text-center text-muted-foreground",
		children: "Chargement de vos rendez-vous..."
	}) : appointments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: CalendarCheck,
		title: "Aucun rendez-vous enregistré",
		text: "Vous n'avez pas encore de rendez-vous programmé. Choisissez un barbier et réservez votre créneau !",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			className: "bg-amber-500 text-black font-bold",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/barbiers",
				children: "Trouver un barbier"
			})
		})
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4",
		children: appointments.map((a) => {
			const isUpcoming = new Date(a.starts_at) >= /* @__PURE__ */ new Date() && a.status !== "cancelled";
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border p-5 shadow-soft transition-all ${isUpcoming ? "border-amber-500/40 bg-card hover:shadow-card" : "border-border bg-card/60 opacity-90"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-foreground",
							children: a.barbers?.salon_name || "Salon Barbier"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: a.status })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold text-foreground mt-1",
						children: [
							a.service_name,
							" • ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-amber-500",
								children: formatDT(a.price)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground mt-1 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 font-medium",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3 text-amber-500" }),
								fmtDate(a.starts_at, "EEEE d MMMM yyyy"),
								" à ",
								fmtTime(a.starts_at)
							]
						}), a.barbers?.city && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3 text-muted-foreground" }),
								" ",
								a.barbers.city
							]
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 self-end sm:self-center",
					children: [isUpcoming && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => cancelAppointment(a.id),
						className: "text-xs text-red-500 hover:bg-red-500/10 border-red-500/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5 mr-1" }), " Annuler"]
					}), a.barbers?.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${a.barbers.phone}`,
						className: "inline-flex items-center justify-center rounded-xl border border-border px-3 py-1.5 text-xs font-bold text-foreground hover:bg-muted",
						children: "Contacter le salon"
					})]
				})]
			}, a.id);
		})
	})] });
}
//#endregion
export { ClientPlanningPage as component };
