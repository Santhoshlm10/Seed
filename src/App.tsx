import { useEffect, useState } from "react";
import Seed from "./components/Seed";
import Welcome from "./components/welcome/Welcome";
import { IS_EXTENSION } from "./platform";

const PLAYGROUND_HASH = "#/playground";

// The website opens on a welcome page; "#/playground" shows the app itself.
// The extension always opens straight into the app.
function useIsPlayground() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash === PLAYGROUND_HASH;
}

function App() {
  const isPlayground = useIsPlayground();

  if (!IS_EXTENSION && !isPlayground) {
    return <Welcome onOpenPlayground={() => (window.location.hash = PLAYGROUND_HASH)} />;
  }

  return (
    <div className="w-full h-full">
      <Seed onHome={IS_EXTENSION ? undefined : () => (window.location.hash = "")} />
    </div>
  );
}

export default App;
