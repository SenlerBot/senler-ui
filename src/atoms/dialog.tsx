import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { XIcon } from 'lucide-react';

import { cn } from '../lib/utils';

export const dialogContentDefaults = {
  showCloseButton: true,
};

const DialogModalContext = React.createContext(true);

function DialogRoot({
  modal = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return (
    <DialogModalContext.Provider value={modal}>
      <DialogPrimitive.Root data-slot='dialog' data-no-dnd={true} modal={modal} {...props} />
    </DialogModalContext.Provider>
  );
}

function DialogTrigger({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return (
    <DialogPrimitive.Trigger
      data-slot='dialog-trigger'
      className={cn('cursor-pointer', className)}
      {...props}
    />
  );
}

function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot='dialog-portal' {...props} />;
}

function DialogClose({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return (
    <DialogPrimitive.Close
      data-slot='dialog-close'
      className={cn('cursor-pointer', className)}
      {...props}
    />
  );
}

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, style, ...props }, ref) => {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      data-slot='dialog-overlay'
      data-no-dnd={true}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', ...style }}
      className={cn(
        'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50',
        className
      )}
      {...props}
    />
  );
});
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

// Radix locks scrolling to the overlay and panel. Keep the viewport inside that lock.
const DialogPanel = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'> & { viewportStyle?: React.CSSProperties }
>(({ className, viewportStyle, ...props }, ref) => {
  const modal = React.useContext(DialogModalContext);
  const Viewport = modal ? DialogOverlay : 'div';
  return (
    <Viewport className={cn('fixed inset-0 z-50 overflow-y-auto', !modal && 'pointer-events-none')} style={viewportStyle}>
      <div className='flex min-h-full items-start justify-center p-4'>
        <div
          {...props}
          ref={ref}
          className={cn(
            'pointer-events-auto bg-background relative my-auto grid min-w-0 w-full grid-cols-1 gap-4 rounded-lg border p-4 shadow-lg outline-none sm:max-w-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 duration-200',
            className
          )}
        />
      </div>
    </Viewport>
  );
});
DialogPanel.displayName = 'DialogPanel';

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    showCloseButton?: boolean;
    closeLabel?: string;
  }
>(({ className, children, style, showCloseButton = dialogContentDefaults.showCloseButton, closeLabel = 'Close', ...props }, ref) => {
  return (
    <DialogPortal data-slot='dialog-portal'>
      <DialogPrimitive.Content ref={ref} data-slot='dialog-content' {...props} asChild>
        <DialogPanel className={className} viewportStyle={style}>
          {children}
          {showCloseButton && (
            <DialogPrimitive.Close
              data-slot='dialog-close'
              className='absolute top-3 right-3 cursor-pointer rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none'
              asChild
            >
              <button
                type="button"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md hover:bg-muted"
              >
                <XIcon className="h-4 w-4" />
                <span className="sr-only">{closeLabel}</span>
              </button>
            </DialogPrimitive.Close>
          )}
        </DialogPanel>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});
DialogContent.displayName = DialogPrimitive.Content.displayName;

function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='dialog-header'
      className={cn('flex min-w-0 flex-col gap-2 text-center sm:text-left', className)}
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='dialog-footer'
      className={cn(
        'flex flex-col gap-2 sm:flex-row sm:justify-end',
        className
      )}
      {...props}
    />
  );
}

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot='dialog-title'
      className={cn('text-lg leading-none font-medium [overflow-wrap:anywhere]', className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot='dialog-description'
      className={cn('text-muted-foreground text-sm [overflow-wrap:anywhere]', className)}
      {...props}
    />
  );
}

export {
  DialogRoot,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
