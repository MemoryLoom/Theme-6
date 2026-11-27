import { memo, type ElementType, type HTMLAttributes } from 'react';

interface Props extends HTMLAttributes<HTMLElement> {
  text: string;
  as?: ElementType;
  /** Use "|" in `text` to art-direct line breaks. */
  lineClassName?: string;
  [data: `data-${string}`]: unknown;
}

/** Renders text as masked lines of words, ready for GSAP split-text reveals (`.split-word`). */
export const SplitText = memo(function SplitText({ text, as: Tag = 'span', lineClassName = '', ...rest }: Props) {
  const lines = text.split('|');
  return (
    <Tag {...rest} aria-label={text.replace(/\|/g, ' ')}>
      {lines.map((line, i) => (
        <span key={i} className={`split-line ${lineClassName}`} aria-hidden="true">
          {line.trim().split(' ').map((word, j, arr) => (
            <span key={j} className="split-word">
              {word}
              {j < arr.length - 1 ? ' ' : ''}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
});
