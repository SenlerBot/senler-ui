import { ArrowRight as e, RefreshCw as t, Sparkles as n } from "lucide-react";
import { AlertDialog as r, AlertDialogAction as i, AlertDialogCancel as a, AlertDialogContent as o, AlertDialogDescription as s, AlertDialogFooter as c, AlertDialogHeader as l, AlertDialogTitle as u } from "../atoms/alert-dialog.js";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
// src/compound/frontend-update-prompt.tsx
function p({ open: p, contentComponent: m = o, currentVersion: h, latestVersion: g, labels: _, onRemindLater: v, onRefresh: y }) {
	return /* @__PURE__ */ d(r, {
		open: p,
		onOpenChange: (e) => {
			e || v();
		},
		children: /* @__PURE__ */ f(m, {
			className: "overflow-hidden p-0 sm:max-w-md",
			children: [/* @__PURE__ */ f("div", {
				className: "bg-gradient-to-br from-primary/15 via-background to-background px-6 pt-6",
				children: [
					/* @__PURE__ */ d("div", {
						className: "mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20",
						children: /* @__PURE__ */ d(n, {
							className: "size-6",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ f(l, {
						className: "text-left",
						children: [/* @__PURE__ */ d(u, {
							className: "text-xl",
							children: _.title
						}), /* @__PURE__ */ d(s, {
							className: "text-sm leading-6",
							children: _.description
						})]
					}),
					/* @__PURE__ */ f("div", {
						className: "my-5 flex items-center gap-3 rounded-xl border border-border/70 bg-background/80 p-3 shadow-sm backdrop-blur",
						children: [
							/* @__PURE__ */ f("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ d("div", {
									className: "text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
									children: _.currentVersion
								}), /* @__PURE__ */ d("div", {
									className: "truncate font-mono text-xs text-foreground",
									children: h
								})]
							}),
							/* @__PURE__ */ d(e, {
								className: "size-4 shrink-0 text-primary",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ f("div", {
								className: "min-w-0 flex-1 text-right",
								children: [/* @__PURE__ */ d("div", {
									className: "text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
									children: _.latestVersion
								}), /* @__PURE__ */ d("div", {
									className: "truncate font-mono text-xs text-foreground",
									children: g ?? "—"
								})]
							})
						]
					})
				]
			}), /* @__PURE__ */ f(c, {
				className: "border-t border-border bg-muted/30 px-6 py-4 sm:justify-between",
				children: [/* @__PURE__ */ d(a, {
					onClick: v,
					children: _.remindLater
				}), /* @__PURE__ */ f(i, {
					onClick: y,
					className: "gap-2",
					children: [/* @__PURE__ */ d(t, {
						className: "size-4",
						"aria-hidden": "true"
					}), _.refresh]
				})]
			})]
		})
	});
}
export { p as FrontendUpdatePrompt };
