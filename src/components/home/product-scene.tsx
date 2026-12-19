/** Three small living scenes, drawn in markup. They show what each product does; all content is sample data. */

const heights = [18, 34, 62, 40, 78, 52, 94, 60, 36, 70, 88, 46, 64, 30, 82, 56, 38, 72, 50, 90, 44, 66, 28, 58, 76, 40, 54, 22];

function Hirenzo() {
  return (
    <div className="ps ps-hirenzo">
      <p className="ps-ask">“How would you make this API more reliable?”</p>
      <div className="ps-wave">{heights.map((h, i) => <i key={i} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties} />)}</div>
      <p className="ps-proof"><mark>“I’d add a queue and retry with a delay”</mark><b>4.5</b></p>
      <p className="ps-person"><span>Advance</span><span>Hold</span><span>Reject</span></p>
    </div>
  );
}

function Hita() {
  return (
    <div className="ps ps-hita">
      <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="84" pathLength="100" /><circle cx="100" cy="100" r="84" pathLength="100" /></svg>
      <p className="ps-score"><b>82</b>Resume match</p>
      <ul>{["Role keywords found", "Results in numbers", "Add a project link"].map((text, i) => <li key={text} style={{ "--i": i } as React.CSSProperties}>{text}</li>)}</ul>
    </div>
  );
}

function HireTarget() {
  const left = [60, 150, 240, 330];
  const right = [40, 120, 200, 280, 350];
  const links = [[0, 1], [1, 0], [1, 3], [2, 2], [3, 4], [0, 2], [2, 4]];
  return (
    <div className="ps ps-hiretarget">
      <svg viewBox="0 0 900 390" preserveAspectRatio="xMidYMid meet">
        {links.map(([a, b], i) => (
          <path key={i} pathLength="1" style={{ "--i": i } as React.CSSProperties} d={`M250 ${left[a]}C430 ${left[a]} 470 ${right[b]} 650 ${right[b]}`} />
        ))}
        {["Backend role", "Design lead", "Data analyst", "Support team"].map((text, i) => (
          <g key={text} transform={`translate(40 ${left[i] - 26})`}><rect width="210" height="52" rx="10" /><text x="20" y="33">{text}</text></g>
        ))}
        {right.map((y, i) => (
          <g key={y} className="ps-who" transform={`translate(650 ${y - 24})`}><circle cx="24" cy="24" r="22" /><rect x="60" y="8" width={[130, 100, 150, 90, 120][i]} height="10" rx="5" /><rect x="60" y="28" width={[80, 60, 70, 100, 64][i]} height="8" rx="4" /></g>
        ))}
      </svg>
      <p><span>Companies</span><span>Candidates</span></p>
    </div>
  );
}

const scenes: Record<string, () => React.JSX.Element> = { hiretarget: HireTarget, hita: Hita, hirenzo: Hirenzo };

export function ProductScene({ slug }: { slug: string }) {
  const Scene = scenes[slug];
  return Scene ? <Scene /> : null;
}
