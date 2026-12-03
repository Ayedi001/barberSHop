import { Gt as notFound, _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as barberQuery } from "./public-queries-BLJJNcF9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/barbier._slug-CR_HA2xk.js
var $$splitComponentImporter = () => import("./barbier._slug-B4NJETfI.mjs");
var Route = createFileRoute("/barbier/$slug")({
	head: ({ loaderData }) => {
		const b = loaderData;
		const title = b ? `${b.salon_name} — Coiffure & Barbe à ${b.city}` : "Barbier";
		return { meta: [
			{ title: `${title} | BarberCraft` },
			{
				name: "description",
				content: b?.short_bio ?? "Réservez votre séance de coiffure et barbe en ligne sans file d'attente."
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: b?.short_bio ?? ""
			},
			{
				property: "og:type",
				content: "profile"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	loader: async ({ params, context }) => {
		const barber = await context.queryClient.ensureQueryData(barberQuery(params.slug));
		if (!barber) throw notFound();
		return barber;
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
