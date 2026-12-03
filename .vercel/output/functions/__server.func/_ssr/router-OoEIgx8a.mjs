import "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { Ht as redirect, _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { i as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { i as requireRole, n as fetchRoles, r as homeForRoles, t as AuthProvider } from "./auth-DTTWDyuz.mjs";
import { t as Route$25 } from "./auth-dN_mGmIK.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { a as siteReviewsQuery, i as publicStatsQuery, n as barbersQuery, r as publicGalleryQuery } from "./public-queries-BLJJNcF9.mjs";
import { t as Route$26 } from "./barbier._slug-CR_HA2xk.mjs";
import { t as Route$27 } from "./barbiers-DarF7f-I.mjs";
import { t as workspaceHead } from "./workspace-head-DpxghISS.mjs";
import { t as Route$28 } from "./client-DjXHjcfl.mjs";
import { t as Route$29 } from "./pro-CagjZRlZ.mjs";
import { t as Route$30 } from "./inscription-CjnHPL1O.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DVoBA_8T.css";
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-7xl font-extrabold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-bold text-foreground",
					children: "Page introuvable"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "La page que vous recherchez n'existe pas ou a été déplacée."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-amber-600 shadow-soft",
						children: "Retour à l'accueil"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold text-foreground",
					children: "Une erreur est survenue"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Impossible de charger cette page. Vous pouvez réessayer ou revenir à l'accueil."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-black hover:bg-amber-600 shadow-soft",
						children: "Réessayer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-muted",
						children: "Accueil"
					})]
				})
			]
		})
	});
}
var Route$24 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "BarberCraft — Réservation Barbiers & Salons de Coiffure" },
			{
				name: "description",
				content: "Trouvez votre coiffeur-barbier, réservez votre créneau en temps réel et gérez votre salon de coiffure en ligne."
			},
			{
				name: "author",
				content: "BarberCraft"
			},
			{
				property: "og:title",
				content: "BarberCraft — Réservation Barbiers & Salons"
			},
			{
				property: "og:description",
				content: "Trouvez votre coiffeur-barbier, réservez en ligne et gérez votre planning."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "fr",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$24.useRouteContext();
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, {
			onChange: (event) => {
				if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
				router.invalidate();
				if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
				richColors: true,
				position: "top-right"
			})]
		})
	});
}
var $$splitComponentImporter$23 = () => import("./routes-C-k6deQp.mjs");
var Route$23 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "BarberCraft — Réservation en Ligne & Gestion Barbiers en Tunisie" },
		{
			name: "description",
			content: "Prenez rendez-vous en ligne chez les meilleurs coiffeurs et barbiers. Fini l'attente au salon, découvrez les tarifs, photos de coupes et réservez votre créneau en 30 secondes."
		},
		{
			property: "og:title",
			content: "BarberCraft — L'art du barbier moderne."
		},
		{
			property: "og:description",
			content: "Réservation en ligne chez les meilleurs barbiers. Zéro temps d'attente au salon."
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
	loader: async ({ context }) => {
		await Promise.all([
			context.queryClient.ensureQueryData(barbersQuery()),
			context.queryClient.ensureQueryData(publicStatsQuery()),
			context.queryClient.ensureQueryData(publicGalleryQuery()),
			context.queryClient.ensureQueryData(siteReviewsQuery())
		]);
	},
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./route-Di7iQBCH.mjs");
var Route$22 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async ({ location }) => {
		const { data } = await supabase.auth.getUser();
		if (!data.user) throw redirect({
			to: "/auth",
			search: { redirect: location.href }
		});
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("./a-propos-BJe4HYti.mjs");
var Route$21 = createFileRoute("/a-propos")({
	head: () => ({ meta: [{ title: "À Propos de BarberCraft — La Révolution du Barbershop" }, {
		name: "description",
		content: "Découvrez notre mission : moderniser l'expérience de coiffure masculine et valoriser le métier d'artisan barbier."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./comment-ca-marche-B8j80tIn.mjs");
var Route$20 = createFileRoute("/comment-ca-marche")({
	head: () => ({ meta: [{ title: "Comment ça marche ? — Guide BarberCraft" }, {
		name: "description",
		content: "Guide étape par étape pour les clients souhaitant réserver en ligne et les barbiers souhaitant gérer leur salon."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./contact-Dy_roC3v.mjs");
var Route$19 = createFileRoute("/contact")({
	head: () => ({ meta: [{ title: "Contactez l'Équipe BarberCraft" }, {
		name: "description",
		content: "Une question, un partenariat ou besoin d'assistance ? Contactez-nous."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./reset-password-DY7nqO-d.mjs");
var Route$18 = createFileRoute("/reset-password")({
	head: () => ({ meta: [{ title: "Nouveau mot de passe — BarberCraft" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./admin-Dp5IcjS0.mjs");
var Route$17 = createFileRoute("/_authenticated/admin")({
	beforeLoad: () => requireRole("admin"),
	head: () => workspaceHead("Administration"),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./espace-CwAOi_au.mjs");
var Route$16 = createFileRoute("/_authenticated/espace")({
	beforeLoad: async ({ context }) => {
		const roles = await fetchRoles(context.user.id);
		throw redirect({
			to: homeForRoles(roles),
			replace: true
		});
	},
	head: () => workspaceHead("Mon espace"),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./admin-Cx1iU4Qm.mjs");
var Route$15 = createFileRoute("/_authenticated/admin/")({
	head: () => workspaceHead("Tableau de bord — Super Admin"),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./barbiers-BCaMtEut.mjs");
var Route$14 = createFileRoute("/_authenticated/admin/barbiers")({
	head: () => workspaceHead("Gestion des Barbiers — Super Admin"),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./clients-WIIRlscW.mjs");
var Route$13 = createFileRoute("/_authenticated/admin/clients")({
	head: () => workspaceHead("Gestion des Utilisateurs — Super Admin"),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./demandes-JlfyCcX6.mjs");
var Route$12 = createFileRoute("/_authenticated/admin/demandes")({
	head: () => workspaceHead("Supervision Rendez-vous — Super Admin"),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./messages-Dv6c1V9s.mjs");
var Route$11 = createFileRoute("/_authenticated/admin/messages")({
	head: () => workspaceHead("Messages Reçus — Super Admin"),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./signalements-CFablNg5.mjs");
var Route$10 = createFileRoute("/_authenticated/admin/signalements")({
	head: () => workspaceHead("Signalements & Modération — Super Admin"),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./client-B_h7K2T_.mjs");
var Route$9 = createFileRoute("/_authenticated/client/")({
	head: () => workspaceHead("Tableau de bord — Espace Client"),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./mon-barbier-CStfSemW.mjs");
var Route$8 = createFileRoute("/_authenticated/client/mon-barbier")({
	head: () => workspaceHead("Mes Barbiers Favoris — Espace Client"),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./paiements-BjbDa0WV.mjs");
var Route$7 = createFileRoute("/_authenticated/client/paiements")({
	head: () => workspaceHead("Mes Reçus & Règlements — Espace Client"),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./planning-jiUMr74q.mjs");
var Route$6 = createFileRoute("/_authenticated/client/planning")({
	head: () => workspaceHead("Mes Rendez-vous — Espace Client"),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./pro-P3VTyM8Z.mjs");
var Route$5 = createFileRoute("/_authenticated/pro/")({
	head: () => workspaceHead("Tableau de bord — Espace Barbier"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./clients-DO3sKqsd.mjs");
var Route$4 = createFileRoute("/_authenticated/pro/clients")({
	head: () => workspaceHead("Fichier Clients — Espace Barbier"),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./demandes-CLCyrown.mjs");
var Route$3 = createFileRoute("/_authenticated/pro/demandes")({
	head: () => workspaceHead("Demandes de Réservation — Espace Barbier"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./finances-D04DDPkT.mjs");
var Route$2 = createFileRoute("/_authenticated/pro/finances")({
	head: () => workspaceHead("Caisse & Finances — Espace Barbier"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./planning-B1H09ljg.mjs");
var Route$1 = createFileRoute("/_authenticated/pro/planning")({
	head: () => workspaceHead("Planning & Agenda — Espace Barbier"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./profil-BbBd71fR.mjs");
var Route = createFileRoute("/_authenticated/pro/profil")({
	head: () => workspaceHead("Configuration Salon & Prestations — Espace Barbier"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$23.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$24
});
var AuthenticatedRouteRoute = Route$22.update({
	id: "/_authenticated",
	getParentRoute: () => Route$24
});
var AProposRoute = Route$21.update({
	id: "/a-propos",
	path: "/a-propos",
	getParentRoute: () => Route$24
});
var AuthRoute = Route$25.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$24
});
var BarbiersRoute = Route$27.update({
	id: "/barbiers",
	path: "/barbiers",
	getParentRoute: () => Route$24
});
var CommentCaMarcheRoute = Route$20.update({
	id: "/comment-ca-marche",
	path: "/comment-ca-marche",
	getParentRoute: () => Route$24
});
var ContactRoute = Route$19.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$24
});
var InscriptionRoute = Route$30.update({
	id: "/inscription",
	path: "/inscription",
	getParentRoute: () => Route$24
});
var ResetPasswordRoute = Route$18.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$24
});
var AuthenticatedAdminRoute = Route$17.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedClientRoute = Route$28.update({
	id: "/client",
	path: "/client",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedEspaceRoute = Route$16.update({
	id: "/espace",
	path: "/espace",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedProRoute = Route$29.update({
	id: "/pro",
	path: "/pro",
	getParentRoute: () => AuthenticatedRouteRoute
});
var BarbierSlugRoute = Route$26.update({
	id: "/barbier/$slug",
	path: "/barbier/$slug",
	getParentRoute: () => Route$24
});
var AuthenticatedAdminIndexRoute = Route$15.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedAdminRoute
});
var AuthenticatedAdminBarbiersRoute = Route$14.update({
	id: "/barbiers",
	path: "/barbiers",
	getParentRoute: () => AuthenticatedAdminRoute
});
var AuthenticatedAdminClientsRoute = Route$13.update({
	id: "/clients",
	path: "/clients",
	getParentRoute: () => AuthenticatedAdminRoute
});
var AuthenticatedAdminDemandesRoute = Route$12.update({
	id: "/demandes",
	path: "/demandes",
	getParentRoute: () => AuthenticatedAdminRoute
});
var AuthenticatedAdminMessagesRoute = Route$11.update({
	id: "/messages",
	path: "/messages",
	getParentRoute: () => AuthenticatedAdminRoute
});
var AuthenticatedAdminSignalementsRoute = Route$10.update({
	id: "/signalements",
	path: "/signalements",
	getParentRoute: () => AuthenticatedAdminRoute
});
var AuthenticatedClientIndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedClientRoute
});
var AuthenticatedClientMonBarbierRoute = Route$8.update({
	id: "/mon-barbier",
	path: "/mon-barbier",
	getParentRoute: () => AuthenticatedClientRoute
});
var AuthenticatedClientPaiementsRoute = Route$7.update({
	id: "/paiements",
	path: "/paiements",
	getParentRoute: () => AuthenticatedClientRoute
});
var AuthenticatedClientPlanningRoute = Route$6.update({
	id: "/planning",
	path: "/planning",
	getParentRoute: () => AuthenticatedClientRoute
});
var AuthenticatedProIndexRoute = Route$5.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedProRoute
});
var AuthenticatedProClientsRoute = Route$4.update({
	id: "/clients",
	path: "/clients",
	getParentRoute: () => AuthenticatedProRoute
});
var AuthenticatedProDemandesRoute = Route$3.update({
	id: "/demandes",
	path: "/demandes",
	getParentRoute: () => AuthenticatedProRoute
});
var AuthenticatedProFinancesRoute = Route$2.update({
	id: "/finances",
	path: "/finances",
	getParentRoute: () => AuthenticatedProRoute
});
var AuthenticatedProPlanningRoute = Route$1.update({
	id: "/planning",
	path: "/planning",
	getParentRoute: () => AuthenticatedProRoute
});
var AuthenticatedProProfilRoute = Route.update({
	id: "/profil",
	path: "/profil",
	getParentRoute: () => AuthenticatedProRoute
});
var AuthenticatedAdminRouteChildren = {
	AuthenticatedAdminBarbiersRoute,
	AuthenticatedAdminClientsRoute,
	AuthenticatedAdminDemandesRoute,
	AuthenticatedAdminMessagesRoute,
	AuthenticatedAdminSignalementsRoute,
	AuthenticatedAdminIndexRoute
};
var AuthenticatedAdminRouteWithChildren = AuthenticatedAdminRoute._addFileChildren(AuthenticatedAdminRouteChildren);
var AuthenticatedClientRouteChildren = {
	AuthenticatedClientMonBarbierRoute,
	AuthenticatedClientPaiementsRoute,
	AuthenticatedClientPlanningRoute,
	AuthenticatedClientIndexRoute
};
var AuthenticatedClientRouteWithChildren = AuthenticatedClientRoute._addFileChildren(AuthenticatedClientRouteChildren);
var AuthenticatedProRouteChildren = {
	AuthenticatedProClientsRoute,
	AuthenticatedProDemandesRoute,
	AuthenticatedProFinancesRoute,
	AuthenticatedProPlanningRoute,
	AuthenticatedProProfilRoute,
	AuthenticatedProIndexRoute
};
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAdminRoute: AuthenticatedAdminRouteWithChildren,
	AuthenticatedClientRoute: AuthenticatedClientRouteWithChildren,
	AuthenticatedEspaceRoute,
	AuthenticatedProRoute: AuthenticatedProRoute._addFileChildren(AuthenticatedProRouteChildren)
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AProposRoute,
	AuthRoute,
	BarbiersRoute,
	CommentCaMarcheRoute,
	ContactRoute,
	InscriptionRoute,
	ResetPasswordRoute,
	BarbierSlugRoute
};
var routeTree = Route$24._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
