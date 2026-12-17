import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';
import { Img } from './image';
import { ImageIcon } from 'lucide-react';

const imagePreviewVariants = cva(
  'flex justify-center items-center overflow-hidden bg-muted border border-border rounded-md',
  {
    variants: {
      variant: {
        banner: 'min-h-[140px] w-full',
        icon: 'w-20 h-20',
      },
    },
    defaultVariants: {
      variant: 'banner',
    },
  }
);

interface ImagePreviewProps
  extends React.ComponentProps<'div'>,
    VariantProps<typeof imagePreviewVariants> {
  src?: string;
  alt?: string;
  errorLabel?: string;
}

function PreviewImage({
  src,
  alt,
  errorLabel,
  variant,
}: {
  src: string;
  alt: string;
  errorLabel: string;
  variant: ImagePreviewProps['variant'];
}) {
  const [failed, setFailed] = React.useState(false);

  if (!failed) {
    return (
      <Img
        src={src}
        alt={alt}
        className='h-full w-full object-cover'
        onError={() => setFailed(true)}
      />
    );
  }

  if (alt && variant !== 'icon') {
    return <span className='px-2 text-center text-sm text-muted-foreground'>{errorLabel}</span>;
  }

  return (
    <ImageIcon
      className='h-6 w-6 text-muted-foreground'
      role={alt ? 'img' : undefined}
      aria-label={alt ? errorLabel : undefined}
      aria-hidden={alt ? undefined : true}
    />
  );
}

const ImagePreview = React.forwardRef<HTMLDivElement, ImagePreviewProps>(
  ({ className, variant, src, alt = 'Preview', errorLabel = 'Unable to load image', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(imagePreviewVariants({ variant, className }))}
        {...props}
      >
        {src ? (
          <PreviewImage key={src} src={src} alt={alt} errorLabel={errorLabel} variant={variant} />
        ) : (
          <ImageIcon aria-hidden='true' className='h-6 w-6 text-muted-foreground' />
        )}
      </div>
    );
  }
);

ImagePreview.displayName = 'ImagePreview';

export {
  ImagePreview,
  imagePreviewVariants,
};
