import { useState } from "react";
import {
  Tooltip,
  ActionIcon,
  Modal,
  TextInput,
  List,
  NavLink,
  ScrollArea,
  Space,
} from "@mantine/core";
import { IconLanguage } from "@tabler/icons-react";
import { Link, useParams } from "react-router-dom";
import { useDisclosure, useLocalStorage } from "@mantine/hooks";

import { HymnalsStatus } from "../../../Components/HymnalsStatus/HymnalsStatus";
import { describeHymnal, getSongUrl, PREFERRED_HYMNAL_STORAGE_KEY } from "../../../data/hymnalsConfig";
import { useHymnalsConfig } from "../../../Context/HymnalsConfig";

export function LanguageSelector({
  selectedItem,
}: {
  selectedItem: number | null;
}) {
  const [opened, { open, close }] = useDisclosure(false);
  const [filterText, setFilterText] = useState("");
  const [, setPreferredHymnal] = useLocalStorage<string>({
    key: PREFERRED_HYMNAL_STORAGE_KEY,
    defaultValue: "",
  });
  const { key } = useParams();
  const { hymnals, findHymnal } = useHymnalsConfig();
  const selectedHymnalKey = findHymnal(key)?.key;

  const searchText = filterText.trim().toLowerCase();
  const filteredHymnals = hymnals.filter(
    (hymnal) =>
      hymnal.title.toLowerCase().includes(searchText) ||
      hymnal.language.toLowerCase().includes(searchText),
  );

  return (
    <>
      <Tooltip label="Change hymnal language">
        <ActionIcon
          aria-label="Change hymnal language"
          size={35}
          variant="default"
          onClick={open}
        >
          <IconLanguage />
        </ActionIcon>
      </Tooltip>

      <Modal
        opened={opened}
        onClose={close}
        title="Choose a hymnal"
        centered
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
        style={{ overflow: "hidden" }}
      >
        <TextInput
          type="search"
          placeholder="Search hymnals"
          onInput={(e) => setFilterText((e.target as HTMLInputElement).value)}
          data-autofocus
        />
        <Space style={{ height: "0.7em" }} />
        <ScrollArea.Autosize mah="calc(100vh - 220px)" offsetScrollbars>
          <HymnalsStatus />
          <List listStyleType="none">
            {[...filteredHymnals]
              .sort((a, b) => (a.title < b.title ? -1 : 1))
              .map((value) => (
                <Link
                  key={value.key}
                  to={getSongUrl(value.key, selectedItem || 1)}
                  onClick={() => {
                    setPreferredHymnal(value.key);
                    close();
                  }}
                >
                  <NavLink
                    active={value.key === selectedHymnalKey}
                    label={value.title}
                    description={describeHymnal(value)}
                  />
                </Link>
              ))}
          </List>
        </ScrollArea.Autosize>
      </Modal>
    </>
  );
}
