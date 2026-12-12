import { useEffect, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { CatalogFX, examples } from "./examples";
import { EvaThemeProvider, type EvaTheme } from "./upstream/theme";
import "./upstream/styles";
import "../themes/evangelion.css";
import "./catalog.css";
import "../components/site-nav.css";
import "../components/layout.css";
import "../themes/evangelion-controls.js";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-eva-theme", "data-eva-fx"],
  });
  return () => observer.disconnect();
}

function getTheme(): EvaTheme {
  const theme = document.documentElement.dataset.evaTheme;
  return theme === "modern" || theme === "mono" ? theme : "original";
}

function Catalog() {
  const theme = useSyncExternalStore(subscribe, getTheme);
  const effects = useSyncExternalStore(subscribe, () => document.documentElement.dataset.evaFx === "on");
  const [selected, setSelected] = useState<(typeof examples)[number][0]>("stat-tile");
  const Demo = examples.find(([name]) => name === selected)![1];

  useEffect(() => {
    document.dispatchEvent(new Event("evangelion:controls-ready"));
  }, []);

  return (
    <EvaThemeProvider value={theme}>
      <main className="eu-shell eva-catalog kl-frame" data-theme={theme} data-fui={theme === "original" ? undefined : ""} data-halation={effects ? "on" : "off"}>
        <header className="kl-header">
          <span className="kl-brand">Kiefer Land Design System</span>
          <div className="eva-preferences" role="group" aria-label="Appearance settings">
            <label>
              Theme
              <select data-eva-theme-control="" defaultValue="original">
                <option value="original">Original</option>
                <option value="modern">Modern</option>
                <option value="mono">Mono</option>
              </select>
            </label>
            <label><input type="checkbox" data-eva-fx-control="" defaultChecked /> FX</label>
          </div>
        </header>
        <h1>Evangelion UI</h1>
        <div className="eva-catalog__workspace">
          <nav aria-label="Component catalog">
            <ul className="eva-catalog__index">
              {examples.map(([name]) => (
                <li key={name}>
                  <button type="button" aria-pressed={name === selected} onClick={() => setSelected(name)}>
                    {name.replaceAll("-", " ")}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <section className="eva-instrument eva-catalog__demo" aria-labelledby="demo-title">
            <h2 id="demo-title">{selected.replaceAll("-", " ")}</h2>
            <p>Sample data</p>
            <CatalogFX.Provider value={effects}><Demo key={selected} /></CatalogFX.Provider>
            <p><a href={`https://www.ff.bio/ui/evangelion/components/${selected}`}>Component documentation</a></p>
          </section>
        </div>
        <footer className="kl-footer">
          <nav className="kl-project-nav" aria-label="Kiefer Land sites"><ul>
            <li><a href="https://kieferland.dev/">Hub</a></li>
            <li><a href="https://consulting.kieferland.dev/">Consulting</a></li>
            <li><a href="https://blog.kieferland.dev/">Writing</a></li>
            <li><a href="https://resume.kieferland.dev/">Resume</a></li>
            <li><a href="https://news.kieferland.dev/">News</a></li>
            <li><a href="https://japannews.kieferland.dev/">Japan News</a></li>
            <li><a href="https://learn.kieferland.dev/">AI Security Workbench</a></li>
          </ul></nav>
        </footer>
      </main>
    </EvaThemeProvider>
  );
}

createRoot(document.getElementById("catalog")!).render(<Catalog />);
