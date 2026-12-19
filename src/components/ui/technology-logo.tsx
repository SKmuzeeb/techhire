type TechnologyLogoProps = {
  name: string;
  abbreviation: string;
};

export function TechnologyLogo({
  name,
  abbreviation,
}: TechnologyLogoProps) {
  return (
    <div className="technology-logo" title={name}>
      <span>{abbreviation}</span>
      <p>{name}</p>
    </div>
  );
}
