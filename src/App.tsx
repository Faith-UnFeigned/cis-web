import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { Route, Routes, useMatch } from "react-router-dom";

import "./App.css";
import SongPage from "./Pages/SongPage/SongPage";
import { ColorModeProvider, useColorMode } from "./Context/ColorMode";
import { HymnalsConfigProvider } from "./Context/HymnalsConfig";
import { MobileAppBanner } from "./Components/MobileAppBanner/MobileAppBanner";
import { Homepage } from "./Pages/Homepage/Homepage";
import SupportPage from "./Pages/Support/Support";
import InfoPage from "./Pages/Info/Info";
import NotFound from "./Pages/NotFound/NotFound";
import PrivacyPolicy from "./Pages/PrivacyPolicy/PrivacyPolicy";

function AppWithColorModeProvider() {
  return (
    <ColorModeProvider>
      <HymnalsConfigProvider>
        <App />
      </HymnalsConfigProvider>
    </ColorModeProvider>
  );
}

function App() {
  const { colorMode } = useColorMode();
  const isSongPage = Boolean(useMatch("/songs/:language/:key/:number"));

  return (
    <MantineProvider
      forceColorScheme={colorMode}
      theme={{ primaryColor: "green" }}
    >
      {!isSongPage && <MobileAppBanner />}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/songs/:language/:key/:number" element={<SongPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MantineProvider>
  );
}

export default AppWithColorModeProvider;
