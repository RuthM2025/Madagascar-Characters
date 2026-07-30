import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders the page heading", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Madagascar Characters" }),
    ).toBeInTheDocument();
  });

  it("renders one image per character", () => {
    render(<App />);
    const names = ["Alex", "Gloria", "King Julien", "Marty", "Melman", "Penguin"];
    names.forEach((name) => {
      expect(screen.getByRole("img", { name })).toBeInTheDocument();
    });
    expect(screen.getAllByRole("img")).toHaveLength(names.length);
  });
});
