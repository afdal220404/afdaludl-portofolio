export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = "lime",
}) {
  return (
    <div className={`section-heading tone-${tone}`}>
      <div className="eyebrow">
        <span>{index}</span>
        <i />
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
