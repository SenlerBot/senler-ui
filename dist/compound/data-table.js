import * as e from "react";
import { CheckBox as t } from "../atoms/checkbox.js";
import { Table as n, TableBody as r, TableCell as i, TableContainer as a, TableHead as o, TableHeadCell as s, TableRow as c } from "../atoms/table.js";
import { cn as l } from "../lib/utils/cn.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
// src/compound/data-table.tsx
function f(e, t, n) {
	return typeof e == "function" ? e(t, n) : e;
}
function p({ items: p, columns: m, getItemId: h, selection: g, onRowClick: _, isRowInteractive: v, getRowDataAttributes: y, containerClassName: b, tableClassName: x, headClassName: S, bodyClassName: C, rowClassName: w, selectedRowClassName: T = "[&_td]:bg-primary/5", selectionHeadCellClassName: E, selectionCellClassName: D }) {
	let O = m.some((e) => e.truncate === !0), k = g !== void 0, A = k && (g?.selectedIds.length ?? 0) > 0, j = e.useMemo(() => new Set(g?.selectedIds ?? []), [g?.selectedIds]), M = e.useMemo(() => g ? p.filter((e) => g.isRowSelectable?.(e) ?? !0).map(h) : [], [
		h,
		p,
		g
	]), N = M.filter((e) => j.has(e)), P = M.length > 0 && N.length === M.length || N.length > 0 && "indeterminate", F = P === !0 && g?.deselectAllLabel ? g.deselectAllLabel : g?.selectAllLabel, I = (e) => {
		g?.onSelectedIdsChange(e);
	}, L = (e) => {
		if (!g) return;
		if (e === !0) {
			let e = [...g.selectedIds];
			for (let t of M) e.includes(t) || e.push(t);
			I(e);
			return;
		}
		let t = new Set(M);
		I(g.selectedIds.filter((e) => !t.has(e)));
	}, R = (e, t) => {
		if (!g) return;
		let n = h(e);
		if (t) {
			if (g.selectedIds.includes(n)) return;
			I([...g.selectedIds, n]);
		} else I(g.selectedIds.filter((e) => e !== n));
	}, z = (e, t, n, r) => {
		n && t.isSelectionMode ? R(e, !t.isSelected) : r && _?.(e);
	};
	return /* @__PURE__ */ u(a, {
		className: l("min-w-0 max-w-full bg-transparent", b),
		children: /* @__PURE__ */ d(n, {
			className: l("border-separate border-spacing-y-0", O ? "table-fixed" : "table-auto", x),
			children: [/* @__PURE__ */ u(o, {
				className: l("hidden sm:table-header-group", S),
				children: /* @__PURE__ */ d(c, { children: [k ? /* @__PURE__ */ u(s, {
					className: l("w-10 border-0 px-2 py-1 sm:px-3", E),
					children: /* @__PURE__ */ u(t, {
						checked: P,
						disabled: M.length === 0,
						onCheckedChange: L,
						"aria-label": F,
						title: F
					})
				}) : null, m.map((e) => /* @__PURE__ */ u(s, {
					className: l("border-0 px-3 py-1 text-xs font-medium text-muted-foreground", e.truncate && "min-w-0 max-w-0 overflow-hidden", e.headClassName),
					children: e.header
				}, e.id))] })
			}), /* @__PURE__ */ u(r, {
				className: C,
				children: p.map((e) => {
					let n = h(e), r = g !== void 0 && (g.isRowSelectable?.(e) ?? !0), a = r && j.has(n), o = {
						item: e,
						itemId: n,
						isSelected: a,
						isSelectionEnabled: k,
						isSelectionMode: A
					}, s = _ !== void 0 && (v?.(e) ?? !0), p = s || r && A;
					return /* @__PURE__ */ d(c, {
						className: l("group transition-colors", f(w, e, o), a && T),
						tabIndex: p ? 0 : void 0,
						role: p ? "button" : void 0,
						onClick: () => z(e, o, r, s),
						onKeyDown: (t) => {
							t.target === t.currentTarget && (t.key === "Enter" || t.key === " ") && (t.preventDefault(), z(e, o, r, s));
						},
						...y?.(e),
						children: [k ? /* @__PURE__ */ u(i, {
							className: l("w-10 rounded-l-xl border-0 bg-card px-2 py-2 group-hover:bg-muted/50 sm:px-3 sm:py-3", f(D, e, o)),
							onClick: (e) => e.stopPropagation(),
							children: /* @__PURE__ */ u(t, {
								checked: a,
								disabled: !r,
								onCheckedChange: (t) => R(e, t === !0),
								"aria-label": g.getRowLabel(e),
								title: g.getRowLabel(e)
							})
						}) : null, m.map((t, n) => /* @__PURE__ */ u(i, {
							className: l("border-0 bg-card px-2 py-2 group-hover:bg-muted/50 sm:px-3 sm:py-3", t.truncate && "min-w-0 max-w-0 overflow-hidden", !k && n === 0 && "rounded-l-xl", n === m.length - 1 && "rounded-r-xl", f(t.cellClassName, e, o)),
							onClick: t.preventRowClick ? (e) => e.stopPropagation() : void 0,
							children: t.cell(e, o)
						}, t.id))]
					}, n);
				})
			})]
		})
	});
}
export { p as DataTable };
