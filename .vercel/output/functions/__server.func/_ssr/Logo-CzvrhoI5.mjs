import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as Slot, v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { v as Scissors } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Logo-CzvrhoI5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow-soft hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-card text-foreground shadow-sm hover:bg-secondary hover:border-primary/30",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/70",
			ghost: "hover:bg-secondary hover:text-foreground",
			link: "text-primary underline-offset-4 hover:underline",
			brand: "bg-brand text-brand-foreground shadow-glow hover:-translate-y-0.5 hover:brightness-105",
			hero: "bg-primary text-primary-foreground shadow-elevated hover:-translate-y-0.5 hover:bg-primary/95",
			whatsapp: "bg-whatsapp text-whatsapp-foreground shadow-sm hover:brightness-105",
			glass: "border border-navy-foreground/25 bg-navy-foreground/10 text-navy-foreground backdrop-blur hover:bg-navy-foreground/20",
			success: "bg-success text-success-foreground shadow-sm hover:brightness-105"
		},
		size: {
			default: "h-10 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-12 rounded-xl px-6 text-base",
			xl: "h-14 rounded-xl px-8 text-base",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
function LogoMark({ className = "size-9" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `relative grid place-items-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-white shadow-soft ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-5 -rotate-45" })
	});
}
function Logo({ variant = "light", className = "" }) {
	const isDarkOrSidebar = variant === "dark" || variant === "sidebar";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: `inline-flex items-center gap-2.5 transition-opacity hover:opacity-90 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: `font-display text-lg font-extrabold tracking-tight ${isDarkOrSidebar ? "text-white" : "text-foreground"}`,
				children: ["Barber", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-amber-500",
					children: "Craft"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `-mt-1 text-[10px] font-semibold uppercase tracking-widest ${isDarkOrSidebar ? "text-white/60" : "text-muted-foreground"}`,
				children: "Barbershop & Coiffure"
			})]
		})]
	});
}
//#endregion
export { cn as i, Logo as n, LogoMark as r, Button as t };
