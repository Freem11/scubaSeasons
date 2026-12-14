import { ReactNode } from "react";

import Section from "../../components/section.tsx";
import styles from "./LegalDocument.module.css";

// Shows a legal text (privacy policy, terms of service).
// The text lives in a content file; this component holds the layout only.
// Supported text format (a small subset of Markdown):
//   "# "        document title (first line)
//   "## "       section heading
//   "- "        list item, "  - " list item of the second level
//   "**text**"  bold text
//   "[[TO CONFIRM: text]]"  open item, shown highlighted
//   web addresses and e-mail addresses become links

interface ListItem {
  text: string;
  children: string[];
}

type Block =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: ListItem[] };

interface ParsedDocument {
  title: string;
  blocks: Block[];
}

const INLINE_TOKENS =
  /(\*\*.+?\*\*|\[\[TO CONFIRM:.+?\]\]|https?:\/\/[^\s)]*[^\s).,;:]|[\w.+-]+@[\w-]+\.[\w.]*\w)/g;

function parseDocument(text: string): ParsedDocument {
  let title = "";
  const blocks: Block[] = [];
  let openList: ListItem[] | null = null;

  text.split("\n").forEach((line) => {
    if (line.startsWith("  - ") && openList && openList.length > 0) {
      openList[openList.length - 1].children.push(line.slice(4));
      return;
    }
    if (line.startsWith("- ")) {
      if (!openList) {
        openList = [];
        blocks.push({ kind: "list", items: openList });
      }
      openList.push({ text: line.slice(2), children: [] });
      return;
    }

    openList = null;

    if (line.trim() === "") {
      return;
    }
    if (line.startsWith("# ") && title === "") {
      title = line.slice(2);
      return;
    }
    if (line.startsWith("## ")) {
      blocks.push({ kind: "heading", text: line.slice(3) });
      return;
    }
    blocks.push({ kind: "paragraph", text: line });
  });

  return { title, blocks };
}

function renderInline(text: string): ReactNode[] {
  // split() with a capture group: the odd entries are the tokens.
  return text.split(INLINE_TOKENS).map((part, index) => {
    if (index % 2 === 0) {
      return part;
    }
    if (part.startsWith("**")) {
      return <strong key={index}>{renderInline(part.slice(2, -2))}</strong>;
    }
    if (part.startsWith("[[")) {
      return (
        <mark key={index} className={styles.toConfirm}>
          {part}
        </mark>
      );
    }
    if (part.startsWith("http")) {
      return (
        <a key={index} href={part} className={styles.legalLink}>
          {part}
        </a>
      );
    }
    return (
      <a key={index} href={`mailto:${part}`} className={styles.legalLink}>
        {part}
      </a>
    );
  });
}

interface LegalDocumentProps {
  text: string;
}

export default function LegalDocument({ text }: LegalDocumentProps) {
  const { title, blocks } = parseDocument(text);

  return (
    <div className={styles.legalPage}>
      <div className={styles.headerBackground} />
      <Section>
        <div className={styles.legalHeader}>
          <h1>{title}</h1>
        </div>
      </Section>

      <Section>
        <div className={styles.legalContent}>
          {blocks.map((block, index) => {
            if (block.kind === "heading") {
              return <h2 key={index}>{renderInline(block.text)}</h2>;
            }
            if (block.kind === "paragraph") {
              return <p key={index}>{renderInline(block.text)}</p>;
            }
            return (
              <ul key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    {renderInline(item.text)}
                    {item.children.length > 0 && (
                      <ul>
                        {item.children.map((child, childIndex) => (
                          <li key={childIndex}>{renderInline(child)}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
