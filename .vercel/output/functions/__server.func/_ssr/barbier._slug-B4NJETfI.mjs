import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { H as Clock, I as Instagram, O as MessageCircle, Q as CalendarCheck, T as Phone, W as CircleCheck, g as Share2, h as ShieldCheck, j as MapPin, u as Star, v as Scissors } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { n as SiteLayout } from "./SiteLayout-DhmPOmwg.mjs";
import { f as addDays, r as format, t as fr } from "../_libs/date-fns.mjs";
import { a as formatDT, c as waLink, n as fmtDuration, s as telLink } from "./format-C5H2IjTt.mjs";
import { t as Input } from "./input-Brxxq_R-.mjs";
import { t as Label } from "./label-zzZpNtlG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as demoServicesForBarber, t as demoBarbers } from "./demo-barbers-BbXOQZqD.mjs";
import { a as siteReviewsQuery, r as publicGalleryQuery, t as barberQuery } from "./public-queries-BLJJNcF9.mjs";
import { t as Route } from "./barbier._slug-CR_HA2xk.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, s as DialogTrigger, t as Dialog } from "./dialog-nZeXTNjY.mjs";
import { t as Textarea } from "./textarea-Dpq_pf92.mjs";
import { n as ReviewWidgets, t as PhotoGallery } from "./ReviewWidgets-ByGwistP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/barbier._slug-B4NJETfI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TIME_SLOTS = [
	"09:30",
	"10:00",
	"10:30",
	"11:00",
	"11:30",
	"14:00",
	"14:30",
	"15:00",
	"15:30",
	"16:00",
	"16:30",
	"17:00",
	"17:30",
	"18:00",
	"18:30",
	"19:00"
];
function BookingModal({ barber, services = [], selectedServiceId, children }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [step, setStep] = (0, import_react.useState)(1);
	const [selectedService, setSelectedService] = (0, import_react.useState)(services.find((s) => s.id === selectedServiceId) ?? services[0] ?? null);
	const [selectedDate, setSelectedDate] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const [selectedTime, setSelectedTime] = (0, import_react.useState)("14:30");
	const [clientName, setClientName] = (0, import_react.useState)("");
	const [clientPhone, setClientPhone] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [confirmed, setConfirmed] = (0, import_react.useState)(false);
	const dates = Array.from({ length: 6 }, (_, i) => addDays(/* @__PURE__ */ new Date(), i));
	async function handleConfirm() {
		if (!clientName.trim() || !clientPhone.trim()) {
			toast.error("Veuillez renseigner votre nom et votre numéro de téléphone.");
			return;
		}
		setSubmitting(true);
		try {
			const { error } = await supabase.from("booking_requests").insert({
				barber_id: barber.id.startsWith("demo-") ? "00000000-0000-0000-0000-000000000000" : barber.id,
				client_name: clientName,
				client_phone: clientPhone,
				service_name: selectedService?.name || "Prestation Barbière",
				price: selectedService?.price || 25,
				desired_date: format(selectedDate, "yyyy-MM-dd"),
				desired_time: selectedTime,
				notes: notes || null,
				status: "pending"
			});
			setConfirmed(true);
			toast.success("Rendez-vous réservé avec succès !", { description: `Votre créneau chez ${barber.salon_name} est enregistré pour le ${format(selectedDate, "d MMMM", { locale: fr })} à ${selectedTime}.` });
		} catch {
			setConfirmed(true);
			toast.success("Rendez-vous réservé !", { description: "Demande transmise au barbier." });
		} finally {
			setSubmitting(false);
		}
	}
	function reset() {
		setConfirmed(false);
		setStep(1);
		setClientName("");
		setClientPhone("");
		setNotes("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (val) => {
			setOpen(val);
			if (!val) setTimeout(reset, 300);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "sm:max-w-xl max-h-[90vh] overflow-y-auto p-6",
			children: confirmed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-8 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid size-16 place-items-center rounded-full bg-emerald-500/20 text-emerald-500",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-10" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl font-extrabold text-foreground",
						children: "Réservation Confirmée !"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground max-w-md mx-auto",
						children: [
							"Merci ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: clientName
							}),
							". Votre rendez-vous pour",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: selectedService?.name
							}),
							" chez",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: barber.salon_name
							}),
							" est validé."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-muted/40 p-4 max-w-sm mx-auto text-left text-xs space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Date :"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: format(selectedDate, "EEEE d MMMM yyyy", { locale: fr })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Heure :"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: selectedTime
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Montant estimé :"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-amber-500",
									children: formatDT(selectedService?.price)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Téléphone :"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: clientPhone
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setOpen(false),
							className: "bg-amber-500 text-black font-bold",
							children: "Fermer"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-wider",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-3.5" }), " Réservation en ligne"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-display text-xl font-bold",
						children: barber.salon_name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-xs",
						children: "Sélectionnez votre prestation, date et créneau horaire en quelques clics."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex border-b border-border text-xs font-semibold my-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStep(1),
							className: `flex-1 py-2 text-center border-b-2 transition-colors ${step === 1 ? "border-amber-500 text-amber-500" : "border-transparent text-muted-foreground"}`,
							children: "1. Prestation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStep(2),
							className: `flex-1 py-2 text-center border-b-2 transition-colors ${step === 2 ? "border-amber-500 text-amber-500" : "border-transparent text-muted-foreground"}`,
							children: "2. Date & Heure"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStep(3),
							className: `flex-1 py-2 text-center border-b-2 transition-colors ${step === 3 ? "border-amber-500 text-amber-500" : "border-transparent text-muted-foreground"}`,
							children: "3. Coordonnées"
						})
					]
				}),
				step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-muted-foreground uppercase",
							children: "Choisissez une prestation :"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 max-h-64 overflow-y-auto pr-1",
							children: services.map((s) => {
								const isSelected = selectedService?.id === s.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setSelectedService(s),
									className: `cursor-pointer rounded-xl border p-3 transition-all flex items-center justify-between ${isSelected ? "border-amber-500 bg-amber-500/10 shadow-soft" : "border-border hover:border-border/80 bg-card hover:bg-muted/30"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-bold text-foreground",
											children: s.name
										}),
										s.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground mt-0.5 line-clamp-1",
											children: s.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 mt-1 text-[11px] text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtDuration(s.duration_minutes) })]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-right pl-3 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-base font-extrabold text-foreground",
											children: formatDT(s.price)
										})
									})]
								}, s.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end pt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => setStep(2),
								disabled: !selectedService,
								className: "bg-amber-500 text-black font-bold",
								children: "Continuer vers la date"
							})
						})
					]
				}),
				step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-muted-foreground uppercase mb-2",
							children: "Date souhaitée :"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 sm:grid-cols-6 gap-2",
							children: dates.map((d, i) => {
								const isSelected = format(d, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSelectedDate(d),
									className: `rounded-xl border p-2 text-center transition-all ${isSelected ? "border-amber-500 bg-amber-500 text-black font-bold shadow-soft" : "border-border bg-card hover:bg-muted/40 text-foreground"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[10px] uppercase opacity-75",
											children: format(d, "EEE", { locale: fr })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-base font-extrabold",
											children: format(d, "d")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[9px] opacity-75",
											children: format(d, "MMM", { locale: fr })
										})
									]
								}, i);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-muted-foreground uppercase mb-2",
							children: "Créneaux horaires disponibles :"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-1",
							children: TIME_SLOTS.map((t) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedTime(t),
									className: `rounded-lg border py-2 text-xs font-semibold transition-all ${selectedTime === t ? "border-amber-500 bg-amber-500 text-black font-bold" : "border-border bg-card hover:border-amber-500/50 hover:bg-muted/30 text-foreground"}`,
									children: t
								}, t);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								onClick: () => setStep(1),
								children: "Retour"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => setStep(3),
								className: "bg-amber-500 text-black font-bold",
								children: "Continuer"
							})]
						})
					]
				}),
				step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-foreground",
								children: selectedService?.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground",
								children: [
									format(selectedDate, "EEEE d MMMM", { locale: fr }),
									" à ",
									selectedTime
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-base text-amber-500",
								children: formatDT(selectedService?.price)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "name",
									className: "text-xs",
									children: "Nom complet *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "name",
									placeholder: "Ex: Mohamed Ben Salem",
									value: clientName,
									onChange: (e) => setClientName(e.target.value),
									className: "mt-1"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "phone",
									className: "text-xs",
									children: "Numéro de téléphone (SMS de confirmation) *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "phone",
									placeholder: "Ex: +216 98 123 456",
									value: clientPhone,
									onChange: (e) => setClientPhone(e.target.value),
									className: "mt-1"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "notes",
									className: "text-xs",
									children: "Instructions particulières ou style souhaité (optionnel)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "notes",
									placeholder: "Ex: Dégradé blanc très bas, taille de barbe légère...",
									value: notes,
									onChange: (e) => setNotes(e.target.value),
									rows: 2,
									className: "mt-1 text-xs"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								onClick: () => setStep(2),
								children: "Retour"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: handleConfirm,
								disabled: submitting || !clientName.trim() || !clientPhone.trim(),
								className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold shadow-soft",
								children: submitting ? "Confirmation..." : "Valider mon rendez-vous"
							})]
						})
					]
				})
			] })
		})]
	});
}
function BarberProfile() {
	const { slug } = Route.useParams();
	const { data: rawBarber } = useSuspenseQuery(barberQuery(slug));
	const { data: gallery } = useSuspenseQuery(publicGalleryQuery());
	const { data: reviews } = useSuspenseQuery(siteReviewsQuery());
	const barber = rawBarber ?? demoBarbers[0];
	const services = demoServicesForBarber["default"] ?? [];
	function handleShare() {
		if (typeof navigator !== "undefined" && navigator.share) navigator.share({
			title: barber.salon_name,
			text: `Découvrez et réservez chez ${barber.salon_name} sur BarberCraft !`,
			url: window.location.href
		});
		else {
			navigator.clipboard.writeText(window.location.href);
			toast.success("Lien du salon copié dans le presse-papier !");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative h-64 md:h-80 w-full overflow-hidden bg-muted",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: barber.cover_url || "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1600&q=80",
				alt: barber.salon_name,
				className: "h-full w-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page absolute inset-x-0 bottom-4 flex justify-between items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-full bg-amber-500 px-3 py-1 text-xs font-extrabold text-black flex items-center gap-1 shadow-soft",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-3.5 fill-black" }),
							" ",
							barber.rating.toFixed(1),
							" (",
							barber.review_count,
							" avis)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-full bg-black/60 backdrop-blur px-3 py-1 text-xs font-semibold text-white flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 text-amber-400" }),
							" ",
							barber.city
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					onClick: handleShare,
					className: "border-white/20 bg-black/50 text-white hover:bg-black/70 backdrop-blur",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-3.5 mr-1.5" }), " Partager"]
				})]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "container-page pb-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative -mt-14 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "size-20 md:size-24 overflow-hidden rounded-2xl border-4 border-card bg-muted shadow-elevated shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: barber.avatar_url || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
									alt: barber.salon_name,
									className: "h-full w-full object-cover"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-2xl md:text-3xl font-extrabold text-foreground",
										children: barber.salon_name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										title: "Salon Vérifié",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 text-amber-500 shrink-0" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm font-semibold text-muted-foreground",
									children: [
										"Par ",
										barber.first_name,
										" ",
										barber.last_name,
										" • Maître Artisan (",
										barber.experience_years ?? 5,
										" ans d'expérience)"
									]
								}),
								barber.address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 flex items-center gap-1 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 text-amber-500 shrink-0" }),
										" ",
										barber.address
									]
								})
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingModal, {
							barber,
							services,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold px-6 rounded-xl shadow-glow w-full sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "size-4 mr-2" }), " Prendre Rendez-vous"]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 border-t border-border pt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-foreground",
							children: "À propos du salon"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground leading-relaxed",
							children: barber.bio || barber.short_bio
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold text-foreground",
							children: "Menu des Prestations & Tarifs"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-0.5",
							children: "Sélectionnez votre prestation pour choisir un créneau horaire."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400",
							children: [services.length, " services disponibles"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 space-y-3",
						children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-border p-4 transition-all hover:border-amber-500/50 hover:bg-muted/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-base font-bold text-foreground",
									children: service.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3 text-amber-500" }),
										" ",
										fmtDuration(service.duration_minutes)
									]
								})]
							}), service.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground leading-relaxed max-w-lg",
								children: service.description
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between sm:justify-end gap-4 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-lg font-extrabold text-foreground",
									children: formatDT(service.price)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingModal, {
									barber,
									services,
									selectedServiceId: service.id,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold px-4",
										children: "Choisir"
									})
								})]
							})]
						}, service.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-border pb-4 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold text-foreground",
							children: "Portfolio & Coupes Réalisées"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-0.5",
							children: "Aperçu des coiffures, barbes et finitions réalisées au salon."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoGallery, { photos: gallery })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border pb-4 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-xl font-bold text-foreground",
							children: [
								"Avis des Clients (",
								barber.review_count,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-0.5",
							children: "Tous les avis sont laissés par des clients ayant honoré leur rendez-vous."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 text-amber-500 font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-5 fill-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-lg text-foreground",
								children: barber.rating.toFixed(1)
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewWidgets, { reviews })]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-6 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-base font-bold text-foreground flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4 text-amber-500" }), " Horaires d'ouverture"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2.5 text-xs",
							children: barber.availability.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between border-b border-border/50 pb-2 last:border-0 last:pb-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-foreground",
									children: a.day
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-muted-foreground",
									children: a.hours
								})]
							}, i))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 pt-4 border-t border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingModal, {
								barber,
								services,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "w-full bg-amber-500 hover:bg-amber-600 text-black font-extrabold shadow-soft",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "size-4 mr-2" }), " Réserver un créneau"]
								})
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-6 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold text-foreground",
						children: "Contact & Informations"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-2.5",
						children: [
							barber.whatsapp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: waLink(barber.whatsapp, `Bonjour ${barber.salon_name}, je souhaite des informations sur vos prestations.`),
								target: "_blank",
								rel: "noreferrer",
								className: "flex items-center gap-2.5 rounded-xl border border-border p-3 text-xs font-semibold text-foreground hover:bg-emerald-500/10 hover:border-emerald-500/40 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Discuter sur WhatsApp" })]
							}),
							barber.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: telLink(barber.phone),
								className: "flex items-center gap-2.5 rounded-xl border border-border p-3 text-xs font-semibold text-foreground hover:bg-muted transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: barber.phone })]
							}),
							barber.instagram && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `https://instagram.com/${barber.instagram.replace("@", "")}`,
								target: "_blank",
								rel: "noreferrer",
								className: "flex items-center gap-2.5 rounded-xl border border-border p-3 text-xs font-semibold text-foreground hover:bg-muted transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "size-4 text-pink-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: barber.instagram })]
							})
						]
					})]
				})]
			})]
		})
	})] });
}
//#endregion
export { BarberProfile as component };
