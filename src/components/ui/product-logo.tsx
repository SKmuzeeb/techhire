import type { Project } from "@/data/projects";

const bars = [1.6, 1.6, 5, 8, 6, 11, 15, 19, 13, 24, 30, 21, 26, 17, 22, 13, 9, 11, 5, 1.6, 1.6];

const logos: Record<Project["slug"], { background: string; mark: React.ReactNode }> = {
  hiretarget: {
    background: "#e3e1fb",
    // Drawn on its original 512 x 512 sheet.
    mark: (
      <g transform="translate(200 150) scale(0.72) translate(-253 -236)">
        <g fill="#7b76ee">
          <path d="M88 58H173V420H73V73Q73 58 88 58Z" />
          <path d="M172 229H173C241 256 324 271 402 213C414 204 424 211 424 226V292C350 333 258 354 173 317H172Z" />
          <path d="M325 263H424V420H325Z" />
        </g>
        <circle cx="361.5" cy="125.5" r="72.5" fill="#f37046" />
      </g>
    ),
  },
  hita: {
    background: "#b5a3e6",
    mark: (
      <g transform="translate(200 150) scale(0.66) translate(-320 -278)">
        {[212, 428].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="190" rx="82" ry="104" fill="#fff" />
            <ellipse cx={x + 4} cy="200" rx="47" ry="58" fill="#1c1840" />
            <ellipse cx={x - 12} cy="178" rx="16" ry="18" fill="#fff" />
          </g>
        ))}
        <clipPath id="hita-mouth"><path d="M190 356C260 374 380 374 450 356C430 500 210 500 190 356Z" /></clipPath>
        <g clipPath="url(#hita-mouth)">
          <rect x="180" y="340" width="280" height="140" fill="#1c1840" />
          <ellipse cx="320" cy="482" rx="70" ry="44" fill="#f08aa8" />
        </g>
      </g>
    ),
  },
  hirenzo: {
    background: "#141414",
    mark: bars.map((height, i) => <rect key={i} x={24 + i * 17.1} y={150 - height * 3.9} width="10.4" height={height * 7.8} rx="1.5" fill="#fff" />),
  },
};

/** A product's logo filling its card, on its own colour. */
export function ProductLogo({ slug }: { slug: Project["slug"] }) {
  const { background, mark } = logos[slug];
  return <svg className="product-logo" viewBox="0 0 400 300" aria-hidden="true" style={{ background }}>{mark}</svg>;
}
