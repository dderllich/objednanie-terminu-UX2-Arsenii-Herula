import { createElement } from "react";
import type { ReactNode } from "react";

type HeadingProps = {
  level: 1 | 2 | 3;
  children: ReactNode;
  className?: string;
};

export default function Heading({ level, children, className = "" }: HeadingProps) {
  return createElement(
    `h${level}`,
    { className: `heading heading-${level} ${className}` },
    children,
  );
}
