import { Fragment } from "react";
import { fitEm, phoneLines } from "../../lib/textFit";

/**
 * A line ending in "?": the display face's tight tracking pulls the mark into
 * the last letter, so it gets a hair of space of its own.
 */
export function Qmark({ text }) {
  if (!text.endsWith("?")) return text;
  return (
    <>
      {text.slice(0, -1)}
      <span className="qmark">?</span>
    </>
  );
}

function Lines({ lines, variant }) {
  return lines.map((line, i) => (
    // the space keeps the words apart in the page text (each line is a block,
    // so it adds nothing visible)
    <Fragment key={`${variant}${i}`}>
      {i > 0 && " "}
      <span className={`split-line${variant ? ` split-line--${variant}` : ""}`} aria-hidden="true">
        <span>
          <Qmark text={line} />
        </span>
      </span>
    </Fragment>
  ));
}

/**
 * A heading set as explicit lines, so line breaks are art-directed rather than
 * left to chance, and each line can rise into view. Screen readers get the
 * full sentence once via aria-label.
 *
 * Every line stays on one row; a line too long for its column scales the
 * type down to fit (--fit is the longest line in em). smLines, if given, is
 * a different set of breaks used on phones.
 */
export default function SplitHeading({ as: Tag = "h2", lines, smLines: smGiven, className = "", manual = false, delay, style }) {
  const text = lines.join(" ");
  // section headings get phone breaks for over-long lines; page titles (h1)
  // keep their set lines and scale instead
  const smLines = smGiven || (Tag === "h1" ? null : phoneLines(lines));
  return (
    <Tag
      className={`${className} split-fit`}
      aria-label={text}
      style={{ "--fit": fitEm(lines), ...(smLines ? { "--fit-sm": fitEm(smLines) } : {}), ...style }}
      {...(manual ? { "data-reveal-manual": "" } : { "data-split": "" })}
      {...(delay ? { "data-delay": delay } : {})}
    >
      {smLines ? (
        <>
          <Lines lines={lines} variant="lg" /> <Lines lines={smLines} variant="sm" />
        </>
      ) : (
        <Lines lines={lines} variant="" />
      )}
    </Tag>
  );
}
