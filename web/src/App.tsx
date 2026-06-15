import {
  FileStack,
  ImagePlus,
  Info,
  Minimize2,
  RotateCw,
  Scissors,
  TextCursorInput,
} from "lucide-react";
import { Link, Navigate, Route, Routes } from "react-router-dom";

const tools = [
  { name: "Merge PDFs", path: "/merge", icon: FileStack, status: "Planned" },
  { name: "Split PDF", path: "/split", icon: Scissors, status: "Planned" },
  { name: "Extract Pages", path: "/extract-pages", icon: FileStack, status: "Planned" },
  { name: "Rotate Pages", path: "/rotate", icon: RotateCw, status: "Planned" },
  { name: "Compress PDF", path: "/compress", icon: Minimize2, status: "Planned" },
  { name: "Images to PDF", path: "/images-to-pdf", icon: ImagePlus, status: "Planned" },
  { name: "Extract Text", path: "/extract-text", icon: TextCursorInput, status: "Planned" },
  { name: "PDF Metadata", path: "/metadata", icon: Info, status: "Planned" },
];

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      {tools.map((tool) => (
        <Route key={tool.path} path={tool.path} element={<ToolPlaceholder name={tool.name} />} />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function Dashboard() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">xpdf</p>
          <h1>PDF tools dashboard</h1>
        </div>
        <a className="api-link" href={`${apiBaseUrl}/docs`}>
          API docs
        </a>
      </header>

      <section className="tool-grid" aria-label="Available PDF tools">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link className="tool-card" to={tool.path} key={tool.path}>
              <span className="tool-icon" aria-hidden="true">
                <Icon size={22} strokeWidth={2} />
              </span>
              <span>
                <span className="tool-name">{tool.name}</span>
                <span className="tool-status">{tool.status}</span>
              </span>
            </Link>
          );
        })}
      </section>
    </main>
  );
}

function ToolPlaceholder({ name }: { name: string }) {
  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">xpdf</p>
          <h1>{name}</h1>
        </div>
        <Link className="api-link" to="/">
          Dashboard
        </Link>
      </header>
    </main>
  );
}
