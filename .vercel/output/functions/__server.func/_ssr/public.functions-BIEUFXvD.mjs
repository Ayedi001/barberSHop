import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { n as demoGalleryForBarber, r as demoReviewsForBarber, t as demoBarbers } from "./demo-barbers-BbXOQZqD.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public.functions-BIEUFXvD.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function publicClient() {
	const url = process.env["SUPABASE_URL"] || process.env["VITE_SUPABASE_URL"] || process.env["NEXT_PUBLIC_SUPABASE_URL"] || {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_PROJECT_ID": "uoqrjaitktrrqvczprlq",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_kghIJUMzrydoi9EsRzWjsQ_LkA40380",
		"VITE_SUPABASE_URL": "https://uoqrjaitktrrqvczprlq.supabase.co"
	}["VITE_SUPABASE_URL"] || {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_PROJECT_ID": "uoqrjaitktrrqvczprlq",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_kghIJUMzrydoi9EsRzWjsQ_LkA40380",
		"VITE_SUPABASE_URL": "https://uoqrjaitktrrqvczprlq.supabase.co"
	}["NEXT_PUBLIC_SUPABASE_URL"];
	const key = process.env["SUPABASE_PUBLISHABLE_KEY"] || process.env["VITE_SUPABASE_PUBLISHABLE_KEY"] || process.env["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"] || {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_PROJECT_ID": "uoqrjaitktrrqvczprlq",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_kghIJUMzrydoi9EsRzWjsQ_LkA40380",
		"VITE_SUPABASE_URL": "https://uoqrjaitktrrqvczprlq.supabase.co"
	}["VITE_SUPABASE_PUBLISHABLE_KEY"] || {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_PROJECT_ID": "uoqrjaitktrrqvczprlq",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_kghIJUMzrydoi9EsRzWjsQ_LkA40380",
		"VITE_SUPABASE_URL": "https://uoqrjaitktrrqvczprlq.supabase.co"
	}["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"];
	if (!url || !key) throw new Error("Missing Supabase environment variables: SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY");
	return createClient(url, key, {
		auth: {
			persistSession: false,
			autoRefreshToken: false,
			storage: void 0
		},
		global: { fetch: (input, init) => {
			const h = new Headers(init?.headers);
			if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
			h.set("apikey", key);
			return fetch(input, {
				...init,
				headers: h
			});
		} }
	});
}
var listPublicBarbers_createServerFn_handler = createServerRpc({
	id: "c6b483eb72a9f48c41584b3d9b20fef78033e990a4dab6c85eefe6e87939eb88",
	name: "listPublicBarbers",
	filename: "src/lib/public.functions.ts"
}, (opts) => listPublicBarbers.__executeServer(opts));
var listPublicBarbers = createServerFn({ method: "GET" }).handler(listPublicBarbers_createServerFn_handler, async () => {
	try {
		const { data, error } = await publicClient().from("barbers").select("id, slug, salon_name, first_name, last_name, city, address, phone, whatsapp, email, instagram, short_bio, bio, avatar_url, cover_url, experience_years, rating, review_count, services, availability, accepting_bookings").eq("status", "active").order("rating", { ascending: false });
		if (error || !data || data.length === 0) return demoBarbers;
		return data;
	} catch {
		return demoBarbers;
	}
});
var getPublicBarber_createServerFn_handler = createServerRpc({
	id: "46bb03001e280aebab4530d0295c2ff2db280f815b13326e608af2bf70d248c6",
	name: "getPublicBarber",
	filename: "src/lib/public.functions.ts"
}, (opts) => getPublicBarber.__executeServer(opts));
var getPublicBarber = createServerFn({ method: "GET" }).validator((d) => d).handler(getPublicBarber_createServerFn_handler, async ({ data: { slug } }) => {
	try {
		const { data, error } = await publicClient().from("barbers").select("id, slug, salon_name, first_name, last_name, city, address, phone, whatsapp, email, instagram, short_bio, bio, avatar_url, cover_url, experience_years, rating, review_count, services, availability, accepting_bookings").eq("slug", slug).maybeSingle();
		if (error || !data) return demoBarbers.find((b) => b.slug === slug) ?? null;
		return data;
	} catch {
		return demoBarbers.find((b) => b.slug === slug) ?? null;
	}
});
var listPublicGallery_createServerFn_handler = createServerRpc({
	id: "8d1083a7dd61160f5e3e8f495bcb64e0d66ecd1a29b5006a97ede20e851b1f2d",
	name: "listPublicGallery",
	filename: "src/lib/public.functions.ts"
}, (opts) => listPublicGallery.__executeServer(opts));
var listPublicGallery = createServerFn({ method: "GET" }).handler(listPublicGallery_createServerFn_handler, async () => {
	try {
		const { data, error } = await publicClient().from("galleries").select("id, image_url, caption, position").order("position").limit(12);
		if (error || !data || data.length === 0) return demoGalleryForBarber;
		return data;
	} catch {
		return demoGalleryForBarber;
	}
});
var listSiteReviews_createServerFn_handler = createServerRpc({
	id: "636668b34ef2e35247662f4f9f3fc654c68bfa9d97e183c2cf7ebcc1e4dae6dc",
	name: "listSiteReviews",
	filename: "src/lib/public.functions.ts"
}, (opts) => listSiteReviews.__executeServer(opts));
var listSiteReviews = createServerFn({ method: "GET" }).handler(listSiteReviews_createServerFn_handler, async () => {
	try {
		const { data, error } = await publicClient().from("reviews").select("id, barber_id, client_user_id, author_name, rating, comment, created_at").order("created_at", { ascending: false }).limit(6);
		if (error || !data || data.length === 0) return demoReviewsForBarber;
		return data;
	} catch {
		return demoReviewsForBarber;
	}
});
var getPublicStats_createServerFn_handler = createServerRpc({
	id: "9a971b001a0e068c0ad46e3d06c661bdb27954bc52fd27eebe3204b6e7ee5dfe",
	name: "getPublicStats",
	filename: "src/lib/public.functions.ts"
}, (opts) => getPublicStats.__executeServer(opts));
var getPublicStats = createServerFn({ method: "GET" }).handler(getPublicStats_createServerFn_handler, async () => {
	try {
		const [b, a, r] = await Promise.all([
			publicClient().from("barbers").select("id", {
				count: "exact",
				head: true
			}).eq("status", "active"),
			publicClient().from("appointments").select("id", {
				count: "exact",
				head: true
			}),
			publicClient().from("reviews").select("id", {
				count: "exact",
				head: true
			})
		]);
		return {
			barbers_count: b.count && b.count > 0 ? b.count : demoBarbers.length,
			appointments_count: a.count && a.count > 0 ? a.count : 480,
			cities_count: 8,
			reviews_count: r.count && r.count > 0 ? r.count : 240,
			avg_rating: 4.9
		};
	} catch {
		return {
			barbers_count: demoBarbers.length,
			appointments_count: 480,
			cities_count: 8,
			reviews_count: 240,
			avg_rating: 4.9
		};
	}
});
//#endregion
export { getPublicBarber_createServerFn_handler, getPublicStats_createServerFn_handler, listPublicBarbers_createServerFn_handler, listPublicGallery_createServerFn_handler, listSiteReviews_createServerFn_handler };
