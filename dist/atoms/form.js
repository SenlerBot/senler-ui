import { Root as e } from "@radix-ui/react-form";
import { cn as t } from "../lib/utils/cn.js";
import * as n from "react";
import { jsx as r } from "react/jsx-runtime";
// src/atoms/form.tsx
var i = n.forwardRef(({ className: n, ...i }, a) => /* @__PURE__ */ r(e, {
	ref: a,
	className: t("flex flex-col", n),
	...i
}));
i.displayName = "Form";
export { i as Form };
