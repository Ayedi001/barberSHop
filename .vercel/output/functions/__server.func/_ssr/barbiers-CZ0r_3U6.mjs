import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { _ as Search, m as SlidersHorizontal, n as X, v as Scissors } from "../_libs/lucide-react.mjs";
import { i as cn, t as Button } from "./Logo-CzvrhoI5.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { n as SiteLayout, t as PageHero } from "./SiteLayout-DhmPOmwg.mjs";
import { t as Input } from "./input-Brxxq_R-.mjs";
import { n as barbersQuery } from "./public-queries-BLJJNcF9.mjs";
import { t as Route } from "./barbiers-DarF7f-I.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B5PZCw88.mjs";
import { t as CITIES } from "./site-DvTfzs1g.mjs";
import { t as BarberCard } from "./BarberCard-DKcUCEQ0.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/barbiers-CZ0r_3U6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
function Directory() {
	const { data } = useSuspenseQuery(barbersQuery());
	const search = Route.useSearch();
	const navigate = useNavigate({ from: "/barbiers" });
	const cities = (0, import_react.useMemo)(() => [.../* @__PURE__ */ new Set([...CITIES, ...data.map((b) => b.city).filter(Boolean)])].sort(), [data]);
	const list = (0, import_react.useMemo)(() => {
		const q = (search.q ?? "").toLowerCase().trim();
		return data.filter((b) => {
			if (search.ville && b.city !== search.ville) return false;
			if (search.dispo && !b.accepting_bookings) return false;
			if (!q) return true;
			return [
				b.salon_name,
				b.first_name,
				b.last_name,
				b.city,
				b.short_bio,
				...b.services ?? []
			].join(" ").toLowerCase().includes(q);
		});
	}, [data, search]);
	const set = (patch) => navigate({
		search: (prev) => Object.fromEntries(Object.entries({
			...prev,
			...patch
		}).filter(([, v]) => v !== void 0)),
		replace: true
	});
	const hasFilters = !!(search.q || search.ville || search.categorie || search.dispo);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Annuaire des Salons",
		title: "Nos Barbiers & Salons Partenaires",
		subtitle: "Des maîtres artisans coiffeurs vérifiés, équipés pour vous offrir le meilleur dégradé et entretien de barbe."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "container-page -mt-8 pb-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-card md:grid-cols-[1.6fr_1fr_auto_auto] md:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: search.q ?? "",
							onChange: (e) => set({ q: e.target.value || void 0 }),
							placeholder: "Salon, barbier, style (Fade, Barbe, Soin...)",
							className: "h-11 pl-9"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: search.ville ?? "all",
						onValueChange: (v) => set({ ville: v === "all" ? void 0 : v }),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "h-11",
							"aria-label": "Ville",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Ville" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "Toutes les villes"
						}), cities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: c,
							children: c
						}, c))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex h-11 items-center gap-2 rounded-xl border border-input px-3 text-xs font-semibold cursor-pointer hover:bg-muted/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: !!search.dispo,
							onCheckedChange: (v) => set({ dispo: v || void 0 })
						}), "Disponibles aujourd'hui"]
					}),
					hasFilters ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: () => navigate({
							search: {},
							replace: true
						}),
						className: "text-xs text-muted-foreground hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4 mr-1" }), " Effacer"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "hidden items-center gap-1.5 px-3 text-xs font-semibold text-muted-foreground md:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-4 text-amber-500" }), " Filtres"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex items-center justify-between",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-extrabold text-foreground",
							children: list.length
						}),
						" salon",
						list.length > 1 ? "s" : "",
						" disponible",
						list.length > 1 ? "s" : ""
					]
				})
			}),
			list.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: list.map((barber) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarberCard, { barber }, barber.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 rounded-2xl border border-dashed border-border p-12 text-center bg-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid size-12 place-items-center rounded-2xl bg-amber-500/15 text-amber-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-4 font-display text-lg font-bold",
						children: "Aucun salon ne correspond à votre recherche"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Essayez de modifier votre mot-clé ou sélectionnez \"Toutes les villes\"."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => navigate({
								search: {},
								replace: true
							}),
							className: "font-semibold",
							children: "Réinitialiser les filtres"
						})
					})
				]
			})
		]
	})] });
}
//#endregion
export { Directory as component };
