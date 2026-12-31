import { lazy, Suspense } from "react";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { Navigate, Route, Routes, useParams } from "react-router-dom";

import "./styles/tokens.css";
import "./App.css";
import SongPage from "./Pages/SongPage/SongPage";
import { ColorModeProvider, useColorMode } from "./Context/ColorMode";
import { HymnalsConfigProvider } from "./Context/HymnalsConfig";
import { getSongUrl } from "./data/hymnalsConfig";
import { MobileAppBanner } from "./Components/MobileAppBanner/MobileAppBanner";
import { Homepage } from "./Pages/Homepage/Homepage";
import Blog from "./Pages/Blog/Blog";
import BlogPost from "./Pages/Blog/BlogPost";
import SupportPage from "./Pages/Support/Support";
import NotFound from "./Pages/NotFound/NotFound";
import PrivacyPolicy from "./Pages/PrivacyPolicy/PrivacyPolicy";
import Terms from "./Pages/Terms/Terms";

// The living style guide. It isn't part of the production build.
const StyleGuide = import.meta.env.DEV ? lazy(() => import("./Pages/StyleGuide/StyleGuide")) : null;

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

  return (
    <MantineProvider forceColorScheme={colorMode}>
      <MobileAppBanner />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/songs/:key/:number" element={<SongPage />} />
        <Route path="/songs/:folder/:key/:number" element={<LegacySongRedirect />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/support" element={<SupportPage />} />
        {/* The info page is gone, but people may have saved its address. */}
        <Route path="/info" element={<Navigate replace to="/" />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        {StyleGuide && (
          <Route
            path="/style-guide"
            element={
              <Suspense>
                <StyleGuide />
              </Suspense>
            }
          />
        )}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MantineProvider>
  );
}

export default AppWithColorModeProvider;
