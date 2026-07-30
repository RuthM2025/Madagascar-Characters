import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Image from "./Image";

describe("Image", () => {
  it("renders with the given src, alt, and width", () => {
    render(<Image src="/alex.jpeg" alt="Alex" width={220} />);
    const img = screen.getByRole("img", { name: "Alex" });
    expect(img).toHaveAttribute("src", "/alex.jpeg");
    expect(img).toHaveAttribute("width", "220");
  });

  it("falls back to default alt text when none is provided", () => {
    render(<Image src="/mystery.jpeg" width={100} />);
    expect(screen.getByRole("img", { name: "Cartoon image" })).toBeInTheDocument();
  });

  it("applies the top-aligned class when topAligned is true", () => {
    render(<Image src="/gloria.jpeg" alt="Gloria" width={220} topAligned />);
    expect(screen.getByRole("img", { name: "Gloria" })).toHaveClass(
      "cartoon-image",
      "cartoon-image--top",
    );
  });

  it("omits the top-aligned class by default", () => {
    render(<Image src="/marty.jpeg" alt="Marty" width={220} />);
    const img = screen.getByRole("img", { name: "Marty" });
    expect(img).toHaveClass("cartoon-image");
    expect(img).not.toHaveClass("cartoon-image--top");
  });
});
