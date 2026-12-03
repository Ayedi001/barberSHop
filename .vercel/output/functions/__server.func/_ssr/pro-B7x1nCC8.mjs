import { h as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { F as LayoutDashboard, U as ClipboardList, Z as CalendarDays, i as Users, l as Store, r as Wallet } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { o as useAuth } from "./auth-DTTWDyuz.mjs";
import { t as DashboardShell } from "./DashboardShell-CHvxEP0Z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pro-B7x1nCC8.js
var import_jsx_runtime = require_jsx_runtime();
function useMyBarber() {
	const { user } = useAuth();
	return useQuery({
		queryKey: ["my-barber", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const { data, error } = await supabase.from("barbers").select("*").eq("user_id", user.id).maybeSingle();
			if (error) throw error;
			return data;
		}
	});
}
function ProLayout() {
	const { user } = useAuth();
	const { data: barber } = useMyBarber();
	const { data: pending = 0 } = useQuery({
		queryKey: ["pending-barber-requests", barber?.id],
		enabled: !!barber,
		queryFn: async () => {
			const { count } = await supabase.from("booking_requests").select("id", {
				count: "exact",
				head: true
			}).eq("barber_id", barber.id).eq("status", "pending");
			return count ?? 0;
		}
	});
	const nav = [
		{
			to: "/pro",
			label: "Tableau de bord",
			icon: LayoutDashboard,
			exact: true
		},
		{
			to: "/pro/planning",
			label: "Planning & Rendez-vous",
			icon: CalendarDays
		},
		{
			to: "/pro/demandes",
			label: "Demandes en attente",
			icon: ClipboardList,
			...pending > 0 ? { badge: pending } : {}
		},
		{
			to: "/pro/clients",
			label: "Mes Clients",
			icon: Users
		},
		{
			to: "/pro/finances",
			label: "Caisse & Revenus",
			icon: Wallet
		},
		{
			to: "/pro/profil",
			label: "Salon & Prestations",
			icon: Store
		}
	];
	const name = barber ? barber.salon_name || `${barber.first_name} ${barber.last_name}` : user?.email ?? "Barbier";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardShell, {
		nav,
		spaceLabel: "Espace Barbier Pro",
		userName: name,
		userSub: barber?.city ?? user?.email ?? void 0,
		publicLink: barber ? {
			to: "/barbier/$slug",
			params: { slug: barber.slug },
			label: "Voir ma fiche publique"
		} : void 0,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
//#endregion
export { ProLayout as component, useMyBarber };
