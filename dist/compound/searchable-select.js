import { Check as e, ChevronDown as t, XIcon as n } from "lucide-react";
import r, { components as i } from "react-select";
import a from "react-select/async";
import { FieldDescription as o, FieldError as s } from "../atoms/field.js";
import { Label as c } from "../atoms/label.js";
import { overlayLayerClassName as l, overlaySolidSurfaceClassName as u } from "../lib/overlay-styles.js";
import { cn as d } from "../lib/utils/cn.js";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
// src/compound/searchable-select.tsx
var m = {
	dropdownIndicator: !0,
	loadingMessage: "Loading...",
	noOptionsMessage: "No options",
	placeholder: "Select..."
};
function h() {
	return m.noOptionsMessage;
}
function g() {
	return m.loadingMessage;
}
function _(e, t) {
	return {
		clearIndicator: (e) => d("flex cursor-pointer items-center px-2 text-muted-foreground transition-colors hover:text-foreground", t?.clearIndicator?.(e)),
		container: (e) => d("w-full", t?.container?.(e)),
		control: (n) => d("min-h-10 rounded-md border border-input bg-background text-sm transition-colors", "focus-within:border-primary", n.isDisabled ? "cursor-not-allowed opacity-50" : "cursor-text", e ? "border-destructive focus-within:border-destructive" : null, t?.control?.(n)),
		dropdownIndicator: (e) => d("flex cursor-pointer items-center px-2 text-muted-foreground transition-colors hover:text-foreground", e.selectProps.menuIsOpen ? "rotate-180" : null, t?.dropdownIndicator?.(e)),
		group: (e) => d("px-1 py-1", t?.group?.(e)),
		groupHeading: (e) => d("px-2 py-1.5 text-xs font-medium text-muted-foreground", t?.groupHeading?.(e)),
		indicatorsContainer: (e) => d("shrink-0", t?.indicatorsContainer?.(e)),
		input: (e) => d("text-foreground", t?.input?.(e)),
		loadingIndicator: (e) => d("px-2 text-muted-foreground", t?.loadingIndicator?.(e)),
		loadingMessage: (e) => d("px-3 py-2 text-sm text-muted-foreground", t?.loadingMessage?.(e)),
		menu: (e) => d(l, "mt-1", u, t?.menu?.(e)),
		menuList: (e) => d("max-h-72 overflow-auto p-1", t?.menuList?.(e)),
		menuPortal: (e) => d(l, t?.menuPortal?.(e)),
		multiValue: (e) => d("m-0 flex h-[22px] items-center overflow-hidden rounded border border-border bg-background", t?.multiValue?.(e)),
		multiValueLabel: (e) => d("flex items-center px-1.5 text-xs text-foreground", t?.multiValueLabel?.(e)),
		multiValueRemove: (e) => d("flex h-full cursor-pointer items-center border-l border-border px-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", t?.multiValueRemove?.(e)),
		noOptionsMessage: (e) => d("px-3 py-2 text-sm text-muted-foreground", t?.noOptionsMessage?.(e)),
		option: (e) => d("relative cursor-pointer rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors", e.isSelected || e.isFocused ? "bg-accent/50 text-accent-foreground" : "text-popover-foreground", e.isDisabled ? "cursor-not-allowed opacity-50" : null, t?.option?.(e)),
		placeholder: (e) => d("text-muted-foreground", t?.placeholder?.(e)),
		singleValue: (e) => d("text-foreground", t?.singleValue?.(e)),
		valueContainer: (e) => d("flex min-h-10 flex-1 items-center gap-1 px-3 py-1", t?.valueContainer?.(e))
	};
}
function v(t) {
	return /* @__PURE__ */ p(i.Option, {
		...t,
		children: [t.isSelected ? /* @__PURE__ */ f("span", {
			className: "absolute inset-y-0 left-2 flex items-center",
			"aria-hidden": "true",
			children: /* @__PURE__ */ f(e, { className: "size-4" })
		}) : null, t.children]
	});
}
function y(e) {
	return /* @__PURE__ */ f(i.DropdownIndicator, {
		...e,
		children: /* @__PURE__ */ f(t, { className: "size-4" })
	});
}
function b(e) {
	return /* @__PURE__ */ f(i.ClearIndicator, {
		...e,
		children: /* @__PURE__ */ f(n, { className: "size-4" })
	});
}
function x(e) {
	return /* @__PURE__ */ f(i.MultiValueRemove, {
		...e,
		children: /* @__PURE__ */ f(n, { className: "size-3.5" })
	});
}
function S(e, t) {
	return {
		ClearIndicator: b,
		DropdownIndicator: e ? y : null,
		IndicatorSeparator: null,
		MultiValueRemove: x,
		Option: v,
		...t
	};
}
function C({ children: e, error: t, helperText: n, inputId: r, label: i, wrapperProps: a }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "searchable-select-field",
		...a,
		children: [
			i ? /* @__PURE__ */ f(c, {
				htmlFor: r,
				className: "mb-1.5 text-sm",
				children: i
			}) : null,
			e,
			t && n ? /* @__PURE__ */ f(s, { children: n }) : null,
			!t && n ? /* @__PURE__ */ f(o, {
				className: "mt-1.5",
				children: n
			}) : null
		]
	});
}
function w({ classNames: e, components: t, dropdownIndicator: n = m.dropdownIndicator, error: i, helperText: a, inputId: o, label: s, loadingMessage: c, noOptionsMessage: l, placeholder: u, unstyled: d, wrapperProps: p, ...v }) {
	return /* @__PURE__ */ f(C, {
		error: i,
		helperText: a,
		inputId: o,
		label: s,
		wrapperProps: p,
		children: /* @__PURE__ */ f(r, {
			"aria-invalid": i || void 0,
			classNames: _(i, e),
			components: S(n, t),
			inputId: o,
			loadingMessage: c ?? g,
			noOptionsMessage: l ?? h,
			placeholder: u ?? m.placeholder,
			unstyled: d ?? !0,
			...v
		})
	});
}
function T({ classNames: e, components: t, dropdownIndicator: n = m.dropdownIndicator, error: r, helperText: i, inputId: o, label: s, loadingMessage: c, noOptionsMessage: l, placeholder: u, unstyled: d, wrapperProps: p, ...v }) {
	return /* @__PURE__ */ f(C, {
		error: r,
		helperText: i,
		inputId: o,
		label: s,
		wrapperProps: p,
		children: /* @__PURE__ */ f(a, {
			"aria-invalid": r || void 0,
			classNames: _(r, e),
			components: S(n, t),
			inputId: o,
			loadingMessage: c ?? g,
			noOptionsMessage: l ?? h,
			placeholder: u ?? m.placeholder,
			unstyled: d ?? !0,
			...v
		})
	});
}
export { T as AsyncSearchableSelect, w as SearchableSelect, m as searchableSelectDefaults };
