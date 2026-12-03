import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { P as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { t as Input } from "./input-Brxxq_R-.mjs";
import { t as Label } from "./label-zzZpNtlG.mjs";
import { t as AuthShell } from "./AuthShell-_gQtV5vP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-password-DY7nqO-d.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPasswordPage() {
	const navigate = useNavigate();
	const [password, setPassword] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function updatePassword(e) {
		e.preventDefault();
		if (password.length < 6) {
			toast.error("Le mot de passe doit contenir au moins 6 caractères.");
			return;
		}
		setBusy(true);
		const { error } = await supabase.auth.updateUser({ password });
		setBusy(false);
		if (error) {
			toast.error("Impossible de modifier le mot de passe", { description: error.message });
			return;
		}
		toast.success("Mot de passe mis à jour !");
		navigate({
			to: "/espace",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		title: "Nouveau mot de passe",
		subtitle: "Choisissez votre nouveau mot de passe sécurisé pour accéder à votre espace.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: updatePassword,
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "pass",
				className: "text-xs",
				children: "Nouveau mot de passe"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "pass",
				type: "password",
				value: password,
				onChange: (e) => setPassword(e.target.value),
				placeholder: "••••••••",
				required: true,
				minLength: 6,
				className: "h-11 mt-1"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				disabled: busy,
				className: "h-11 w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft",
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin mr-2" }), " Enregistrer le mot de passe"]
			})]
		})
	});
}
//#endregion
export { ResetPasswordPage as component };
