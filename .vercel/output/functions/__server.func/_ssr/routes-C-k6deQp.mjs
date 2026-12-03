import { r as __toESM } from "../_runtime.mjs";
import { t as BARBER_IMAGES } from "./barber-images-BazTmEU5.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as AccordionTrigger$1, i as AccordionItem$1, n as AccordionContent$1, r as AccordionHeader, t as Accordion$1, v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { $ as Box, J as ChevronDown, O as MessageCircle, Q as CalendarCheck, R as Eye, W as CircleCheck, _ as Search, b as RotateCcw, f as Sparkles, h as ShieldCheck, i as Users, j as MapPin, rt as ArrowRight, tt as BadgeCheck, u as Star, v as Scissors } from "../_libs/lucide-react.mjs";
import { i as cn, t as Button } from "./Logo-CzvrhoI5.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { n as SiteLayout } from "./SiteLayout-DhmPOmwg.mjs";
import { a as siteReviewsQuery, i as publicStatsQuery, n as barbersQuery, r as publicGalleryQuery } from "./public-queries-BLJJNcF9.mjs";
import { n as ReviewWidgets, t as PhotoGallery } from "./ReviewWidgets-ByGwistP.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B5PZCw88.mjs";
import { n as SERVICE_CATEGORIES, t as CITIES } from "./site-DvTfzs1g.mjs";
import { t as BarberCard } from "./BarberCard-DKcUCEQ0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C-k6deQp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HowSteps() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-6 md:grid-cols-3",
		children: [
			{
				num: "01",
				icon: Search,
				title: "Trouvez le barbier idéal",
				desc: "Explorez les meilleurs salons près de chez vous, comparez les dégradés, tarifs, avis vérifiés et portfolios réels."
			},
			{
				num: "02",
				icon: CalendarCheck,
				title: "Réservez en 30 secondes",
				desc: "Choisissez votre prestation (coupe, barbe, soin) et votre créneau disponible en temps réel, 24h/24 et 7j/7."
			},
			{
				num: "03",
				icon: Sparkles,
				title: "Zéro file d'attente",
				desc: "Arrivez à l'heure convenue au salon : votre fauteuil est prêt. Profitez d'un service premium sans perdre votre temps."
			}
		].map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:border-amber-500/40 hover:shadow-card group",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-12 place-items-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "size-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-3xl font-extrabold text-muted-foreground/30 group-hover:text-amber-500/40 transition-colors",
						children: s.num
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-5 font-display text-lg font-bold text-foreground",
					children: s.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground leading-relaxed",
					children: s.desc
				})
			]
		}, s.num))
	});
}
var Accordion = Accordion$1;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionItem$1, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionHeader, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionTrigger$1, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = AccordionTrigger$1.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent$1, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = AccordionContent$1.displayName;
var FAQS = [
	{
		q: "Comment fonctionne la réservation sur BarberCraft ?",
		a: "C'est très simple : choisissez un barbier ou salon sur la plateforme, sélectionnez votre prestation (coupe, barbe, pack complet), puis l'horaire qui vous arrange. Vous recevez une confirmation instantanée."
	},
	{
		q: "Dois-je payer en ligne lors de la réservation ?",
		a: "Non, la majorité des barbiers acceptent le règlement directement sur place au salon après votre prestation (espèces, carte bancaire ou virement instantané)."
	},
	{
		q: "Puis-je modifier ou annuler mon rendez-vous ?",
		a: "Oui, vous pouvez facilement annuler ou reporter votre créneau depuis votre espace client ou via le lien reçu, au minimum 2 heures à l'avance pour libérer la place."
	},
	{
		q: "Je suis coiffeur ou gérant d'un salon de coiffure, comment m'inscrire ?",
		a: "Cliquez sur 'Espace Pro Barbier' puis 'Rejoindre la plateforme'. Vous pourrez créer votre profil en 2 minutes, configurer vos prestations, tarifs et horaires d'ouverture."
	},
	{
		q: "Quels sont les avantages pour les professionnels du cheveu ?",
		a: "BarberCraft élimine les files d'attente désorganisées, remplit vos créneaux creux, envoie des rappels SMS/WhatsApp automatiques pour réduire les rendez-vous manqués et vous donne une visibilité premium en ligne."
	}
];
function Faq() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
		type: "single",
		collapsible: true,
		className: "w-full max-w-3xl mx-auto space-y-3",
		children: FAQS.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
			value: `item-${i}`,
			className: "rounded-xl border border-border bg-card px-5 shadow-soft",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
				className: "text-left font-display text-sm md:text-base font-bold text-foreground hover:text-amber-500 hover:no-underline py-4",
				children: f.q
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
				className: "text-sm text-muted-foreground leading-relaxed pb-4",
				children: f.a
			})]
		}, i))
	});
}
function SectionHeading({ tag, title, subtitle, center = true, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `mb-10 md:mb-14 ${center ? "text-center mx-auto max-w-2xl" : "max-w-2xl"} ${className}`,
		children: [
			tag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "inline-block rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-3",
				children: tag
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl font-extrabold tracking-tight text-foreground md:text-4xl",
				children: title
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-base text-muted-foreground leading-relaxed",
				children: subtitle
			})
		]
	});
}
function Hero3DShowcase({ imageSrc = BARBER_IMAGES.hero3d, salonName = "The Royal Blade — Private Barber Lounge", salonSubtitle = "Les Berges du Lac 2 • Ouvert jusqu'à 21h00", salonSlug = "rayen-royal-blade", rating = 4.98, reviewCount = 194 }) {
	const containerRef = (0, import_react.useRef)(null);
	const [preset, setPreset] = (0, import_react.useState)("auto");
	const [tilt, setTilt] = (0, import_react.useState)({
		rx: 4,
		ry: -8,
		gx: 50,
		gy: 35
	});
	const pointerRef = (0, import_react.useRef)({
		active: false,
		targetRx: 4,
		targetRy: -8,
		targetGx: 50,
		targetGy: 35
	});
	const currentRef = (0, import_react.useRef)({
		rx: 4,
		ry: -8,
		gx: 50,
		gy: 35
	});
	(0, import_react.useEffect)(() => {
		let frameId = 0;
		let start = performance.now();
		const animate = (now) => {
			const elapsed = (now - start) / 1e3;
			let goalRx = pointerRef.current.targetRx;
			let goalRy = pointerRef.current.targetRy;
			let goalGx = pointerRef.current.targetGx;
			let goalGy = pointerRef.current.targetGy;
			if (!pointerRef.current.active) if (preset === "auto") {
				goalRx = Math.sin(elapsed * .9) * 6 + 2;
				goalRy = Math.cos(elapsed * .65) * 10;
				goalGx = 50 + Math.cos(elapsed * .65) * 28;
				goalGy = 40 + Math.sin(elapsed * .9) * 20;
			} else if (preset === "left") {
				goalRx = 4;
				goalRy = -14;
				goalGx = 28;
				goalGy = 35;
			} else if (preset === "right") {
				goalRx = 4;
				goalRy = 14;
				goalGx = 72;
				goalGy = 35;
			} else {
				goalRx = 0;
				goalRy = 0;
				goalGx = 50;
				goalGy = 30;
			}
			const ease = .08;
			currentRef.current.rx += (goalRx - currentRef.current.rx) * ease;
			currentRef.current.ry += (goalRy - currentRef.current.ry) * ease;
			currentRef.current.gx += (goalGx - currentRef.current.gx) * ease;
			currentRef.current.gy += (goalGy - currentRef.current.gy) * ease;
			setTilt({
				rx: Number(currentRef.current.rx.toFixed(2)),
				ry: Number(currentRef.current.ry.toFixed(2)),
				gx: Number(currentRef.current.gx.toFixed(1)),
				gy: Number(currentRef.current.gy.toFixed(1))
			});
			frameId = requestAnimationFrame(animate);
		};
		frameId = requestAnimationFrame(animate);
		return () => cancelAnimationFrame(frameId);
	}, [preset]);
	function handlePointerMove(e) {
		const el = containerRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		const px = (e.clientX - rect.left) / rect.width;
		const py = (e.clientY - rect.top) / rect.height;
		pointerRef.current.active = true;
		pointerRef.current.targetRy = (px - .5) * 26;
		pointerRef.current.targetRx = (.5 - py) * 18;
		pointerRef.current.targetGx = px * 100;
		pointerRef.current.targetGy = py * 100;
	}
	function handlePointerLeave() {
		pointerRef.current.active = false;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mx-auto w-full max-w-lg lg:max-w-none select-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: containerRef,
			onPointerMove: handlePointerMove,
			onPointerLeave: handlePointerLeave,
			className: "relative py-4",
			style: { perspective: "1300px" },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative rounded-3xl transition-shadow duration-300 will-change-transform",
				style: {
					transformStyle: "preserve-3d",
					transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-amber-500/30 via-amber-400/10 to-orange-500/25 blur-2xl opacity-80 pointer-events-none",
						style: { transform: "translateZ(-45px)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-3xl border border-amber-500/30 bg-zinc-950 shadow-[0_35px_80px_-20px_rgba(0,0,0,0.65)]",
						style: { transform: "translateZ(0px)" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: imageSrc,
								alt: "Intérieur du salon barbier en 3D",
								className: "w-full h-[400px] md:h-[460px] object-cover transition-transform duration-700 ease-out",
								style: { transform: `scale(1.07) translate3d(${-tilt.ry * .45}px, ${tilt.rx * .45}px, 0)` }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35 pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "absolute inset-0 pointer-events-none mix-blend-screen opacity-55",
								style: { background: `radial-gradient(circle 340px at ${tilt.gx}% ${tilt.gy}%, rgba(251, 191, 36, 0.28), transparent 70%)` }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "absolute inset-0 opacity-15 pointer-events-none",
								style: {
									backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
									backgroundSize: "32px 32px"
								}
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-4 left-4 flex items-center gap-2 rounded-full border border-amber-400/40 bg-black/75 px-3.5 py-1.5 text-xs font-bold text-amber-300 backdrop-blur-md shadow-xl",
						style: { transform: "translateZ(52px)" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							className: "size-3.5 text-amber-400 animate-spin",
							style: { animationDuration: "8s" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expérience Salon 3D" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md shadow-xl",
						style: { transform: "translateZ(44px)" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-3.5 fill-amber-400 text-amber-400" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rating }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-white/60 font-normal",
								children: [
									"(",
									reviewCount,
									" avis)"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "hidden sm:grid absolute -right-3 top-1/2 -translate-y-1/2 size-12 place-items-center rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-400 to-amber-600 text-black shadow-2xl",
						style: { transform: "translateZ(72px) rotate(12deg)" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/barbier/$slug",
						params: { slug: salonSlug },
						className: "group absolute bottom-5 left-5 right-5 block rounded-2xl border border-white/15 bg-black/80 p-4 text-white backdrop-blur-xl shadow-[0_20px_45px_rgba(0,0,0,0.65)] transition-colors hover:border-amber-400/50",
						style: { transform: "translateZ(64px)" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-10 shrink-0 place-items-center rounded-xl bg-amber-500 text-black font-extrabold text-xs shadow-md",
									children: "RB"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-bold group-hover:text-amber-300 transition-colors",
										children: salonName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs text-white/70",
										children: salonSubtitle
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "shrink-0 inline-flex items-center gap-1 rounded-lg bg-amber-500/20 border border-amber-400/30 px-2.5 py-1 text-[11px] font-bold text-amber-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3" }), " Réserver"]
							})]
						})
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 flex flex-wrap items-center justify-between gap-2 px-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] font-medium text-muted-foreground flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-3.5 text-amber-500" }), "Survolez l'image pour explorer en 3D"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1 rounded-xl border border-border bg-card/80 p-1 shadow-soft",
				children: [
					{
						id: "auto",
						label: "Auto 3D"
					},
					{
						id: "left",
						label: "Gauche"
					},
					{
						id: "right",
						label: "Droite"
					},
					{
						id: "front",
						label: "Face"
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setPreset(item.id),
					className: `rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${preset === item.id ? "bg-amber-500 text-black shadow-xs" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`,
					children: [item.id === "auto" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "inline size-3 mr-1 -mt-0.5" }), item.label]
				}, item.id))
			})]
		})]
	});
}
var LazyVirtualBarberLounge3D = (0, import_react.lazy)(() => import("./VirtualBarberLounge3D-Cxomb2Wh.mjs").then((m) => ({ default: m.VirtualBarberLounge3D })));
var Lounge3DErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.state = { hasError: false };
	}
	static getDerivedStateFromError() {
		return { hasError: true };
	}
	render() {
		if (this.state.hasError) return this.props.fallback;
		return this.props.children;
	}
};
function ClientVirtualBarberLounge3D({ barberSlug, salonName }) {
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setMounted(true);
	}, []);
	const fallback = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-[2rem] overflow-hidden ring-1 ring-white/15 bg-zinc-950",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: BARBER_IMAGES.hero3d,
			alt: salonName ?? "Salon Virtuel 3D",
			className: "w-full h-full object-cover opacity-75"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40 grid place-items-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-full ring-1 ring-amber-400/40 bg-zinc-950/80 px-5 py-2.5 text-xs font-bold text-amber-300 backdrop-blur-xl",
				children: "Chargement du Salon Virtuel 3D..."
			})
		})]
	});
	if (!mounted) return fallback;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lounge3DErrorBoundary, {
		fallback,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyVirtualBarberLounge3D, {
				barberSlug,
				salonName
			})
		})
	});
}
var BENEFITS = [
	{
		Icon: CalendarCheck,
		title: "Créneau garanti, zéro attente",
		text: "Votre fauteuil vous attend à l'heure exacte. Plus besoin de patienter 2 heures dans le salon le samedi."
	},
	{
		Icon: BadgeCheck,
		title: "Maîtres barbiers vérifiés",
		text: "Une sélection rigoureuse de salons réputés et d'artisans passionnés par l'excellence du dégradé et de la barbe."
	},
	{
		Icon: Scissors,
		title: "Transparence totale des tarifs",
		text: "Consultez le menu complet des prestations, la durée estimée et les prix sans mauvaise surprise."
	},
	{
		Icon: Sparkles,
		title: "Rituels de soin premium",
		text: "Serviette chaude relaxante, rasage au coupe-chou, black mask et soins aux huiles essentielles naturelles."
	},
	{
		Icon: MessageCircle,
		title: "Rappels SMS & WhatsApp",
		text: "Recevez votre confirmation instantanée et une notification avant votre rendez-vous pour ne rien oublier."
	},
	{
		Icon: Users,
		title: "Espace Pro complet pour barbiers",
		text: "Un agenda synchronisé, gestion des encaissements caisse et fichier clients sur smartphone ou tablette."
	}
];
function Home() {
	const { data: barbers } = useSuspenseQuery(barbersQuery());
	const { data: stats } = useSuspenseQuery(publicStatsQuery());
	const { data: gallery } = useSuspenseQuery(publicGalleryQuery());
	const { data: reviews } = useSuspenseQuery(siteReviewsQuery());
	const navigate = useNavigate();
	const [city, setCity] = (0, import_react.useState)("all");
	const cities = [.../* @__PURE__ */ new Set([...CITIES, ...barbers.map((b) => b.city).filter(Boolean)])].sort();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden bg-hero py-16 md:py-24 border-b border-border",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "animate-fade-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-card/90 px-3.5 py-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 shadow-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-amber-500 animate-pulse" }), "La référence du grooming masculin"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-5 font-display text-4xl font-extrabold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl",
							children: [
								"Votre coupe parfaite, ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-brand-gradient",
									children: "réservée en quelques clics."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed",
							children: "Découvrez les meilleurs barbiers et salons de coiffure en Tunisie. Fini la file d'attente : choisissez votre artisan, votre prestation et votre heure en temps réel."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "mt-8 flex flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-card sm:flex-row max-w-xl",
							onSubmit: (e) => {
								e.preventDefault();
								navigate({
									to: "/barbiers",
									search: city === "all" ? {} : { ville: city }
								});
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-1 items-center gap-2 px-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-5 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: city,
									onValueChange: setCity,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "h-11 border-0 shadow-none focus:ring-0 text-foreground font-medium",
										"aria-label": "Ville",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choisir une ville" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "all",
										children: "Toutes les villes"
									}), cities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: c,
										children: c
									}, c))] })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								className: "h-11 bg-amber-500 hover:bg-amber-600 text-black font-extrabold px-6 rounded-xl shadow-soft",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 mr-2" }), " Trouver un salon"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap items-center gap-6 text-xs text-muted-foreground font-medium",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+480 RDV honorés ce mois" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-4 fill-amber-500 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Note moyenne ",
										stats.avg_rating,
										" / 5"
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Créneau garanti" })]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero3DShowcase, {
					salonName: barbers[0]?.salon_name,
					salonSubtitle: barbers[0] ? `${barbers[0].city} • Ouvert jusqu'à 21h00` : void 0,
					salonSlug: barbers[0]?.slug,
					rating: barbers[0]?.rating,
					reviewCount: barbers[0]?.review_count
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "salon-3d",
			className: "py-14 md:py-20 bg-zinc-950 text-white border-b border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5" }), " Visite Virtuelle 360°"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mt-3 font-display text-3xl md:text-4xl font-extrabold tracking-tight",
							children: ["Entrez dans le ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-amber-400",
								children: "Salon Virtuel 3D"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-sm md:text-base text-zinc-400",
							children: "Explorez notre salon en 3D temps réel : pivotez à 360°, cliquez sur les fauteuils, le bar à barbe ou l'espace lounge pour découvrir les prestations et réserver directement."
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientVirtualBarberLounge3D, {
					barberSlug: barbers[0]?.slug,
					salonName: barbers[0]?.salon_name
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-10 border-b border-border bg-muted/20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-wider text-muted-foreground text-center mb-5",
					children: "Prestations populaires les plus réservées"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center justify-center gap-2.5",
					children: SERVICE_CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/barbiers",
						search: cat.id === "all" ? {} : { categorie: cat.id },
						className: "rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-amber-500/60 hover:bg-amber-500/10 transition-all shadow-soft",
						children: cat.label
					}, cat.id))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "py-16 md:py-24 container-page",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					tag: "Nos partenaires d'exception",
					title: "Les meilleurs salons & barbiers près de chez vous",
					subtitle: "Sélectionnés pour leur savoir-faire, leur hygiène irréprochable et la qualité de leur accueil."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: barbers.slice(0, 6).map((barber) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarberCard, { barber }, barber.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold px-8 rounded-xl shadow-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/barbiers",
							children: ["Explorer tous les barbiers ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 ml-2" })]
						})
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-16 md:py-24 border-y border-border bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					tag: "Simple & Rapide",
					title: "Comment fonctionne BarberCraft ?",
					subtitle: "Prenez rendez-vous en 3 étapes intuitives sans créer de compte compliqué."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowSteps, {})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "py-16 md:py-24 container-page",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				tag: "Portfolio & Réalisations",
				title: "L'excellence de nos artisans barbiers",
				subtitle: "Dégradés américains, sculptures de barbe, coiffages texturés : découvrez les coupes réalisées dans nos salons."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoGallery, { photos: gallery })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-16 md:py-24 border-y border-border bg-muted/20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					tag: "Pourquoi BarberCraft ?",
					title: "L'expérience client réinventée",
					subtitle: "Nous remplaçons le chaos des salons sans rendez-vous par une organisation fluide et moderne."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: BENEFITS.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-card transition-all",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid size-12 place-items-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.Icon, { className: "size-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 font-display text-lg font-bold text-foreground",
								children: b.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground leading-relaxed",
								children: b.text
							})
						]
					}, i))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "avis",
			className: "py-16 md:py-24 container-page scroll-mt-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				tag: "Avis 100% vérifiés",
				title: "Ce que disent les clients satisfaits",
				subtitle: "Des retours d'expérience authentiques après chaque passage au salon."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewWidgets, { reviews })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-16 md:py-20 bg-sidebar text-sidebar-foreground border-y border-sidebar-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page flex flex-col md:flex-row items-center justify-between gap-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 mb-3",
							children: "Espace Professionnel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl font-extrabold text-white md:text-4xl",
							children: "Vous êtes barbier ou gérant de salon ?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm md:text-base text-sidebar-foreground/80 leading-relaxed",
							children: "Attirez de nouveaux clients, réduisez les absences grâce aux rappels automatiques et gérez votre planning et votre caisse sur une seule interface élégante."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold px-6 rounded-xl shadow-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/inscription",
							search: { type: "barber" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-4 mr-2" }), " Créer mon profil barbier"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "lg",
						className: "border-sidebar-border text-white hover:bg-sidebar-accent",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/comment-ca-marche",
							children: "En savoir plus"
						})
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "py-16 md:py-24 container-page",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				tag: "Questions fréquentes",
				title: "Tout ce que vous devez savoir",
				subtitle: "Une question sur la réservation ou le fonctionnement ? Consultez nos réponses ci-dessous."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Faq, {})]
		})
	] });
}
//#endregion
export { Home as component };
