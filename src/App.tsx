import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { Navigate, Route, Routes, useMatch, useParams } from "react-router-dom";

import "./App.css";
import SongPage from "./Pages/SongPage/SongPage";
import { ColorModeProvider, useColorMode } from "./Context/ColorMode";
import { HymnalsConfigProvider } from "./Context/HymnalsConfig";
import { getSongUrl } from "./data/hymnalsConfig";
import { MobileAppBanner } from "./Components/MobileAppBanner/MobileAppBanner";
import { Homepage } from "./Pages/Homepage/Homepage";
import SupportPage from "./Pages/Support/Support";
import InfoPage from "./Pages/Info/Info";
import NotFound from "./Pages/NotFound/NotFound";
import PrivacyPolicy from "./Pages/PrivacyPolicy/PrivacyPolicy";
import Terms from "./Pages/Terms/Terms";

function AppWithColorModeProvider() {
  return (
    <ColorModeProvider>
      <HymnalsConfigProvider>
        <App />
      </HymnalsConfigProvider>
    </ColorModeProvider>
  );
}

/** Hymn URLs used to include the hymnal's folder, e.g. `/songs/kikuyu/gikuyu/1`. */
function LegacySongRedirect() {
  const { key = "", number = "" } = useParams();
  return <Navigate replace to={getSongUrl(key, number)} />;
}

function App() {
  const { colorMode } = useColorMode();
  const isSongPage = Boolean(useMatch("/songs/:key/:number"));

  return (
    <MantineProvider
      forceColorScheme={colorMode}
      theme={{ primaryColor: "green" }}
    >
      {!isSongPage && <MobileAppBanner />}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/songs/:key/:number" element={<SongPage />} />
        <Route path="/songs/:folder/:key/:number" element={<LegacySongRedirect />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MantineProvider>
  );
}

export default AppWithColorModeProvider;
