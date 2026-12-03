import { AlertDialogContent } from '../atoms/alert-dialog';
export interface FrontendUpdatePromptLabels {
    title: string;
    description: string;
    currentVersion: string;
    latestVersion: string;
    remindLater: string;
    refresh: string;
}
interface FrontendUpdatePromptProps {
    open: boolean;
    contentComponent?: typeof AlertDialogContent;
    currentVersion: string;
    latestVersion: string | null;
    labels: FrontendUpdatePromptLabels;
    onRemindLater: () => void;
    onRefresh: () => void;
}
export declare function FrontendUpdatePrompt({ open, contentComponent: Content, currentVersion, latestVersion, labels, onRemindLater, onRefresh, }: FrontendUpdatePromptProps): import("react").JSX.Element;
export {};
