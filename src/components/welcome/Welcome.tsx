import { useTheme } from "../../ThemeProvider";
import { Moon, Sun } from "../ui/Icons";
import { CHROME_WEB_STORE_URL } from "../../platform";

interface WelcomeProps {
  onOpenPlayground: () => void;
}

const features = [
  {
    title: "100% offline",
    body: "No servers, no API calls. Data is generated locally in your browser with Web Workers.",
  },
  {
    title: "Millions of rows",
    body: "Pick from hundreds of faker.js formats and export huge datasets as JSON, CSV, SQL or Excel.",
  },
  {
    title: "Shareable schemas",
    body: "Import and export schemas as JSON so your whole team generates the same test data.",
  },
  {
    title: "Form injection",
    body: "With the Chrome extension, fill forms on any page with realistic data in one click.",
  },
];

function Welcome({ onOpenPlayground }: WelcomeProps) {
  const { theme, setTheme, isDarkMode } = useTheme();
  const { bgPrimary, bgSecondary, borderColor, textPrimary, textSecondary, hoverBg } = theme;

  return (
    <div className={`w-full h-full overflow-y-auto ${bgPrimary} ${textPrimary}`}>
      {/* Top bar */}
      <div className={`flex items-center justify-between px-6 py-4 border-b ${borderColor}`}>
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="" className="w-7 h-7" />
          <span className="text-lg font-semibold">Seed</span>
        </div>
        <button
          onClick={setTheme}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          className={`${textSecondary} cursor-pointer hover:${textPrimary} transition-colors`}
        >
          {isDarkMode ? <Sun /> : <Moon />}
        </button>
      </div>

      {/* Hero */}
      <main className="max-w-3xl mx-auto px-6 pt-16 pb-12 text-center">
        <img src="/logo.svg" alt="Seed logo" className="w-20 h-20 mx-auto mb-6" />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Realistic test data, in seconds
        </h1>
        <p className={`text-lg ${textSecondary} max-w-xl mx-auto mb-10`}>
          Seed is an offline fake data generator for developers, QA engineers and designers.
          Build a schema, then generate and export as many rows as you need.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch justify-center gap-4">
          <div className="flex flex-col items-center gap-2 sm:w-64">
            <button
              onClick={onOpenPlayground}
              className="w-full px-6 py-3 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            >
              Go to playground
            </button>
            <p className={`text-xs ${textSecondary}`}>Data generation, right in your browser</p>
          </div>
          <div className="flex flex-col items-center gap-2 sm:w-64">
            <a
              href={CHROME_WEB_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full px-6 py-3 rounded-xl text-sm font-semibold border ${borderColor} ${hoverBg} transition-colors`}
            >
              Download extension
            </a>
            <p className={`text-xs ${textSecondary}`}>Data generation + form injection in Chrome</p>
          </div>
        </div>
      </main>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-6 pb-16 grid gap-4 sm:grid-cols-2">
        {features.map((f) => (
          <div key={f.title} className={`${bgSecondary} border ${borderColor} rounded-xl p-5 text-left`}>
            <h2 className="font-semibold mb-1">{f.title}</h2>
            <p className={`text-sm ${textSecondary}`}>{f.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Welcome;
