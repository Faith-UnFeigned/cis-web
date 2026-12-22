import { useParams } from "react-router-dom";
import { useHymnalsConfig } from "../../../Context/HymnalsConfig";
import { DEFAULT_REFRAIN_LABEL } from "../../../data/hymnalsConfig";
import type { Hymn, HymnLyricBlock } from "../../../utils/types";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";

export function HymnContent({ hymn }: { hymn: Hymn }) {
  return (
    <div>
      <div
        style={{
          textAlign: "center",
          marginBottom: "2em",
        }}
      >
        <h1
          style={{
            fontSize: "1.6em",
            fontWeight: 700,
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          {`${hymn.number}. ${formatHymnTitle(hymn.title)}`}
        </h1>
      </div>
      {hymn.lyrics.map((block, position) => (
        <LyricBlock key={position} block={block} />
      ))}
    </div>
  );
}

function LyricBlock({ block }: { block: HymnLyricBlock }) {
  const { key } = useParams();
  const language = useHymnalsConfig().findHymnal(key);
  const isRefrain = block.type === "refrain";
  const refrainLabel = language?.refrainLabel ?? DEFAULT_REFRAIN_LABEL;
  const labelText = isRefrain
    ? refrainLabel
    : block.index
      ? `VERSE ${block.index}`
      : null;

  return (
    <div
      style={{
        marginBottom: "2em",
        ...(isRefrain && {
          fontStyle: "italic",
          borderLeft: "3px solid currentColor",
          paddingLeft: "0.75em",
        }),
      }}
    >
      {labelText && (
        <div
          style={{
            fontSize: "0.55em",
            fontWeight: 600,
            color: "var(--mantine-color-dimmed)",
            letterSpacing: "0.05em",
            marginBottom: "0.3em",
            fontStyle: "normal",
          }}
        >
          {labelText}
        </div>
      )}
      {block.lines.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
    </div>
  );
}
