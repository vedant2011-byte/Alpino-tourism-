import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

type SectionHeadProps = {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  aside?: ReactNode;
  align?: "left" | "center";
};

export default function SectionHead({
  eyebrow,
  title,
  text,
  aside,
  align = "left",
}: SectionHeadProps) {
  return (
    <div
      className="section-head"
      style={
        align === "center"
          ? {
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }
          : undefined
      }
    >
      <Reveal>
        <p className={`eyebrow${align === "center" ? " eyebrow--center" : ""}`}>
          {eyebrow}
        </p>
        <h2 className="section-head__title">{title}</h2>
        {text && <p className="section-head__text">{text}</p>}
      </Reveal>
      {aside && (
        <Reveal className="section-head__aside" delay={140}>
          {aside}
        </Reveal>
      )}
    </div>
  );
}
