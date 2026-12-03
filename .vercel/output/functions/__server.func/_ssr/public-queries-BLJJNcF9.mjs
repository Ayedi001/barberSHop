import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-DJ9DkBzT.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-queries-BLJJNcF9.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var listPublicBarbers = createServerFn({ method: "GET" }).handler(createSsrRpc("c6b483eb72a9f48c41584b3d9b20fef78033e990a4dab6c85eefe6e87939eb88"));
var getPublicBarber = createServerFn({ method: "GET" }).validator((d) => d).handler(createSsrRpc("46bb03001e280aebab4530d0295c2ff2db280f815b13326e608af2bf70d248c6"));
var listPublicGallery = createServerFn({ method: "GET" }).handler(createSsrRpc("8d1083a7dd61160f5e3e8f495bcb64e0d66ecd1a29b5006a97ede20e851b1f2d"));
var listSiteReviews = createServerFn({ method: "GET" }).handler(createSsrRpc("636668b34ef2e35247662f4f9f3fc654c68bfa9d97e183c2cf7ebcc1e4dae6dc"));
var getPublicStats = createServerFn({ method: "GET" }).handler(createSsrRpc("9a971b001a0e068c0ad46e3d06c661bdb27954bc52fd27eebe3204b6e7ee5dfe"));
var barbersQuery = () => queryOptions({
	queryKey: ["public-barbers"],
	queryFn: () => listPublicBarbers()
});
var barberQuery = (slug) => queryOptions({
	queryKey: ["public-barber", slug],
	queryFn: () => getPublicBarber({ data: { slug } })
});
var publicGalleryQuery = () => queryOptions({
	queryKey: ["public-gallery"],
	queryFn: () => listPublicGallery()
});
var siteReviewsQuery = () => queryOptions({
	queryKey: ["site-reviews"],
	queryFn: () => listSiteReviews()
});
var publicStatsQuery = () => queryOptions({
	queryKey: ["public-stats"],
	queryFn: () => getPublicStats()
});
//#endregion
export { siteReviewsQuery as a, publicStatsQuery as i, barbersQuery as n, publicGalleryQuery as r, barberQuery as t };
