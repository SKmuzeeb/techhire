import type { PageScene } from "@/components/3d/pages";
import { HeroParts } from "@/components/home/hero-parts";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CTAButton } from "@/components/ui/cta-button";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  breadcrumb?: Array<{ label: string; href?: string }>;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  /** This page's own 3D opening. */
  scene: PageScene;
};

export function PageHero({
  eyebrow,
  title,
  copy,
  breadcrumb,
  primaryHref = "/get-a-quote",
  primaryLabel = "Start a project",
  secondaryHref,
  secondaryLabel,
  scene,
}: PageHeroProps) {
  return (
    <HeroParts className="page-hero" scene={scene}>
      <div className="container">
        {breadcrumb && <Breadcrumb items={breadcrumb} />}
        <div className="page-hero-text">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <div className="page-hero-copy">
            <p>{copy}</p>
            <div className="hero-actions">
              <CTAButton href={primaryHref}>{primaryLabel}</CTAButton>
              {secondaryHref && secondaryLabel && (
                <CTAButton href={secondaryHref} variant="secondary">{secondaryLabel}</CTAButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </HeroParts>
  );
}
