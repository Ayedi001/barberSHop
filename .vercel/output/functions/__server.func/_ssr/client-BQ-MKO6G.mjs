import { h as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { F as LayoutDashboard, Q as CalendarCheck, r as Wallet, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { o as useAuth } from "./auth-DTTWDyuz.mjs";
import { t as DashboardShell } from "./DashboardShell-CHvxEP0Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/client-BQ-MKO6G.js
var import_jsx_runtime = require_jsx_runtime();
function useMyProfile() {
	const { user } = useAuth();
	return useQuery({
		queryKey: ["my-profile", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
			if (error) return null;
			return data;
		}
	});
}
function ClientLayout() {
	const { user } = useAuth();
	const { data: profile } = useMyProfile();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardShell, {
		nav: [
			{
				to: "/client",
				label: "Accueil",
				icon: LayoutDashboard,
				exact: true
			},
			{
				to: "/client/planning",
				label: "Mes Rendez-vous",
				icon: CalendarCheck
			},
			{
				to: "/client/mon-barbier",
				label: "Mes Barbiers",
				icon: Scissors
			},
			{
				to: "/client/paiements",
				label: "Mes Reçus & Caisse",
				icon: Wallet
			}
		],
		spaceLabel: "Espace Client",
		userName: profile?.full_name || user?.email || "Client",
		userSub: profile?.city ?? void 0,
		publicLink: {
			to: "/barbiers",
			label: "Trouver un barbier"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
//#endregion
export { ClientLayout as component, useMyProfile };
