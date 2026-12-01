"use client";
// src/layout/app-shell/navigation.ts
var e = {
	navigation: "Navigation",
	navigationDescription: "Displays the application navigation.",
	openSidebar: "Open navigation",
	expandNavigationGroup: "Expand navigation group",
	collapseNavigationGroup: "Collapse navigation group"
};
function t(t) {
	return {
		...e,
		...t
	};
}
function n(e, t) {
	return typeof e.active == "boolean" ? e.active : typeof e.match == "function" ? e.match(t) : (Array.isArray(e.match) ? e.match : e.match ? [e.match] : []).some((e) => t === e || t.startsWith(`${e}/`)) ? !0 : e.href ? e.exact ? t === e.href : t === e.href || t.startsWith(`${e.href}/`) : e.items?.some((e) => n(e, t)) ?? !1;
}
function r(e) {
	return e.title ? e.title : typeof e.label == "string" ? e.label : e.id;
}
function i(e, t) {
	e.onSelect?.(), t?.();
}
export { i as callNavigationHandlers, r as getItemTitle, t as getLabels, n as isItemActive };
