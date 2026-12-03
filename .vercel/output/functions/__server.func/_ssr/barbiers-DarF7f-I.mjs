import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as barbersQuery } from "./public-queries-BLJJNcF9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/barbiers-DarF7f-I.js
var $$splitComponentImporter = () => import("./barbiers-CZ0r_3U6.mjs");
var Route = createFileRoute("/barbiers")({
	validateSearch: (s) => ({
		...typeof s["q"] === "string" && s["q"] ? { q: s["q"] } : {},
		...typeof s["ville"] === "string" && s["ville"] ? { ville: s["ville"] } : {},
		...typeof s["categorie"] === "string" && s["categorie"] ? { categorie: s["categorie"] } : {},
		...s["dispo"] === true || s["dispo"] === "true" ? { dispo: true } : {}
	}),
	head: () => ({ meta: [
		{ title: "Trouver un Barbier & Salon de Coiffure — BarberCraft" },
		{
			name: "description",
			content: "Annuaire des meilleurs barbiers et salons en Tunisie : réservez en ligne par ville, comparez les dégradés, tarifs et avis clients."
		},
		{
			property: "og:title",
			content: "Nos Barbiers Partenaires — BarberCraft"
		},
		{
			property: "og:description",
			content: "Trouvez un barbier professionnel vérifié près de chez vous."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	loader: ({ context }) => context.queryClient.ensureQueryData(barbersQuery()),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
