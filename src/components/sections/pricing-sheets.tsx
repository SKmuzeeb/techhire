/** Small sheets, one for each page you get, so the size of each website can be seen at once. */
export function PageSheets({ count, total = 12 }: { count: number | null; total?: number }) {
  return (
    <span className="sheets" aria-hidden="true" data-open={count === null}>
      {Array.from({ length: total }, (_, index) => <i key={index} data-on={count === null || index < count} />)}
    </span>
  );
}
