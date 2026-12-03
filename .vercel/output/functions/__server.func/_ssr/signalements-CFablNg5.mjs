import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { L as Flag, W as CircleCheck } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as fmtDate } from "./format-C5H2IjTt.mjs";
import { i as Panel, n as EmptyState, o as StatusBadge, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signalements-CFablNg5.js
var import_jsx_runtime = require_jsx_runtime();
function AdminReportsPage() {
	const qc = useQueryClient();
	const { data: reports = [], isLoading } = useQuery({
		queryKey: ["admin-reports"],
		queryFn: async () => {
			const { data } = await supabase.from("reports").select("*").order("created_at", { ascending: false });
			return data ?? [];
		}
	});
	async function resolveReport(id) {
		const { error } = await supabase.from("reports").update({ status: "resolved" }).eq("id", id);
		if (error) {
			toast.error("Action impossible", { description: error.message });
			return;
		}
		toast.success("Signalement marqué comme résolu !");
		qc.invalidateQueries({ queryKey: ["admin-reports"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Signalements & Modération",
		subtitle: "Traitement des litiges, signalements d'avis ou alertes remontées par les utilisateurs."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: `Signalements (${reports.length})`,
		children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-12 text-center text-muted-foreground text-xs",
			children: "Chargement..."
		}) : reports.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: Flag,
			title: "Aucun signalement en cours",
			text: "Tous les litiges sont résolus ou aucun problème n'a été signalé."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3",
			children: reports.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-4 rounded-xl border border-border p-4 hover:bg-muted/20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-sm text-foreground",
							children: r.reason
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status })]
					}),
					r.details && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground leading-relaxed",
						children: r.details
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-muted-foreground mt-1",
						children: ["Signalé le ", fmtDate(r.created_at, "dd/MM/yyyy HH:mm")]
					})
				] }), r.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => resolveReport(r.id),
					className: "text-xs text-emerald-600 hover:bg-emerald-500/10 font-bold shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5 mr-1" }), " Résoudre"]
				})]
			}, r.id))
		})
	})] });
}
//#endregion
export { AdminReportsPage as component };
