import Section from "../../components/section.tsx";
import styles from "./DeleteAccountPage.module.css";
import {
  ContentBlock,
  PAGE_INTRO,
  PAGE_SECTIONS,
  PAGE_TITLE,
  SUPPORT_EMAIL,
} from "./content.ts";

// Splits a text into plain parts, the support address (a mail link) and the
// open items "[[TO CONFIRM: ...]]" (highlighted).
const MARKED_PARTS = /(\[\[TO CONFIRM: [^\]]*\]\]|support@scubaseasons\.com)/;

function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(MARKED_PARTS).map((part, index) => {
        if (part === SUPPORT_EMAIL) {
          return (
            <a key={index} href={`mailto:${SUPPORT_EMAIL}`} className={styles.link}>
              {part}
            </a>
          );
        }
        if (part.startsWith("[[TO CONFIRM:")) {
          return (
            <mark key={index} className={styles.toConfirm}>
              {part}
            </mark>
          );
        }
        return part;
      })}
    </>
  );
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.kind) {
    case "subheading":
      return <h3 className={styles.subheading}>{block.text}</h3>;
    case "steps":
      return (
        <ol className={styles.list}>
          {block.items.map((item, index) => (
            <li key={index}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case "list":
      return (
        <ul className={styles.list}>
          {block.items.map((item, index) => (
            <li key={index}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p className={styles.paragraph}>
          <RichText text={block.text} />
        </p>
      );
  }
}

export default function DeleteAccountPage() {
  return (
    <div className={styles.page}>
      <div className={styles.headerBackground} />
      <Section>
        <div className={styles.header}>
          <h1>{PAGE_TITLE}</h1>
          {PAGE_INTRO.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      </Section>

      <Section>
        <div className={styles.content}>
          {PAGE_SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className={styles.card}>
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              {section.blocks.map((block, index) => (
                <Block key={index} block={block} />
              ))}
            </section>
          ))}
        </div>
      </Section>
    </div>
  );
}
