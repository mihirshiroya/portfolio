import { useState } from "react";
import "./keyword-bands.css";

function shuffle(words: string[]) {
  const result = [...words];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function Band({ words }: { words: string[] }) {
  const [order] = useState(() => shuffle(words));
  const tickets = order.map((word, i) => (
    <span className="band-ticket" key={word}>
      <small>MS / 0{i + 1}</small>
      <strong>{word}</strong>
      {i % 2 ? <i className="band-code" /> : <b>✳</b>}
    </span>
  ));

  return (
    <div className="keyword-band">
      <div className="band-track">
        <div>{tickets}</div>
        <div>{tickets}</div>
      </div>
    </div>
  );
}

export default function KeywordBands() {
  return (
    <div className="keyword-bands" aria-hidden="true">
      <Band words={["TypeScript", "React", "Kotlin", "Node.js", "Next.js", "Figma", "Tailwind", "Redux"]} />
      <Band words={["Full Stack", "Motion", "Open Source", "Build", "Design", "Creative Code", "Prototype", "Ship"]} />
    </div>
  );
}
