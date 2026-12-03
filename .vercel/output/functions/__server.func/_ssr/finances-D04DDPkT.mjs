import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { B as DollarSign, C as Plus, V as CreditCard, r as Wallet, s as TrendingUp } from "../_libs/lucide-react.mjs";
import { t as Button } from "./Logo-CzvrhoI5.mjs";
import { t as supabase } from "./client-Dg85OY6d.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as formatDT, t as fmtDate } from "./format-C5H2IjTt.mjs";
import { a as StatCard, i as Panel, n as EmptyState, r as PageHeader } from "./DashboardShell-CHvxEP0Z.mjs";
import { t as Input } from "./input-Brxxq_R-.mjs";
import { t as Label } from "./label-zzZpNtlG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-nZeXTNjY.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B5PZCw88.mjs";
import { n as useMyBarber } from "./pro-CagjZRlZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/finances-D04DDPkT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FinancesPage() {
	const { data: barber } = useMyBarber();
	const qc = useQueryClient();
	const [addOpen, setAddOpen] = (0, import_react.useState)(false);
	const [amount, setAmount] = (0, import_react.useState)("");
	const [method, setMethod] = (0, import_react.useState)("cash");
	const [note, setNote] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const { data: payments = [], isLoading } = useQuery({
		queryKey: ["pro-payments", barber?.id],
		enabled: !!barber,
		queryFn: async () => {
			const { data, error } = await supabase.from("payments").select("*").eq("barber_id", barber.id).order("paid_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const total = payments.reduce((s, p) => s + Number(p.amount), 0);
	const cashTotal = payments.filter((p) => p.method === "cash").reduce((s, p) => s + Number(p.amount), 0);
	const cardTotal = payments.filter((p) => p.method === "card" || p.method === "transfer").reduce((s, p) => s + Number(p.amount), 0);
	const avgTicket = payments.length > 0 ? Math.round(total / payments.length) : 0;
	async function handleAddPayment(e) {
		e.preventDefault();
		if (!amount || parseFloat(amount) <= 0) return;
		setSaving(true);
		const { error } = await supabase.from("payments").insert({
			barber_id: barber.id,
			amount: parseFloat(amount),
			method,
			note: note || "Encaissement direct salon",
			paid_at: (/* @__PURE__ */ new Date()).toISOString()
		});
		setSaving(false);
		if (error) {
			toast.error("Impossible d'enregistrer l'encaissement", { description: error.message });
			return;
		}
		toast.success("Encaissement enregistré !");
		setAddOpen(false);
		setAmount("");
		setNote("");
		qc.invalidateQueries({ queryKey: ["pro-payments"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Caisse & Chiffre d'Affaires",
			subtitle: "Suivi de vos recettes quotidiennes, répartition des modes de paiement et historique de caisse.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setAddOpen(true),
				className: "bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl shadow-soft",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-1.5" }), " Encaisser"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Recettes Totales",
					value: formatDT(total),
					icon: Wallet,
					tone: "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Espèces",
					value: formatDT(cashTotal),
					icon: DollarSign,
					tone: "brand"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Carte / Virement",
					value: formatDT(cardTotal),
					icon: CreditCard
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Panier moyen",
					value: formatDT(avgTicket),
					icon: TrendingUp
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Historique des encaissements",
			children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-12 text-center text-muted-foreground",
				children: "Chargement des transactions..."
			}) : payments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: Wallet,
				title: "Aucun encaissement enregistré",
				text: "Enregistrez votre premier paiement pour suivre vos rentrées d'argent."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "border-b border-border bg-muted/30 uppercase text-[10px] text-muted-foreground font-bold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-3 px-4",
								children: "Date"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-3 px-4",
								children: "Motif / Prestation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-3 px-4",
								children: "Mode"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-3 px-4 text-right",
								children: "Montant"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-border",
						children: payments.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "hover:bg-muted/20",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 px-4 text-muted-foreground font-medium",
									children: fmtDate(p.paid_at, "dd/MM/yyyy HH:mm")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 px-4 font-bold text-foreground",
									children: p.note || "Prestation Barbière"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 px-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase",
										children: p.method === "cash" ? "Espèces" : p.method === "card" ? "Carte" : "Virement"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-3 px-4 text-right font-display font-extrabold text-sm text-foreground",
									children: ["+", formatDT(p.amount)]
								})
							]
						}, p.id))
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: addOpen,
			onOpenChange: setAddOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "sm:max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-lg font-bold",
					children: "Nouvel Encaissement"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs",
					children: "Ajoutez une rentrée d'argent dans votre caisse journalière."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleAddPayment,
					className: "space-y-4 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "pamount",
							className: "text-xs",
							children: "Montant encaissé (DT) *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "pamount",
							type: "number",
							step: "any",
							placeholder: "Ex: 35",
							value: amount,
							onChange: (e) => setAmount(e.target.value),
							required: true,
							className: "mt-1"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "pmethod",
							className: "text-xs",
							children: "Mode de règlement"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: method,
							onValueChange: (v) => setMethod(v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "pmethod",
								className: "mt-1 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "cash",
									children: "Espèces"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "card",
									children: "Carte Bancaire / TPE"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "transfer",
									children: "Virement Instantané"
								})
							] })]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "pnote",
							className: "text-xs",
							children: "Motif ou Prestation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "pnote",
							placeholder: "Ex: Formule VIP Coupe + Barbe",
							value: note,
							onChange: (e) => setNote(e.target.value),
							className: "mt-1 text-xs"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
							className: "pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								onClick: () => setAddOpen(false),
								children: "Annuler"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: saving,
								className: "bg-amber-500 text-black font-extrabold",
								children: saving ? "Enregistrement..." : "Valider l'encaissement"
							})]
						})
					]
				})]
			})
		})
	] });
}
//#endregion
export { FinancesPage as component };
