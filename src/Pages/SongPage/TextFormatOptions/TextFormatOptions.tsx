import { IconAlignCenter, IconAlignLeft, IconAlignRight } from "@tabler/icons-react";

import { Dropdown } from "../../../Components/Dropdown/Dropdown";
import { PanelSection } from "../../../Components/PopoverPanel/PopoverPanel";
import { SegmentedControl } from "../../../Components/SegmentedControl/SegmentedControl";
import { TextSizeStepper } from "../../../Components/TextSizeStepper/TextSizeStepper";
import { READING_TYPEFACES } from "../../../styles/typefaces";
import { READING_SIZES, type ReadingSettings } from "../../../utils/useReadingSettings";

/** Typeface, size and alignment of the lyrics. Goes inside a `PopoverPanel`. */
export function TextFormatOptions({ settings }: { settings: ReadingSettings }) {
  return (
    <>
      <PanelSection title="Typeface">
        <Dropdown
          label="Typeface"
          value={settings.typefaceId}
          onChange={settings.setTypefaceId}
          options={READING_TYPEFACES.map(({ id, name, family }) => ({
            value: id,
            label: name,
            fontFamily: family,
          }))}
        />
      </PanelSection>
      <PanelSection title="Text size">
        <TextSizeStepper steps={READING_SIZES} value={settings.size} onChange={settings.setSize} />
      </PanelSection>
      <PanelSection title="Alignment">
        <SegmentedControl
          label="Alignment"
          value={settings.alignment}
          onChange={settings.setAlignment}
          options={[
            { value: "left", label: <IconAlignLeft size={22} stroke={1.8} />, ariaLabel: "Left" },
            { value: "center", label: <IconAlignCenter size={22} stroke={1.8} />, ariaLabel: "Center" },
            { value: "right", label: <IconAlignRight size={22} stroke={1.8} />, ariaLabel: "Right" },
          ]}
        />
      </PanelSection>
    </>
  );
}
