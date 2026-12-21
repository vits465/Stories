import Image from "next/image";
import type { ReactNode } from "react";

interface CafePageIntroProps {
  title: string;
  description: string;
  image: string;
  alt: string;
  children?: ReactNode;
}

export function CafePageIntro({ title, description, image, alt, children }: CafePageIntroProps) {
  return (
    <header className="cafe-page-intro">
      <div className="intro-text">
        <h1>{title}</h1>
        <p>{description}</p>
        {children && <div className="intro-links">{children}</div>}
      </div>
      <div className="intro-photo">
        <Image src={image} alt={alt} fill priority sizes="(max-width: 700px) 90vw, 460px" />
      </div>
    </header>
  );
}
