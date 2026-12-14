import Link from 'next/link';

interface ProjectHelpCardProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
  href?: string;
  className?: string;
}

export function ProjectHelpCard({
  title = 'Project Help',
  description = 'Get quick guidance on your CRM, setup, or automation.',
  ctaLabel = 'Book a 30 min Free Call',
  href = '/book',
  className = '',
}: ProjectHelpCardProps) {
  return (
    <aside
      aria-label="Project help"
      className={`project-help-card ${className}`.trim()}
    >
      <h3 className="project-help-card-title">{title}</h3>
      <p className="project-help-card-desc">{description}</p>
      <Link href={href} className="project-help-card-cta">
        <span>{ctaLabel}</span>
        <span className="project-help-card-arrow" aria-hidden="true">
          →
        </span>
      </Link>
    </aside>
  );
}