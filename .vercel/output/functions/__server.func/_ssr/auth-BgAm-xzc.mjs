import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { P as LoaderCircle, o as UserCheck, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as safeRedirect, o as useAuth } from "./auth-DTTWDyuz.mjs";
import { t as Route } from "./auth-dN_mGmIK.mjs";
import { t as Input } from "./input-Brxxq_R-.mjs";
import { t as Label } from "./label-zzZpNtlG.mjs";
import { t as AuthShell } from "./AuthShell-_gQtV5vP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as SocialButtons, t as OrDivider } from "./SocialButtons-P9qFKCUE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-BgAm-xzc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AuthPage() {
	const search = Route.useSearch();
	const navigate = useNavigate();
	const { user, ready } = useAuth();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const goNext = () => {
		const to = safeRedirect(search["redirect"]);
		if (to) window.location.assign(to);
		else navigate({
			to: "/espace",
			replace: true
		});
	};
	(0, import_react.useEffect)(() => {
		if (ready && user) goNext();
	}, [ready, user]);
	async function login(e) {
		e.preventDefault();
		setBusy(true);
		const { error } = await supabase.auth.signInWithPassword({
			email: email.trim(),
			password
		});
		setBusy(false);
		if (error) {
			toast.error("Identifiants incorrects", { description: "Vérifiez votre adresse email et votre mot de passe." });
			return;
		}
		toast.success("Bienvenue sur BarberCraft !");
	}
	async function forgot(e) {
		e.preventDefault();
		setBusy(true);
		const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
		setBusy(false);
		if (error) {
			toast.error("Envoi impossible", { description: error.message });
			return;
		}
		toast.success("Email envoyé", { description: "Suivez le lien reçu pour choisir un nouveau mot de passe." });
	}
	if (search["mode"] === "forgot") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "Mot de passe oublié",
		subtitle: "Recevez un lien de réinitialisation sécurisé sur votre adresse email.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: forgot,
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "email",
					children: "Email"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "email",
					name: "email",
					type: "email",
					value: email,
					onChange: (e) => setEmail(e.target.value),
					required: true,
					className: "h-11"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				className: "h-11 w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold",
				disabled: busy,
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin mr-2" }), " Envoyer le lien"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-center text-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/auth",
				className: "font-semibold text-amber-600 hover:underline",
				children: "← Retour à la connexion"
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "Bon retour 👋",
		subtitle: "Connectez-vous à votre espace personnel ou professionnel.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialButtons, { onSignedIn: goNext }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrDivider, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: login,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "email",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "email",
							name: "email",
							type: "email",
							value: email,
							onChange: (e) => setEmail(e.target.value),
							autoComplete: "email",
							placeholder: "nom@exemple.com",
							required: true,
							className: "h-11"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "password",
								children: "Mot de passe"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								search: { mode: "forgot" },
								className: "text-xs font-medium text-muted-foreground hover:text-amber-500",
								children: "Mot de passe oublié ?"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "password",
							name: "password",
							type: "password",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							autoComplete: "current-password",
							placeholder: "••••••••",
							required: true,
							className: "h-11"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						className: "h-11 w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft",
						disabled: busy,
						children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin mr-2" }), " Se connecter"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 pt-5 border-t border-border",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground text-center mb-2.5",
					children: "Accès Démo Rapide (Test)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: () => {
							setEmail("barbier@barbercraft.tn");
							setPassword("barber123");
						},
						className: "text-[11px] font-semibold border-amber-500/30 text-amber-600 dark:text-amber-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-3 mr-1" }), " Démo Barbier"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: () => {
							setEmail("client@barbercraft.tn");
							setPassword("client123");
						},
						className: "text-[11px] font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "size-3 mr-1 text-emerald-500" }), " Démo Client"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-xs text-muted-foreground",
				children: [
					"Vous n'avez pas encore de compte ?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/inscription",
						className: "font-bold text-amber-500 hover:underline",
						children: "Créer un compte"
					})
				]
			})
		]
	});
}
//#endregion
export { AuthPage as component };
