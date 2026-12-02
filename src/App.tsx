import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

const HOME_PATHS = new Set(["/", "/index.html"]);

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  return HOME_PATHS.has(path) ? <Home /> : <NotFound />;
}
