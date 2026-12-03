import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-dN_mGmIK.js
var $$splitComponentImporter = () => import("./auth-BgAm-xzc.mjs");
var Route = createFileRoute("/auth")({
	validateSearch: (s) => ({
		...typeof s["redirect"] === "string" ? { redirect: s["redirect"] } : {},
		...s["mode"] === "forgot" ? { mode: "forgot" } : {}
	}),
	head: () => ({ meta: [
		{ title: "Connexion — BarberCraft" },
		{
			name: "description",
			content: "Connectez-vous à votre espace client, barbier professionnel ou administrateur."
		},
		{
			property: "og:title",
			content: "Connexion — BarberCraft"
		},
		{
			property: "og:description",
			content: "Accédez à votre espace BarberCraft."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
