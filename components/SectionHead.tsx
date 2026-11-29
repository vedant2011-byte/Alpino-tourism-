import type { ReactNode } from "react";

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
      <div>
        <p className={`eyebrow${align === "center" ? " eyebrow--center" : ""}`}>
          {eyebrow}
        </p>
        <h2 className="section-head__title">{title}</h2>
        {text && <p className="section-head__text">{text}</p>}
      </div>
      {aside && <div className="section-head__aside">{aside}</div>}
    </div>
  );
}
