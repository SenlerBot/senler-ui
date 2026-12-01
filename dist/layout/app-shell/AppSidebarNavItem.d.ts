import * as React from "react";
import { type AppSidebarDensity, type AppSidebarGroupTriggerBehavior, type AppSidebarItemClassName, type AppShellNavigationItem, type AppShellRenderLink, type AppShellLabels } from "./types";
export declare function AppSidebarNavItem({ item, currentPath, renderLink, onNavigate, density, itemClassName, labels, groupTriggerBehavior, depth, }: {
    item: AppShellNavigationItem;
    currentPath: string;
    renderLink: AppShellRenderLink;
    onNavigate?: () => void;
    density: AppSidebarDensity;
    itemClassName?: AppSidebarItemClassName;
    labels: Required<AppShellLabels>;
    groupTriggerBehavior: AppSidebarGroupTriggerBehavior;
    depth?: number;
}): React.JSX.Element;
