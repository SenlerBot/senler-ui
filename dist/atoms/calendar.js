import * as e from "react";
import { ChevronDownIcon as t, ChevronLeftIcon as n, ChevronRightIcon as r } from "lucide-react";
import { DayPicker as i, getDefaultClassNames as a } from "react-day-picker";
import { ru as o } from "react-day-picker/locale";
import { Button as s, buttonVariants as c } from "./button.js";
import { cn as l } from "../lib/utils/cn.js";
import { jsx as u } from "react/jsx-runtime";
// src/atoms/calendar.tsx
function d(e) {
	return e?.code ?? "ru-RU";
}
function f({ className: e, classNames: s, showOutsideDays: f = !0, captionLayout: m = "label", buttonVariant: h = "outline", formatters: g, components: _, locale: v = o, ...y }) {
	let b = a();
	return /* @__PURE__ */ u(i, {
		locale: v,
		showOutsideDays: f,
		className: l("bg-card group/calendar p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent", String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, e),
		captionLayout: m,
		formatters: {
			formatMonthDropdown: (e) => e.toLocaleString(d(v), { month: "short" }),
			...g
		},
		classNames: {
			root: l("w-fit", b.root),
			months: l("relative flex flex-col gap-4 font-medium capitalize md:flex-row", b.months),
			month: l("flex w-full flex-col gap-4", b.month),
			nav: l("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", b.nav),
			button_previous: l(c({ variant: h }), "size-(--cell-size) select-none p-0 aria-disabled:opacity-50", b.button_previous),
			button_next: l(c({ variant: h }), "size-(--cell-size) select-none p-0 aria-disabled:opacity-50", b.button_next),
			month_caption: l("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", b.month_caption),
			dropdowns: l("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium", b.dropdowns),
			dropdown_root: l("relative rounded-md border border-input shadow-xs has-focus:border-ring has-focus:ring-[3px] has-focus:ring-ring/50", b.dropdown_root),
			dropdown: l("absolute inset-0 bg-popover opacity-0", b.dropdown),
			caption_label: l("select-none font-medium", m === "label" ? "text-sm" : "flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground", b.caption_label),
			month_grid: l("w-full border-collapse", b.month_grid),
			weekdays: l("flex", b.weekdays),
			weekday: l("flex-1 select-none rounded-md text-[0.8rem] font-normal text-muted-foreground", b.weekday),
			week: l("mt-2 flex w-full", b.week),
			week_number_header: l("w-(--cell-size) select-none", b.week_number_header),
			week_number: l("select-none text-[0.8rem] text-muted-foreground", b.week_number),
			day: l("group/day relative aspect-square h-full w-full select-none p-0 text-center font-medium [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md", b.day),
			range_start: l("rounded-l-md bg-accent", b.range_start),
			range_middle: l("rounded-none", b.range_middle),
			range_end: l("rounded-r-md bg-accent", b.range_end),
			today: l("rounded-md bg-accent text-accent-foreground data-[selected=true]:rounded-none", b.today),
			outside: l("text-muted-foreground aria-selected:text-muted-foreground", b.outside),
			disabled: l("text-muted-foreground opacity-50", b.disabled),
			hidden: l("invisible", b.hidden),
			...s
		},
		components: {
			Root: ({ className: e, rootRef: t, ...n }) => /* @__PURE__ */ u("div", {
				"data-slot": "calendar",
				ref: t,
				className: l(e),
				...n
			}),
			Chevron: ({ className: e, orientation: i, ...a }) => u(i === "left" ? n : i === "right" ? r : t, {
				className: l("size-4", e),
				...a
			}),
			DayButton: p,
			WeekNumber: ({ children: e, ...t }) => /* @__PURE__ */ u("td", {
				...t,
				children: /* @__PURE__ */ u("div", {
					className: "flex size-(--cell-size) items-center justify-center text-center",
					children: e
				})
			}),
			..._
		},
		...y
	});
}
function p({ className: t, day: n, modifiers: r, ...i }) {
	let o = a(), c = e.useRef(null);
	return e.useEffect(() => {
		r.focused && c.current?.focus();
	}, [r.focused]), /* @__PURE__ */ u(s, {
		ref: c,
		variant: "ghost",
		size: "icon",
		"data-day": n.date.toLocaleDateString(),
		"data-selected-single": r.selected && !r.range_start && !r.range_end && !r.range_middle,
		"data-range-start": r.range_start,
		"data-range-end": r.range_end,
		"data-range-middle": r.range_middle,
		className: l("flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-end=true]:rounded-r-md data-[range-end=true]:bg-accent data-[range-end=true]:text-accent-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-accent/50 data-[range-middle=true]:text-foreground data-[range-start=true]:rounded-md data-[range-start=true]:rounded-l-md data-[range-start=true]:bg-accent data-[range-start=true]:text-accent-foreground data-[selected-single=true]:bg-accent data-[selected-single=true]:text-accent-foreground dark:hover:text-accent-foreground group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/50 [&>span]:text-xs [&>span]:opacity-70", o.day, t),
		...i
	});
}
export { f as Calendar, p as CalendarDayButton };
