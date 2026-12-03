import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { n as GoogleIcon } from "./AuthShell-_gQtV5vP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SocialButtons-P9qFKCUE.js
var import_jsx_runtime = require_jsx_runtime();
function SocialButtons({ onSignedIn }) {
	async function signInWithGoogle() {
		const { data, error } = await supabase.auth.signInWithOAuth({
			provider: "google",
			options: { redirectTo: window.location.origin + "/auth" }
		});
		if (error) {
			toast.error("Connexion impossible", { description: error.message });
			return;
		}
		if (data?.url) return;
		onSignedIn();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			type: "button",
			variant: "outline",
			className: "h-11 border-border bg-card text-foreground hover:bg-muted font-medium",
			onClick: signInWithGoogle,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, {}), " Continuer avec Google"]
		})
	});
}
function OrDivider() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "my-6 flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" }),
			" ou ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" })
		]
	});
}
//#endregion
export { SocialButtons as n, OrDivider as t };
