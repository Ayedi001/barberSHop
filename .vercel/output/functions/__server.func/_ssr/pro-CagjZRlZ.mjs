import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { i as requireRole, o as useAuth } from "./auth-DTTWDyuz.mjs";
import { t as workspaceHead } from "./workspace-head-DpxghISS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pro-CagjZRlZ.js
var $$splitComponentImporter = () => import("./pro-B7x1nCC8.mjs");
var Route = createFileRoute("/_authenticated/pro")({
	beforeLoad: () => requireRole("barber"),
	head: () => workspaceHead("Espace Barbier Pro"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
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
//#endregion
export { useMyBarber as n, Route as t };
