import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { P as LoaderCircle, a as User, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { o as useAuth } from "./auth-DTTWDyuz.mjs";
import { t as Input } from "./input-Brxxq_R-.mjs";
import { t as Label } from "./label-zzZpNtlG.mjs";
import { t as AuthShell } from "./AuthShell-_gQtV5vP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as SocialButtons, t as OrDivider } from "./SocialButtons-P9qFKCUE.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B5PZCw88.mjs";
import { t as CITIES } from "./site-DvTfzs1g.mjs";
import { t as Route } from "./inscription-CjnHPL1O.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inscription-Cd05RuHv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SignupPage() {
	const search = Route.useSearch();
	const navigate = useNavigate();
	const { user, ready } = useAuth();
	const [role, setRole] = (0, import_react.useState)(search.type ?? "client");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("Tunis");
	const [salonName, setSalonName] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (ready && user) navigate({
			to: "/espace",
			replace: true
		});
	}, [
		ready,
		user,
		navigate
	]);
	async function signup(e) {
		e.preventDefault();
		if (!email || !password || !fullName) {
			toast.error("Veuillez renseigner tous les champs obligatoires.");
			return;
		}
		setBusy(true);
		const { data, error } = await supabase.auth.signUp({
			email: email.trim(),
			password,
			options: { data: {
				full_name: fullName.trim(),
				role,
				phone: phone.trim() || null,
				city,
				salon_name: role === "barber" ? salonName.trim() || `Salon ${fullName}` : null
			} }
		});
		setBusy(false);
		if (error) {
			toast.error("Inscription impossible", { description: error.message });
			return;
		}
		if (data.session) {
			toast.success("Compte créé avec succès !");
			navigate({
				to: "/espace",
				replace: true
			});
		} else {
			toast.success("Vérifiez vos emails", { description: "Un email de confirmation vous a été envoyé pour activer votre compte." });
			navigate({ to: "/auth" });
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "Créer un compte",
		subtitle: role === "barber" ? "Inscrivez votre salon et commencez à recevoir des réservations." : "Prenez rendez-vous en quelques clics sans attente.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 p-1 bg-muted/60 rounded-xl mb-6 border border-border",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setRole("client"),
					className: `flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${role === "client" ? "bg-card text-foreground shadow-soft border border-border" : "text-muted-foreground hover:text-foreground"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "size-4 text-emerald-500" }), " Client"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setRole("barber"),
					className: `flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${role === "barber" ? "bg-amber-500 text-black shadow-soft" : "text-muted-foreground hover:text-foreground"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-4" }), " Barbier Pro"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialButtons, { onSignedIn: () => navigate({
				to: "/espace",
				replace: true
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrDivider, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: signup,
				className: "space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "fullname",
						className: "text-xs",
						children: role === "barber" ? "Nom & Prénom du coiffeur *" : "Nom complet *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "fullname",
						value: fullName,
						onChange: (e) => setFullName(e.target.value),
						placeholder: "Ex: Mehdi Trabelsi",
						required: true,
						className: "h-10 mt-1"
					})] }),
					role === "barber" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "salon",
						className: "text-xs",
						children: "Nom de votre Salon / Barbershop *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "salon",
						value: salonName,
						onChange: (e) => setSalonName(e.target.value),
						placeholder: "Ex: The Gentlemen's Club",
						required: true,
						className: "h-10 mt-1"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "city",
							className: "text-xs",
							children: "Ville *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: city,
							onValueChange: setCity,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "city",
								className: "h-10 mt-1 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Ville" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: c,
								children: c
							}, c)) })]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "phone",
							className: "text-xs",
							children: "Téléphone"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "phone",
							value: phone,
							onChange: (e) => setPhone(e.target.value),
							placeholder: "+216 ...",
							className: "h-10 mt-1"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "email",
						className: "text-xs",
						children: "Adresse email *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "email",
						type: "email",
						value: email,
						onChange: (e) => setEmail(e.target.value),
						placeholder: "nom@exemple.com",
						required: true,
						className: "h-10 mt-1"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "password",
						className: "text-xs",
						children: "Mot de passe *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "password",
						type: "password",
						value: password,
						onChange: (e) => setPassword(e.target.value),
						placeholder: "Au moins 6 caractères",
						minLength: 6,
						required: true,
						className: "h-10 mt-1"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						className: "h-11 w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft mt-2",
						disabled: busy,
						children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin mr-2" }), role === "barber" ? "Inscrire mon salon" : "Créer mon compte client"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-xs text-muted-foreground",
				children: [
					"Déjà inscrit ?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth",
						className: "font-bold text-amber-500 hover:underline",
						children: "Se connecter"
					})
				]
			})
		]
	});
}
//#endregion
export { SignupPage as component };
