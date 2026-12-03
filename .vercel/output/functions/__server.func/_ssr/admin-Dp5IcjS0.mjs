import { h as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { F as LayoutDashboard, L as Flag, M as Mail, U as ClipboardList, i as Users, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { o as useAuth } from "./auth-DTTWDyuz.mjs";
import { t as DashboardShell } from "./DashboardShell-CHvxEP0Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-Dp5IcjS0.js
var import_jsx_runtime = require_jsx_runtime();
function AdminLayout() {
	const { user } = useAuth();
	const { data: counts } = useQuery({
		queryKey: ["admin-badges"],
		refetchInterval: 6e4,
		queryFn: async () => {
			const [req, rep] = await Promise.all([supabase.from("booking_requests").select("id", {
				count: "exact",
				head: true
			}).eq("status", "pending"), supabase.from("reports").select("id", {
				count: "exact",
				head: true
			}).eq("status", "pending")]);
			return {
				requests: req.count ?? 0,
				reports: rep.count ?? 0
			};
		}
	});
	const nav = [
		{
			to: "/admin",
			label: "Vue d'ensemble",
			icon: LayoutDashboard,
			exact: true
		},
		{
			to: "/admin/barbiers",
			label: "Barbiers & Salons",
			icon: Scissors
		},
		{
			to: "/admin/clients",
			label: "Clients",
			icon: Users
		},
		{
			to: "/admin/demandes",
			label: "Rendez-vous & Demandes",
			icon: ClipboardList,
			...counts && counts.requests > 0 ? { badge: counts.requests } : {}
		},
		{
			to: "/admin/signalements",
			label: "Signalements",
			icon: Flag,
			...counts && counts.reports > 0 ? { badge: counts.reports } : {}
		},
		{
			to: "/admin/messages",
			label: "Messages reçus",
			icon: Mail
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardShell, {
		nav,
		spaceLabel: "Administration",
		userName: "Super Admin",
		userSub: user?.email ?? void 0,
		publicLink: {
			to: "/",
			label: "Retour au site public"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
//#endregion
export { AdminLayout as component };
