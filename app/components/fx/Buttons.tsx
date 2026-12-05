import { ArrowRight } from "../ui/Icons";

type HoverButtonProps = {
  href: string;
  text: string;
  download?: boolean;
  external?: boolean;
  className?: string;
};

/** Botão em pílula: o ponto cresce e preenche o botão no hover. */
export function HoverButton({ href, text, download, external, className = "" }: HoverButtonProps) {
  return (
    <a
      href={href}
      download={download}
      className={`hover-button ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="hover-button__rest">{text}</span>
      <span className="hover-button__hover" aria-hidden>
        <span>{text}</span>
        <ArrowRight />
      </span>
      <span className="hover-button__fill" aria-hidden />
    </a>
  );
}

type SweepButtonProps = {
  href: string;
  children: React.ReactNode;
  icon: React.ReactNode;
};

/** Botão com varredura clara na diagonal. */
export function SweepButton({ href, children, icon }: SweepButtonProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="sweep-button">
      {icon}
      <span>{children}</span>
    </a>
  );
}
