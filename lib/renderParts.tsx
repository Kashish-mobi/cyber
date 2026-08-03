import { Fragment, type ReactNode } from "react";

export type TextPart =
  | string
  | {
      text: string;
      className?: string;
      br?: boolean;
    };

export function renderParts(parts?: TextPart[]): ReactNode {
  if (!parts?.length) return null;

  return parts.map((part, index) => {
    if (typeof part === "string") {
      return <Fragment key={index}>{part}</Fragment>;
    }

    return (
      <Fragment key={index}>
        <span className={part.className}>{part.text}</span>
        {part.br ? <br /> : null}
      </Fragment>
    );
  });
}
