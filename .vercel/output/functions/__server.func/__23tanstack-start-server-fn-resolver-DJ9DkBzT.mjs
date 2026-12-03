//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DJ9DkBzT.js
var manifest = {
	"46bb03001e280aebab4530d0295c2ff2db280f815b13326e608af2bf70d248c6": {
		functionName: "getPublicBarber_createServerFn_handler",
		importer: () => import("./_ssr/public.functions-BIEUFXvD.mjs")
	},
	"636668b34ef2e35247662f4f9f3fc654c68bfa9d97e183c2cf7ebcc1e4dae6dc": {
		functionName: "listSiteReviews_createServerFn_handler",
		importer: () => import("./_ssr/public.functions-BIEUFXvD.mjs")
	},
	"8d1083a7dd61160f5e3e8f495bcb64e0d66ecd1a29b5006a97ede20e851b1f2d": {
		functionName: "listPublicGallery_createServerFn_handler",
		importer: () => import("./_ssr/public.functions-BIEUFXvD.mjs")
	},
	"9a971b001a0e068c0ad46e3d06c661bdb27954bc52fd27eebe3204b6e7ee5dfe": {
		functionName: "getPublicStats_createServerFn_handler",
		importer: () => import("./_ssr/public.functions-BIEUFXvD.mjs")
	},
	"c6b483eb72a9f48c41584b3d9b20fef78033e990a4dab6c85eefe6e87939eb88": {
		functionName: "listPublicBarbers_createServerFn_handler",
		importer: () => import("./_ssr/public.functions-BIEUFXvD.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
