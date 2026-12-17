import * as React from 'react';
import { Highlight, Prism, type PrismTheme } from 'prism-react-renderer';
import extendedPrism from 'prismjs';
import 'prismjs/components/prism-markup-templating.js';
import 'prismjs/components/prism-php.js';
import 'prismjs/components/prism-ruby.js';
import 'prismjs/components/prism-csharp.js';
import { cn } from '../lib/utils';

// React owns the highlighted markup. Prism must not scan and rewrite the page.
extendedPrism.manual = true;

interface CodeBlockProps
  extends Partial<React.ComponentProps<typeof Highlight>> {
  /** @deprecated Pass formatted text to code. This callback is never invoked. */
  formatData?: (value: string) => void;
}

function CodeBlock({
  theme = defaultTheme,
  language = 'json',
  code = '',
  prism,
}: CodeBlockProps) {
  const requestedLanguage = language.toLowerCase();
  const syntax = requestedLanguage === 'node' && !prism?.languages.node ? 'javascript' : requestedLanguage;
  const highlighter = prism ?? (Prism.languages[syntax] ? Prism : extendedPrism);
  return (
    <Highlight code={code} language={syntax} theme={theme} prism={highlighter}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <pre
          className={cn(
            className,
            'p-4 overflow-auto rounded-lg bg-muted/50',
            'font-mono text-sm leading-relaxed'
          )}
          style={style}
        >
          {tokens.map((line, i) => (
            <div key={`line-${i}`} {...getLineProps({ line })}>
              {line.map((token, key) => (
                <span key={`token-${i}-${key}`} {...getTokenProps({ token })} />
              ))}
            </div>
          ))}
        </pre>
      )}
    </Highlight>
  );
}

const defaultTheme = {
  plain: {
    color: 'var(--foreground)',
    backgroundColor: 'inherit',
  },
  styles: [
    {
      types: ['comment', 'block-comment', 'prolog', 'doctype', 'cdata'],
      style: {
        color: 'var(--muted-foreground)',
        fontStyle: 'italic',
      },
    },
    {
      types: ['keyword', 'control', 'directive', 'unit'],
      style: {
        color: 'var(--code-keyword)',
      },
    },
    {
      types: ['string', 'char', 'template-string', 'attr-value'],
      style: {
        color: 'var(--code-string)',
      },
    },
    {
      types: ['number', 'boolean', 'constant'],
      style: {
        color: 'var(--code-number)',
      },
    },
    {
      types: ['function', 'builtin'],
      style: {
        color: 'var(--code-function)',
      },
    },
    {
      types: ['tag', 'selector', 'attr-name'],
      style: {
        color: 'var(--code-keyword)',
      },
    },
    {
      types: ['variable', 'property'],
      style: {
        color: 'var(--code-property)',
      },
    },
    {
      types: ['operator', 'punctuation', 'symbol'],
      style: {
        color: 'var(--foreground)',
      },
    },
    {
      types: ['class-name', 'maybe-class-name'],
      style: {
        color: 'var(--code-number)',
      },
    },
  ],
} satisfies PrismTheme;

export { CodeBlock };
