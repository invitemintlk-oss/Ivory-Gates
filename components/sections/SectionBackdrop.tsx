type SectionBackdropProps = {
  /** Image path inside /public (spaces are fine) */
  src: string;
  /** Strength of the cream veil laid over the image, 0–1 */
  veil?: number;
  position?: string;
  className?: string;
};

/**
 * Full-bleed photographic backdrop with a soft cream veil so text stays legible.
 * Place as the first child of a `relative overflow-hidden` section.
 */
export default function SectionBackdrop({
  src,
  veil = 0.55,
  position = 'center',
  className = '',
}: SectionBackdropProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{ backgroundImage: `url("${encodeURI(src)}")`, backgroundPosition: position }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(253,251,247,${veil + 0.2}) 0%, rgba(253,251,247,${veil}) 18%, rgba(253,251,247,${veil}) 82%, rgba(253,251,247,${veil + 0.2}) 100%)`,
        }}
      />
    </div>
  );
}
