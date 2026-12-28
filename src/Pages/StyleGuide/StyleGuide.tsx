import { useState, type ReactNode } from "react";
import { IconAlignCenter, IconAlignLeft, IconAlignRight, IconLink, IconMaximize, IconX } from "@tabler/icons-react";
import { useDocumentTitle } from "@mantine/hooks";

import styles from "./StyleGuide.module.scss";
import { Button } from "../../Components/Button/Button";
import { DotArt } from "../../Components/DotArt/DotArt";
import { Dropdown } from "../../Components/Dropdown/Dropdown";
import { HymnalCover } from "../../Components/HymnalCover/HymnalCover";
import { IconButton } from "../../Components/IconButton/IconButton";
import { Container, PageLayout } from "../../Components/PageLayout/PageLayout";
import { PanelSection, PopoverPanel } from "../../Components/PopoverPanel/PopoverPanel";
import { Quiet } from "../../Components/Quiet/Quiet";
import { SearchField } from "../../Components/SearchField/SearchField";
import { SegmentedControl } from "../../Components/SegmentedControl/SegmentedControl";
import { Skeleton } from "../../Components/Skeleton/Skeleton";
import { StageBackdrop } from "../../Components/StageBackdrop/StageBackdrop";
import { TextSizeStepper } from "../../Components/TextSizeStepper/TextSizeStepper";
import { STAGE_THEMES } from "../../styles/stageThemes";
import { READING_TYPEFACES, STAGE_TYPEFACES } from "../../styles/typefaces";
import { READING_SIZES } from "../../utils/useReadingSettings";

const COLORS = [
  "page",
  "card",
  "raised",
  "text",
  "text-secondary",
  "text-muted",
  "line",
  "primary",
  "on-primary",
  "dots",
];

const TYPE_SIZES = [
  "display",
  "title",
  "heading",
  "subheading",
  "card-title",
  "lead",
  "body",
  "label",
  "small",
];

const ART = ["stars", "frame", "staff", "waves"] as const;

type Alignment = "left" | "center" | "right";

/** Every token and shared component on one page. Development only: /style-guide */
export default function StyleGuide() {
  useDocumentTitle("Style guide | Christ in Song");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("number");
  const [alignment, setAlignment] = useState<Alignment>("left");
  const [size, setSize] = useState(1);
  const [typeface, setTypeface] = useState(READING_TYPEFACES[0].id);

  return (
    <PageLayout>
      <Container as="main" className={styles.guide}>
        <h1>
          Style guide <Quiet block>for Christ in Song.</Quiet>
        </h1>

        <Section title="Colors">
          <div className={styles.swatches}>
            {COLORS.map((name) => (
              <div key={name}>
                <span style={{ background: `var(--cis-${name})` }} />
                <code>--cis-{name}</code>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Type">
          {TYPE_SIZES.map((name) => (
            <p key={name} style={{ fontSize: `var(--cis-text-${name})`, fontWeight: 700 }}>
              Sing together <small>--cis-text-{name}</small>
            </p>
          ))}
        </Section>

        <Section title="Lyric typefaces">
          {[...STAGE_TYPEFACES.slice(0, 1), ...READING_TYPEFACES].map((face) => (
            <p key={face.id} style={{ fontFamily: face.family, fontWeight: face.weight, fontSize: 27 * face.scale }}>
              {face.name}: Ndi a Mu tenda, ɔdɔ, ḓivha
            </p>
          ))}
        </Section>

        <Section title="Button and IconButton">
          <div className={styles.row}>
            <Button>Primary</Button>
            <Button variant="soft" icon={<IconLink size={18} stroke={1.8} />}>
              Soft
            </Button>
            <Button size="small">Small</Button>
            <Button size="large">Large</Button>
            <Button disabled>Disabled</Button>
            <IconButton label="Soft icon button">
              <IconX size={20} stroke={1.8} />
            </IconButton>
            <IconButton label="Plain icon button" variant="plain">
              <IconX size={20} stroke={1.8} />
            </IconButton>
          </div>
        </Section>

        <Section title="Fields and controls">
          <div className={styles.columns}>
            <SearchField label="Search hymns" placeholder="Number, title, or lyric" value={query} onChange={setQuery} />
            <SegmentedControl
              label="Strong"
              value={sort}
              onChange={setSort}
              options={[
                { value: "number", label: "Strong" },
                { value: "title", label: "A to Z" },
              ]}
            />
            <SegmentedControl
              label="Subtle"
              variant="subtle"
              value={sort}
              onChange={setSort}
              options={[
                { value: "number", label: "Subtle" },
                { value: "title", label: "A to Z" },
              ]}
            />
          </div>
        </Section>

        <Section title="PopoverPanel, Dropdown and TextSizeStepper">
          <PopoverPanel label="Example" style={{ position: "relative", zIndex: 1 }}>
            <PanelSection title="Typeface">
              <Dropdown
                label="Typeface"
                value={typeface}
                onChange={setTypeface}
                options={READING_TYPEFACES.map(({ id, name, family }) => ({ value: id, label: name, fontFamily: family }))}
              />
            </PanelSection>
            <PanelSection title="Text size">
              <TextSizeStepper steps={READING_SIZES} value={size} onChange={setSize} />
            </PanelSection>
            <PanelSection title="Alignment">
              <SegmentedControl
                label="Alignment"
                value={alignment}
                onChange={setAlignment}
                options={[
                  { value: "left", label: <IconAlignLeft size={22} />, ariaLabel: "Left" },
                  { value: "center", label: <IconAlignCenter size={22} />, ariaLabel: "Center" },
                  { value: "right", label: <IconAlignRight size={22} />, ariaLabel: "Right" },
                ]}
              />
            </PanelSection>
          </PopoverPanel>
        </Section>

        <Section title="HymnalCover">
          <div className={styles.row}>
            <HymnalCover hymnalKey="sdah" size="small" />
            <HymnalCover hymnalKey="shona" />
            <HymnalCover hymnalKey="ndebele" size="large" />
          </div>
        </Section>

        <Section title="Skeleton">
          <Skeleton label="Loading example" lines={["60%", "45%", "52%"]} />
        </Section>

        <Section title="Stage themes">
          <div className={styles.columns}>
            {STAGE_THEMES.map((theme) => (
              <div key={theme.id} className={styles.stage} style={{ background: theme.base }}>
                <StageBackdrop theme={theme} />
                <strong style={{ color: theme.accent }}>{theme.title}</strong>
                <Button variant="glass" size="small" icon={<IconMaximize size={18} stroke={1.8} />}>
                  Glass
                </Button>
              </div>
            ))}
          </div>
        </Section>

        <Section title="DotArt">
          <div className={styles.columns}>
            {ART.map((name) => (
              <div key={name} className={styles.art}>
                <DotArt name={name} />
                <code>{name}</code>
              </div>
            ))}
          </div>
        </Section>
      </Container>
    </PageLayout>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
