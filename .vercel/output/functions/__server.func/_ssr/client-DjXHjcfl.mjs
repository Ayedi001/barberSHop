import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { i as requireRole, o as useAuth } from "./auth-DTTWDyuz.mjs";
import { t as workspaceHead } from "./workspace-head-DpxghISS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/client-DjXHjcfl.js
var $$splitComponentImporter = () => import("./client-BQ-MKO6G.mjs");
var Route = createFileRoute("/_authenticated/client")({
	beforeLoad: () => requireRole("client"),
	head: () => workspaceHead("Espace Client"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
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
//#endregion
export { useMyProfile as n, Route as t };
