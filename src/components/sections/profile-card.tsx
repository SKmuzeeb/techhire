type ProfileCardProps = {
  name: string;
  initials: string;
  role: string;
  expertise: string;
  accent: string;
  index: number;
};

export function ProfileCard({ name, initials, role, expertise, accent, index }: ProfileCardProps) {
  return (
    <article className="profile-card" style={{ "--profile-accent": accent } as React.CSSProperties}>
      <div className="profile-portrait" aria-label={`Creative profile placeholder for ${name}`}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <b>{initials}</b>
        <div className="profile-rings" />
      </div>
      <div className="profile-info">
        <p>{role}</p>
        <h3>{name}</h3>
        <span>{expertise}</span>
      </div>
    </article>
  );
}
