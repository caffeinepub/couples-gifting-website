interface SectionHeaderProps {
  tag?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  bannerSrc?: string;
  bannerAlt?: string;
  centered?: boolean;
}

export default function SectionHeader({
  tag,
  title,
  titleHighlight,
  description,
  bannerSrc,
  bannerAlt,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {bannerSrc && (
        <div className="relative w-full max-w-2xl mx-auto mb-8 rounded-3xl overflow-hidden shadow-warm">
          <img
            src={bannerSrc}
            alt={bannerAlt || ''}
            className="w-full h-48 md:h-64 object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(30,10,5,0.45) 0%, transparent 60%)',
            }}
          />
        </div>
      )}

      {tag && (
        <div className={`flex items-center gap-3 mb-3 ${centered ? 'justify-center' : ''}`}>
          <div className="h-px w-6" style={{ backgroundColor: 'oklch(var(--dusty-mauve))' }} />
          <span className="font-script text-lg" style={{ color: 'oklch(var(--warm-rose))' }}>
            {tag}
          </span>
          <div className="h-px w-6" style={{ backgroundColor: 'oklch(var(--dusty-mauve))' }} />
        </div>
      )}

      <h2 className="section-heading mb-3">
        {title}{' '}
        {titleHighlight && (
          <span className="italic" style={{ color: 'oklch(var(--warm-rose))' }}>
            {titleHighlight}
          </span>
        )}
      </h2>

      {description && (
        <p
          className="font-body text-base md:text-lg max-w-xl mx-auto leading-relaxed"
          style={{ color: 'oklch(var(--muted-foreground))' }}
        >
          {description}
        </p>
      )}

      {/* Decorative divider */}
      <div className={`flex items-center gap-3 mt-6 ${centered ? 'justify-center' : ''}`}>
        <div className="h-px w-12" style={{ backgroundColor: 'oklch(var(--dusty-mauve) / 0.4)' }} />
        <span style={{ color: 'oklch(var(--warm-rose))' }}>♥</span>
        <div className="h-px w-12" style={{ backgroundColor: 'oklch(var(--dusty-mauve) / 0.4)' }} />
      </div>
    </div>
  );
}
