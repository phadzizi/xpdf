import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { App } from "./App";

describe("App", () => {
  it("renders the dashboard and planned tools", () => {
    render(
      <MemoryRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: /pdf tools dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /merge pdfs planned/i })).toHaveAttribute(
      "href",
      "/merge",
    );
    expect(screen.getByRole("link", { name: /pdf metadata planned/i })).toHaveAttribute(
      "href",
      "/metadata",
    );
  });
});
