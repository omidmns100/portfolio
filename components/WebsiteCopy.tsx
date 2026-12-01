import type { CopyBlock, CopyTopic } from "../lib/site-copy";

export function CopyBlocks({ blocks }: { blocks: CopyBlock[] }) {
  return <>{blocks.map((block, index) => {
    if (block.kind === "list") {
      return <ul key={index} className="website-copy-list">{block.items.map(item => <li key={item}>{item}</li>)}</ul>;
    }
    if (block.kind === "signature") {
      return <p key={index} className="website-copy-signature"><strong>{block.text}</strong></p>;
    }
    return <p key={index}>{block.text}</p>;
  })}</>;
}

export function CopyArticle({ topic }: { topic: CopyTopic }) {
  return <article><h2>{topic.title}</h2><CopyBlocks blocks={topic.blocks} /></article>;
}
