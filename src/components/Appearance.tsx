import { useEffect, useState } from "react";

const modes = {
  System: <path d="M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 16V6A1.5 1.5 0 0 1 4 4.5ZM8 21h8m-4-3.5V21" />,
  Light: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 1v2.5m0 17V23M1 12h2.5m17 0H23M4.2 4.2 6 6m12 12 1.8 1.8m0-15.6L18 6M6 18l-1.8 1.8" />
    </>
  ),
  Dark: <path d="M20.9 14A9.2 9.2 0 0 1 10 3.1 9.2 9.2 0 1 0 20.9 14Z" />,
};

export default function Appearance() {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    setSelected(document.documentElement.dataset.theme || "system");
    function sync(event: StorageEvent) {
      if (event.key === "portfolio-theme" || event.key === null) {
        setSelected(event.newValue === "light" || event.newValue === "dark" ? event.newValue : "system");
      }
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!selected) return;
    document.documentElement.dataset.theme = selected;
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((tag) => {
      const scheme = tag.dataset.scheme;
      tag.media = selected === "system"
        ? "(prefers-color-scheme: " + scheme + ")"
        : selected === scheme ? "all" : "not all";
    });
  }, [selected]);

  function change(value: string) {
    setSelected(value);
    try {
      localStorage.setItem("portfolio-theme", value);
    } catch {
      // The choice still applies in this tab.
    }
  }

  return (
    <fieldset className="appearance" aria-label="Appearance">
      {Object.entries(modes).map(([name, icon]) => {
        const value = name.toLowerCase();
        return (
          <label key={name} title={name} data-mode={value}>
            <input type="radio" name="appearance" value={value} aria-label={name}
              checked={(selected ?? "system") === value} onChange={() => change(value)} />
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {icon}
            </svg>
          </label>
        );
      })}
    </fieldset>
  );
}
