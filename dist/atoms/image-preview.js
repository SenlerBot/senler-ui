import * as e from "react";
import { cva as t } from "class-variance-authority";
import { cn as n } from "../lib/utils/cn.js";
import { Img as r } from "./image.js";
import { ImageIcon as i } from "lucide-react";
import { jsx as a } from "react/jsx-runtime";
// src/atoms/image-preview.tsx
var o = t("flex justify-center items-center overflow-hidden bg-muted border border-border rounded-md", {
	variants: { variant: {
		banner: "min-h-[140px] w-full",
		icon: "w-20 h-20"
	} },
	defaultVariants: { variant: "banner" }
}), s = e.forwardRef(({ className: e, variant: t, src: s, alt: c = "Preview", ...l }, u) => /* @__PURE__ */ a("div", {
	ref: u,
	className: n(o({
		variant: t,
		className: e
	})),
	...l,
	children: s ? /* @__PURE__ */ a(r, {
		src: s,
		className: "h-full w-full object-cover",
		alt: c
	}) : /* @__PURE__ */ a(i, { className: "h-6 w-6 text-muted-foreground" })
}));
s.displayName = "ImagePreview";
export { s as ImagePreview, o as imagePreviewVariants };
