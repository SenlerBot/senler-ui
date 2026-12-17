"use client";
import { ChevronRightIcon, MenuIcon } from "lucide-react";
import { Button } from "../../atoms/button";
import { cn } from "../../lib/utils";
import {
  type AppShellBreadcrumb,
  type AppShellRenderLink,
  type AppHeaderProps,
} from "./types";
import { getLabels } from "./navigation";
export function AppHeaderBreadcrumbs({
  breadcrumbs,
  renderLink,
  label,
}: {
  breadcrumbs: AppShellBreadcrumb[];
  renderLink?: AppShellRenderLink;
  label: string;
}) {
  return (
    <nav aria-label={label} className="min-w-0 flex-1">
      <ol className="grid min-w-0 auto-cols-[minmax(0,max-content)] grid-flow-col items-center justify-start gap-1">
        {breadcrumbs.map((breadcrumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          const isClickable = !isLast && !!breadcrumb.href && !!renderLink;
          const title =
            breadcrumb.title ??
            (typeof breadcrumb.label === "string"
              ? breadcrumb.label
              : undefined);
          const className = cn(
            "block min-w-0 truncate text-[13px] font-medium leading-4 text-foreground transition-colors",
            isClickable && "cursor-pointer hover:text-primary",
          );

          return (
            <li key={breadcrumb.id} className="flex min-w-0 items-center gap-1">
              {index > 0 ? (
                <ChevronRightIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
              ) : null}
              {isClickable && breadcrumb.href ? (
                renderLink({
                  breadcrumb,
                  href: breadcrumb.href,
                  className,
                  children: breadcrumb.label,
                  title,
                  onClick: () => breadcrumb.onSelect?.(),
                })
              ) : (
                <span
                  className={className}
                  title={title}
                  aria-current={isLast ? "page" : undefined}
                >
                  {breadcrumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function AppHeader({
  title,
  breadcrumbs,
  actions,
  renderLink,
  labels,
  onSidebarOpen,
  className,
  ...props
}: AppHeaderProps) {
  const resolvedLabels = getLabels(labels);

  return (
    <header
      data-slot="app-header"
      className={cn("shrink-0 border-b border-border bg-background", className)}
      {...props}
    >
      <div className="flex h-14 min-w-0 items-center gap-2 px-4 md:hidden">
        {onSidebarOpen ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={resolvedLabels.openSidebar}
            title={resolvedLabels.openSidebar}
            onClick={onSidebarOpen}
          >
            <MenuIcon />
          </Button>
        ) : null}
        {title ? (
          <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
            {title}
          </span>
        ) : null}
        {actions ? (
          <div className="ml-auto flex shrink-0 items-center gap-1">
            {actions}
          </div>
        ) : null}
      </div>

      <div className="hidden h-14 min-w-0 items-center gap-2 px-4 md:flex">
        {breadcrumbs?.length ? (
          <AppHeaderBreadcrumbs
            label={resolvedLabels.breadcrumbs}
            breadcrumbs={breadcrumbs}
            renderLink={renderLink}
          />
        ) : (
          <div className="min-w-0 flex-1">
            {title ? (
              <p className="truncate text-[13px] font-medium leading-4 text-foreground">
                {title}
              </p>
            ) : null}
          </div>
        )}
        {actions ? (
          <div className="ml-auto flex shrink-0 items-center gap-2">
            {actions}
          </div>
        ) : null}
      </div>
    </header>
  );
}
