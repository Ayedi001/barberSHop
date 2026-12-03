import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inscription-CjnHPL1O.js
var $$splitComponentImporter = () => import("./inscription-Cd05RuHv.mjs");
var Route = createFileRoute("/inscription")({
	validateSearch: (s) => ({ type: s["type"] === "barber" ? "barber" : "client" }),
	head: () => ({ meta: [{ title: "Inscription — BarberCraft" }, {
		name: "description",
		content: "Créez votre compte client ou inscrivez votre salon de coiffure masculine sur BarberCraft."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
