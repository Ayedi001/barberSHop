import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as Plus, H as Clock, c as Trash2, y as Save } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as formatDT, n as fmtDuration } from "./format-C5H2IjTt.mjs";
import { i as Panel, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { t as Input } from "./input-Brxxq_R-.mjs";
import { t as Label } from "./label-zzZpNtlG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-nZeXTNjY.mjs";
import { t as Textarea } from "./textarea-Dpq_pf92.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B5PZCw88.mjs";
import { t as CITIES } from "./site-DvTfzs1g.mjs";
import { n as useMyBarber } from "./pro-CagjZRlZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profil-BbBd71fR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProfilePage() {
	const { data: barber } = useMyBarber();
	const qc = useQueryClient();
	const [salonName, setSalonName] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("Tunis");
	const [address, setAddress] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [whatsapp, setWhatsapp] = (0, import_react.useState)("");
	const [instagram, setInstagram] = (0, import_react.useState)("");
	const [bio, setBio] = (0, import_react.useState)("");
	const [savingProfile, setSavingProfile] = (0, import_react.useState)(false);
	const [addServiceOpen, setAddServiceOpen] = (0, import_react.useState)(false);
	const [sName, setSName] = (0, import_react.useState)("");
	const [sCat, setSCat] = (0, import_react.useState)("coupe");
	const [sPrice, setSPrice] = (0, import_react.useState)("25");
	const [sDuration, setSDuration] = (0, import_react.useState)("30");
	const [sDesc, setSDesc] = (0, import_react.useState)("");
	const [savingService, setSavingService] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (barber) {
			setSalonName(barber.salon_name || "");
			setCity(barber.city || "Tunis");
			setAddress(barber.address || "");
			setPhone(barber.phone || "");
			setWhatsapp(barber.whatsapp || "");
			setInstagram(barber.instagram || "");
			setBio(barber.bio || barber.short_bio || "");
		}
	}, [barber]);
	const { data: services = [] } = useQuery({
		queryKey: ["pro-salon-services", barber?.id],
		enabled: !!barber,
		queryFn: async () => {
			const { data, error } = await supabase.from("barber_services").select("*").eq("barber_id", barber.id).order("position");
			if (error) return [];
			return data ?? [];
		}
	});
	async function handleSaveProfile(e) {
		e.preventDefault();
		if (!barber) return;
		setSavingProfile(true);
		const { error } = await supabase.from("barbers").update({
			salon_name: salonName,
			city,
			address: address || null,
			phone: phone || null,
			whatsapp: whatsapp || null,
			instagram: instagram || null,
			bio: bio || null,
			short_bio: bio ? bio.slice(0, 160) : null
		}).eq("id", barber.id);
		setSavingProfile(false);
		if (error) {
			toast.error("Erreur lors de la sauvegarde", { description: error.message });
			return;
		}
		toast.success("Informations du salon mises à jour !");
		qc.invalidateQueries({ queryKey: ["my-barber"] });
	}
	async function handleAddService(e) {
		e.preventDefault();
		if (!sName.trim() || !barber) return;
		setSavingService(true);
		const { error } = await supabase.from("barber_services").insert({
			barber_id: barber.id,
			name: sName,
			category: sCat,
			price: parseFloat(sPrice) || 20,
			duration_minutes: parseInt(sDuration) || 30,
			description: sDesc || null,
			position: services.length + 1,
			is_active: true
		});
		setSavingService(false);
		if (error) {
			toast.error("Impossible d'ajouter la prestation", { description: error.message });
			return;
		}
		toast.success("Nouvelle prestation ajoutée au menu !");
		setAddServiceOpen(false);
		setSName("");
		setSDesc("");
		qc.invalidateQueries({ queryKey: ["pro-salon-services"] });
	}
	async function handleDeleteService(id) {
		const { error } = await supabase.from("barber_services").delete().eq("id", id);
		if (error) {
			toast.error("Suppression impossible", { description: error.message });
			return;
		}
		toast.success("Prestation supprimée");
		qc.invalidateQueries({ queryKey: ["pro-salon-services"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Salon & Carte des Prestations",
				subtitle: "Personnalisez la présentation de votre salon et configurez vos tarifs de coiffure."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Informations Générales du Salon",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveProfile,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "sname",
								className: "text-xs",
								children: "Nom du Salon / Barbershop *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "sname",
								value: salonName,
								onChange: (e) => setSalonName(e.target.value),
								required: true,
								className: "mt-1"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "scity",
								className: "text-xs",
								children: "Ville *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: city,
								onValueChange: setCity,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "scity",
									className: "mt-1 text-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: c,
									children: c
								}, c)) })]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "saddr",
							className: "text-xs",
							children: "Adresse complète"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "saddr",
							placeholder: "Ex: 24 Avenue Habib Bourguiba, La Marsa",
							value: address,
							onChange: (e) => setAddress(e.target.value),
							className: "mt-1"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "sphone",
									className: "text-xs",
									children: "Téléphone salon"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "sphone",
									placeholder: "+216 ...",
									value: phone,
									onChange: (e) => setPhone(e.target.value),
									className: "mt-1"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "swhatsapp",
									className: "text-xs",
									children: "WhatsApp professionnel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "swhatsapp",
									placeholder: "+216 ...",
									value: whatsapp,
									onChange: (e) => setWhatsapp(e.target.value),
									className: "mt-1"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "sinsta",
									className: "text-xs",
									children: "Compte Instagram"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "sinsta",
									placeholder: "@mon_salon",
									value: instagram,
									onChange: (e) => setInstagram(e.target.value),
									className: "mt-1"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "sbio",
							className: "text-xs",
							children: "Présentation & Savoir-faire du salon"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "sbio",
							rows: 3,
							placeholder: "Décrivez votre expérience, vos spécialités de coupes et l'ambiance de votre salon...",
							value: bio,
							onChange: (e) => setBio(e.target.value),
							className: "mt-1 text-xs"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end pt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								disabled: savingProfile,
								className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-4 mr-2" }), savingProfile ? "Enregistrement..." : "Enregistrer les modifications"]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Carte des Prestations & Tarifs",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					onClick: () => setAddServiceOpen(true),
					className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5 mr-1" }), " Ajouter une prestation"]
				}),
				children: services.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-8 text-center text-xs text-muted-foreground",
					children: "Aucune prestation enregistrée. Cliquez sur \"Ajouter une prestation\" ou chargez les données démo."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-4 rounded-xl border border-border p-3.5 bg-muted/20 hover:bg-muted/40 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-sm text-foreground",
									children: s.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground uppercase",
									children: s.category
								})]
							}),
							s.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-0.5",
								children: s.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-amber-600 dark:text-amber-400 font-semibold mt-1 flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3" }),
									" ",
									fmtDuration(s.duration_minutes)
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display font-extrabold text-base text-foreground",
								children: formatDT(s.price)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleDeleteService(s.id),
								className: "text-muted-foreground hover:text-red-500 p-1",
								title: "Supprimer la prestation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})]
						})]
					}, s.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: addServiceOpen,
				onOpenChange: setAddServiceOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "sm:max-w-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-display text-lg font-bold",
						children: "Nouvelle Prestation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-xs",
						children: "Ajoutez un service avec son prix et sa durée estimée pour la réservation en ligne."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleAddService,
						className: "space-y-3.5 py-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "ns-name",
								className: "text-xs",
								children: "Nom de la prestation *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "ns-name",
								placeholder: "Ex: Taper Fade + Traçage Barbe",
								value: sName,
								onChange: (e) => setSName(e.target.value),
								required: true,
								className: "mt-1"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "ns-cat",
									className: "text-xs",
									children: "Catégorie"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: sCat,
									onValueChange: setSCat,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										id: "ns-cat",
										className: "mt-1 text-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "coupe",
											children: "Coupe"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "barbe",
											children: "Barbe"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "combo",
											children: "Combo Coupe + Barbe"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "soin",
											children: "Soin Visage"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "coloration",
											children: "Coloration"
										})
									] })]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "ns-price",
									className: "text-xs",
									children: "Prix (DT) *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "ns-price",
									type: "number",
									placeholder: "25",
									value: sPrice,
									onChange: (e) => setSPrice(e.target.value),
									required: true,
									className: "mt-1 text-xs"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "ns-duration",
								className: "text-xs",
								children: "Durée estimée (minutes) *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "ns-duration",
								type: "number",
								placeholder: "30",
								value: sDuration,
								onChange: (e) => setSDuration(e.target.value),
								required: true,
								className: "mt-1 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "ns-desc",
								className: "text-xs",
								children: "Description de la prestation"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "ns-desc",
								rows: 2,
								placeholder: "Ex: Shampoing, dégradé à blanc, huile de finition...",
								value: sDesc,
								onChange: (e) => setSDesc(e.target.value),
								className: "mt-1 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
								className: "pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									onClick: () => setAddServiceOpen(false),
									children: "Annuler"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: savingService,
									className: "bg-amber-500 text-black font-extrabold",
									children: savingService ? "Ajout..." : "Ajouter la prestation"
								})]
							})
						]
					})]
				})
			})
		]
	});
}
//#endregion
export { ProfilePage as component };
