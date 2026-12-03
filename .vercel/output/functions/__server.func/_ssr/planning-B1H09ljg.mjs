import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as Plus, H as Clock, K as ChevronRight, T as Phone, Y as Check, Z as CalendarDays, n as X, q as ChevronLeft } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as endOfMonth, c as addWeeks, d as addMonths, f as addDays, i as startOfMonth, l as startOfDay, r as format, s as isSameDay, t as fr, u as startOfWeek } from "../_libs/date-fns.mjs";
import { a as formatDT, i as fmtTime, s as telLink } from "./format-C5H2IjTt.mjs";
import { o as StatusBadge, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { t as Input } from "./input-Brxxq_R-.mjs";
import { t as Label } from "./label-zzZpNtlG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-nZeXTNjY.mjs";
import { t as Textarea } from "./textarea-Dpq_pf92.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B5PZCw88.mjs";
import { n as useMyBarber } from "./pro-CagjZRlZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/planning-B1H09ljg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PlanningPage() {
	const { data: barber } = useMyBarber();
	const qc = useQueryClient();
	const [view, setView] = (0, import_react.useState)("week");
	const [cursor, setCursor] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const [addOpen, setAddOpen] = (0, import_react.useState)(false);
	const [formClientName, setFormClientName] = (0, import_react.useState)("");
	const [formPhone, setFormPhone] = (0, import_react.useState)("");
	const [formServiceName, setFormServiceName] = (0, import_react.useState)("Coupe Dégradé Américain (Fade)");
	const [formPrice, setFormPrice] = (0, import_react.useState)("25");
	const [formDuration, setFormDuration] = (0, import_react.useState)("30");
	const [formDate, setFormDate] = (0, import_react.useState)(format(/* @__PURE__ */ new Date(), "yyyy-MM-dd"));
	const [formTime, setFormTime] = (0, import_react.useState)("14:00");
	const [formNotes, setFormNotes] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const range = (0, import_react.useMemo)(() => {
		if (view === "day") return {
			from: startOfDay(cursor),
			to: addDays(startOfDay(cursor), 1)
		};
		if (view === "week") {
			const s = startOfWeek(cursor, { weekStartsOn: 1 });
			return {
				from: s,
				to: addDays(s, 7)
			};
		}
		return {
			from: startOfMonth(cursor),
			to: addDays(endOfMonth(cursor), 1)
		};
	}, [view, cursor]);
	const { data: appointments = [], isLoading } = useQuery({
		queryKey: [
			"pro-appointments",
			barber?.id,
			range.from.toISOString(),
			range.to.toISOString()
		],
		enabled: !!barber,
		queryFn: async () => {
			const { data, error } = await supabase.from("appointments").select("id, starts_at, ends_at, client_name, client_phone, service_name, duration_minutes, price, status, notes").eq("barber_id", barber.id).gte("starts_at", range.from.toISOString()).lt("starts_at", range.to.toISOString()).order("starts_at");
			if (error) throw error;
			return data ?? [];
		}
	});
	function move(dir) {
		setCursor((c) => view === "day" ? addDays(c, dir) : view === "week" ? addWeeks(c, dir) : addMonths(c, dir));
	}
	const title = view === "day" ? format(cursor, "EEEE d MMMM yyyy", { locale: fr }) : view === "week" ? `Semaine du ${format(range.from, "d MMMM", { locale: fr })} au ${format(addDays(range.from, 6), "d MMMM yyyy", { locale: fr })}` : format(cursor, "MMMM yyyy", { locale: fr });
	async function updateStatus(id, status) {
		const { error } = await supabase.from("appointments").update({ status }).eq("id", id);
		if (error) {
			toast.error("Mise à jour impossible", { description: error.message });
			return;
		}
		toast.success(status === "completed" ? "Prestation terminée" : status === "cancelled" ? "Rendez-vous annulé" : "Rendez-vous confirmé");
		qc.invalidateQueries({ queryKey: ["pro-appointments"] });
	}
	async function handleCreateAppointment(e) {
		e.preventDefault();
		if (!formClientName.trim()) {
			toast.error("Veuillez saisir le nom du client.");
			return;
		}
		setSaving(true);
		const startIso = (/* @__PURE__ */ new Date(`${formDate}T${formTime}:00`)).toISOString();
		const duration = parseInt(formDuration) || 30;
		const endIso = new Date(new Date(startIso).getTime() + duration * 6e4).toISOString();
		const { error } = await supabase.from("appointments").insert({
			barber_id: barber.id,
			client_name: formClientName,
			client_phone: formPhone || null,
			service_name: formServiceName,
			duration_minutes: duration,
			price: parseFloat(formPrice) || 25,
			starts_at: startIso,
			ends_at: endIso,
			status: "confirmed",
			notes: formNotes || null
		});
		setSaving(false);
		if (error) {
			toast.error("Impossible d'ajouter le rendez-vous", { description: error.message });
			return;
		}
		toast.success("Rendez-vous planifié avec succès !");
		setAddOpen(false);
		setFormClientName("");
		setFormPhone("");
		setFormNotes("");
		qc.invalidateQueries({ queryKey: ["pro-appointments"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Planning & Agenda",
			subtitle: "Organisez vos séances au salon, gérez les créneaux et accueillez vos clients.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex rounded-xl border border-border bg-card p-1 shadow-soft",
					children: [
						"day",
						"week",
						"month"
					].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setView(v),
						className: `rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${view === v ? "bg-amber-500 text-black shadow-soft" : "text-muted-foreground hover:text-foreground"}`,
						children: v === "day" ? "Jour" : v === "week" ? "Semaine" : "Mois"
					}, v))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => setAddOpen(true),
					className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-1.5" }), " Nouveau RDV"]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						onClick: () => move(-1),
						"aria-label": "Précédent",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => setCursor(/* @__PURE__ */ new Date()),
						className: "font-semibold text-xs",
						children: "Aujourd'hui"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						onClick: () => move(1),
						"aria-label": "Suivant",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "ml-3 font-display text-base md:text-lg font-bold text-foreground capitalize",
						children: title
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-xs font-semibold text-muted-foreground",
				children: [appointments.length, " rendez-vous programmés"]
			})]
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-20 text-center text-muted-foreground",
			children: "Chargement de votre planning..."
		}) : appointments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-dashed border-border bg-card p-12 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "mx-auto size-10 text-amber-500/60" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-3 font-display text-base font-bold text-foreground",
					children: "Aucun rendez-vous sur cette période"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Cliquez sur \"+ Nouveau RDV\" pour planifier un client au salon."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					onClick: () => setAddOpen(true),
					className: "mt-4 bg-amber-500 text-black font-bold",
					children: "Ajouter un rendez-vous"
				})
			]
		}) : view === "day" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3",
			children: appointments.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card transition-all",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-amber-500/15 p-3 text-center shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-base font-extrabold text-amber-600 dark:text-amber-400 block",
							children: fmtTime(a.starts_at)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[10px] text-muted-foreground block font-medium",
							children: [a.duration_minutes, " min"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold text-foreground",
								children: a.client_name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: a.status })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground mt-0.5 font-medium",
							children: [
								a.service_name,
								" • ",
								formatDT(a.price)
							]
						}),
						a.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-amber-600 dark:text-amber-400 mt-1 italic",
							children: [
								"\"",
								a.notes,
								"\""
							]
						})
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 self-end sm:self-center",
					children: [a.client_phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: telLink(a.client_phone),
						className: "grid size-9 place-items-center rounded-xl border border-border text-muted-foreground hover:text-amber-500 hover:bg-muted",
						title: "Appeler",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" })
					}), a.status === "confirmed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						onClick: () => updateStatus(a.id, "completed"),
						className: "bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 mr-1" }), " Terminé"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						onClick: () => updateStatus(a.id, "cancelled"),
						className: "text-xs text-red-500 hover:bg-red-500/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5 mr-1" }), " Annuler"]
					})] })]
				})]
			}, a.id))
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
			children: Array.from({ length: 7 }).map((_, i) => {
				const day = addDays(range.from, i);
				const dayAppts = appointments.filter((a) => isSameDay(new Date(a.starts_at), day));
				const isToday = isSameDay(day, /* @__PURE__ */ new Date());
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex flex-col rounded-2xl border p-4 shadow-soft transition-all ${isToday ? "border-amber-500/60 bg-amber-500/5 shadow-card" : "border-border bg-card"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border pb-3 mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-sm font-bold capitalize text-foreground",
							children: format(day, "EEEE", { locale: fr })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground ml-1.5 font-medium",
							children: format(day, "d MMM")
						})] }), isToday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-black",
							children: "Aujourd'hui"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 space-y-2.5",
						children: dayAppts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-6 text-center text-xs text-muted-foreground/75 italic",
							children: "Aucun rendez-vous"
						}) : dayAppts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-3 shadow-soft space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-extrabold text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3" }),
											" ",
											fmtTime(a.starts_at)
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: a.status })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-foreground",
									children: a.client_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-muted-foreground truncate",
									children: [
										a.service_name,
										" • ",
										formatDT(a.price)
									]
								}),
								a.status === "confirmed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-1 flex gap-1 justify-end",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => updateStatus(a.id, "completed"),
											className: "text-[10px] font-bold text-emerald-600 hover:underline",
											children: "✓ Terminer"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground text-[10px]",
											children: "•"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => updateStatus(a.id, "cancelled"),
											className: "text-[10px] text-red-500 hover:underline",
											children: "Annuler"
										})
									]
								})
							]
						}, a.id))
					})]
				}, i);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: addOpen,
			onOpenChange: setAddOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "sm:max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-lg font-bold",
					children: "Ajouter un rendez-vous"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs",
					children: "Planifiez une prestation au salon pour un client ou un passage impromptu."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleCreateAppointment,
					className: "space-y-3.5 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "clientName",
							className: "text-xs",
							children: "Nom du client *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "clientName",
							placeholder: "Ex: Bilel Gharbi",
							value: formClientName,
							onChange: (e) => setFormClientName(e.target.value),
							required: true,
							className: "mt-1"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "phone",
							className: "text-xs",
							children: "Téléphone (optionnel)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "phone",
							placeholder: "+216 ...",
							value: formPhone,
							onChange: (e) => setFormPhone(e.target.value),
							className: "mt-1"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "service",
							className: "text-xs",
							children: "Prestation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: formServiceName,
							onValueChange: setFormServiceName,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "service",
								className: "mt-1 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Coupe Dégradé Américain (Fade)",
									children: "Coupe Dégradé Américain (Fade)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Taille de Barbe & Serviette Chaude",
									children: "Taille de Barbe & Serviette Chaude"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Formule VIP Coupe + Barbe",
									children: "Formule VIP Coupe + Barbe"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Soin du Visage & Black Mask",
									children: "Soin du Visage & Black Mask"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Pack Marié Prestige",
									children: "Pack Marié Prestige"
								})
							] })]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "date",
								className: "text-xs",
								children: "Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "date",
								type: "date",
								value: formDate,
								onChange: (e) => setFormDate(e.target.value),
								className: "mt-1 text-xs"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "time",
								className: "text-xs",
								children: "Heure"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "time",
								type: "time",
								value: formTime,
								onChange: (e) => setFormTime(e.target.value),
								className: "mt-1 text-xs"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "price",
								className: "text-xs",
								children: "Tarif (DT)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "price",
								type: "number",
								value: formPrice,
								onChange: (e) => setFormPrice(e.target.value),
								className: "mt-1 text-xs"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "duration",
								className: "text-xs",
								children: "Durée (min)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "duration",
								type: "number",
								value: formDuration,
								onChange: (e) => setFormDuration(e.target.value),
								className: "mt-1 text-xs"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "notes",
							className: "text-xs",
							children: "Notes ou préférences"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "notes",
							rows: 2,
							placeholder: "Ex: Sabot 2 dessus, rasoir nu...",
							value: formNotes,
							onChange: (e) => setFormNotes(e.target.value),
							className: "mt-1 text-xs"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
							className: "pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								onClick: () => setAddOpen(false),
								children: "Annuler"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: saving,
								className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold",
								children: saving ? "Enregistrement..." : "Confirmer le RDV"
							})]
						})
					]
				})]
			})
		})
	] });
}
//#endregion
export { PlanningPage as component };
