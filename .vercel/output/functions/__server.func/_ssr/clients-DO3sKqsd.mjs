import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as Plus, O as MessageCircle, T as Phone, _ as Search, i as Users } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { c as waLink, s as telLink } from "./format-C5H2IjTt.mjs";
import { n as EmptyState, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { t as Input } from "./input-Brxxq_R-.mjs";
import { t as Label } from "./label-zzZpNtlG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-nZeXTNjY.mjs";
import { t as Textarea } from "./textarea-Dpq_pf92.mjs";
import { n as useMyBarber } from "./pro-CagjZRlZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clients-DO3sKqsd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ClientsPage() {
	const { data: barber } = useMyBarber();
	const qc = useQueryClient();
	const [search, setSearch] = (0, import_react.useState)("");
	const [addOpen, setAddOpen] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("Tunis");
	const [style, setStyle] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const { data: clients = [], isLoading } = useQuery({
		queryKey: ["pro-clients", barber?.id],
		enabled: !!barber,
		queryFn: async () => {
			const { data, error } = await supabase.from("clients").select("*").eq("barber_id", barber.id).order("total_visits", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const filtered = clients.filter((c) => {
		if (!search.trim()) return true;
		const q = search.toLowerCase();
		return c.full_name.toLowerCase().includes(q) || c.phone && c.phone.includes(q) || c.preferred_style && c.preferred_style.toLowerCase().includes(q);
	});
	async function handleAddClient(e) {
		e.preventDefault();
		if (!name.trim()) return;
		setSaving(true);
		const { error } = await supabase.from("clients").insert({
			barber_id: barber.id,
			full_name: name,
			phone: phone || null,
			city: city || null,
			preferred_style: style || null,
			notes: notes || null,
			total_visits: 1,
			status: "active"
		});
		setSaving(false);
		if (error) {
			toast.error("Impossible d'ajouter le client", { description: error.message });
			return;
		}
		toast.success("Client ajouté au répertoire !");
		setAddOpen(false);
		setName("");
		setPhone("");
		setStyle("");
		setNotes("");
		qc.invalidateQueries({ queryKey: ["pro-clients"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Fichier Clients & Habitués",
			subtitle: "Historique des visites, coupes préférées et notes personnalisées pour chacun de vos clients.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setAddOpen(true),
				className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-1.5" }), " Nouveau client"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 relative max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				placeholder: "Rechercher par nom, téléphone, style...",
				value: search,
				onChange: (e) => setSearch(e.target.value),
				className: "pl-9 h-11 rounded-xl"
			})]
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-20 text-center text-muted-foreground",
			children: "Chargement des clients..."
		}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: Users,
			title: "Aucun client trouvé",
			text: "Ajoutez votre premier client pour enregistrer ses préférences capillaires."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: filtered.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card transition-all",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 place-items-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 font-display font-extrabold text-sm",
							children: c.full_name[0]?.toUpperCase()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-foreground",
							children: c.full_name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: c.city || "Client Salon"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-foreground",
						children: [
							c.total_visits,
							" visite",
							c.total_visits > 1 ? "s" : ""
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-2 text-xs",
					children: [c.preferred_style && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg bg-amber-500/10 p-2 text-amber-700 dark:text-amber-300 font-medium",
						children: ["✂️ ", c.preferred_style]
					}), c.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground italic text-[11px]",
						children: ["Note : ", c.notes]
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 pt-3 border-t border-border flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground font-medium",
						children: c.phone || "Pas de numéro"
					}), c.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: waLink(c.phone),
							target: "_blank",
							rel: "noreferrer",
							className: "grid size-8 place-items-center rounded-lg border border-border text-emerald-500 hover:bg-emerald-500/10",
							title: "WhatsApp",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: telLink(c.phone),
							className: "grid size-8 place-items-center rounded-lg border border-border text-muted-foreground hover:text-amber-500 hover:bg-muted",
							title: "Appeler",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5" })
						})]
					})]
				})]
			}, c.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: addOpen,
			onOpenChange: setAddOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "sm:max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-lg font-bold",
					children: "Nouveau Client"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs",
					children: "Enregistrez les informations et les préférences de coupe du client."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleAddClient,
					className: "space-y-3.5 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "cname",
							className: "text-xs",
							children: "Nom complet *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "cname",
							placeholder: "Ex: Tarak Bouazizi",
							value: name,
							onChange: (e) => setName(e.target.value),
							required: true,
							className: "mt-1"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "cphone",
							className: "text-xs",
							children: "Téléphone"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "cphone",
							placeholder: "+216 ...",
							value: phone,
							onChange: (e) => setPhone(e.target.value),
							className: "mt-1"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "cstyle",
							className: "text-xs",
							children: "Style de coupe / barbe préféré"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "cstyle",
							placeholder: "Ex: Taper fade + barbe sculptée",
							value: style,
							onChange: (e) => setStyle(e.target.value),
							className: "mt-1"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "cnotes",
							className: "text-xs",
							children: "Notes techniques (sabot, produit, spécificités)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "cnotes",
							rows: 2,
							placeholder: "Ex: Sabot 1.5 sur les tempes, peau sensible à la serviette trop chaude...",
							value: notes,
							onChange: (e) => setNotes(e.target.value),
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
								className: "bg-amber-500 text-black font-extrabold",
								children: saving ? "Enregistrement..." : "Ajouter le client"
							})]
						})
					]
				})]
			})
		})
	] });
}
//#endregion
export { ClientsPage as component };
