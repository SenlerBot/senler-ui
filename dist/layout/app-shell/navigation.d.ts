import { type AppShellNavigationItem, type AppShellLabels } from "./types";
export declare function getLabels(labels: AppShellLabels | undefined): {
    navigation: string;
    navigationDescription: string;
    openSidebar: string;
    expandNavigationGroup: string;
    collapseNavigationGroup: string;
};
export declare function isItemActive(item: AppShellNavigationItem, currentPath: string): boolean;
export declare function getItemTitle(item: AppShellNavigationItem): string;
export declare function callNavigationHandlers(item: AppShellNavigationItem, onNavigate: (() => void) | undefined): void;
