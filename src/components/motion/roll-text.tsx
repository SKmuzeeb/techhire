/** Letters roll like a counter when the line arrives, and again on hover. Screen readers get the plain text. */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll" data-reveal>
      <span className="sr">{children}</span>
      <span aria-hidden="true">
        {children.split(" ").map((word, w, words) => {
          const start = words.slice(0, w).join(" ").length;
          return (
            <span className="roll-word" key={w}>
              {Array.from(word).map((letter, i) => (
                <span className="roll-letter" key={i} style={{ "--i": start + i } as React.CSSProperties} data-letter={letter}>{letter}</span>
              ))}
            </span>
          );
        })}
      </span>
    </span>
  );
}

/** Each word rises out of its own line. */
export function RiseText({ children }: { children: string }) {
  return (
    <span className="rise" data-reveal>
      {children.split(" ").map((word, i) => (
        <span key={i}><span style={{ "--i": i } as React.CSSProperties}>{word}</span>{" "}</span>
      ))}
    </span>
  );
}
