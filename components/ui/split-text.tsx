import { Fragment } from "react";

/**
 * Splits text into masked words for the scroll-triggered word reveal
 * (animated by ScrollReveal via `[data-split]`). Plain text for readers.
 */
export function SplitWords({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ").filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="split-word">
            <span className={`split-word-inner ${className}`}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** A heading line with an optional serif-italic accent phrase. */
export function SplitHeading({
  title,
  accent,
  after = "",
}: {
  title: string;
  accent?: string;
  after?: string;
}) {
  return (
    <>
      <SplitWords text={title} />
      {accent ? (
        <>
          {" "}
          <SplitWords text={accent + after} className="accent-serif" />
        </>
      ) : null}
    </>
  );
}
