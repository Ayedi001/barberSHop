import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { Ht as redirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-DTTWDyuz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var AuthCtx = (0, import_react.createContext)({
	user: null,
	ready: false
});
function AuthProvider({ children, onChange }) {
	const [state, setState] = (0, import_react.useState)({
		user: null,
		ready: false
	});
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
			setState({
				user: session?.user ?? null,
				ready: true
			});
			onChange?.(event);
		});
		supabase.auth.getSession().then(({ data }) => {
			setState({
				user: data.session?.user ?? null,
				ready: true
			});
		});
		return () => sub.subscription.unsubscribe();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthCtx.Provider, {
		value: state,
		children
	});
}
var useAuth = () => (0, import_react.useContext)(AuthCtx);
async function fetchRoles(userId) {
	const { data } = await supabase.from("user_roles").select("role").eq("user_id", userId);
	return (data ?? []).map((r) => r.role);
}
function homeForRoles(roles) {
	if (roles.includes("admin")) return "/admin";
	if (roles.includes("barber")) return "/pro";
	return "/client";
}
/** Client-side gate used in role layouts' beforeLoad */
async function requireRole(role) {
	const { data } = await supabase.auth.getUser();
	if (!data.user) throw redirect({ to: "/auth" });
	const roles = await fetchRoles(data.user.id);
	if (!roles.includes(role)) throw redirect({ to: homeForRoles(roles) });
	return {
		user: data.user,
		roles
	};
}
function safeRedirect(path) {
	if (!path || !path.startsWith("/") || path.startsWith("//")) return void 0;
	return path;
}
//#endregion
export { safeRedirect as a, requireRole as i, fetchRoles as n, useAuth as o, homeForRoles as r, AuthProvider as t };
