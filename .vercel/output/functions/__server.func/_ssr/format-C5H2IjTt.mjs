import { n as formatDistanceToNowStrict, r as format, t as fr } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/format-C5H2IjTt.js
function formatDT(amount) {
	return `${Number(amount ?? 0).toLocaleString("fr-FR", {
		minimumFractionDigits: 0,
		maximumFractionDigits: 2
	})} DT`;
}
function fmtDate(d, pattern = "dd/MM/yyyy") {
	return format(typeof d === "string" ? new Date(d) : d, pattern, { locale: fr });
}
function fmtTime(d) {
	return format(typeof d === "string" ? new Date(d) : d, "HH:mm", { locale: fr });
}
function fmtRelative(d) {
	return formatDistanceToNowStrict(typeof d === "string" ? new Date(d) : d, {
		locale: fr,
		addSuffix: true
	});
}
function fmtDuration(minutes) {
	const m = Number(minutes ?? 30);
	if (m < 60) return `${m} min`;
	const h = Math.floor(m / 60);
	const rem = m % 60;
	return rem > 0 ? `${h}h${rem}` : `${h}h`;
}
function initials(name) {
	return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");
}
function waLink(phone, text) {
	return `https://wa.me/${(phone ?? "").replace(/[^\d]/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
function telLink(phone) {
	return `tel:${(phone ?? "").replace(/\s+/g, "")}`;
}
//#endregion
export { formatDT as a, waLink as c, fmtTime as i, fmtDuration as n, initials as o, fmtRelative as r, telLink as s, fmtDate as t };
