import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App Component", () => {
  it("renders all primary landing page sections", () => {
    render(<App />);

    // Brand and Hero
    expect(screen.getAllByText(/Wishboard/i).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/The Private, Disconnected Social Connection Board/i),
    ).toBeInTheDocument();

    // Interactive Demo Section
    expect(screen.getByText(/See Wishboard in Action/i)).toBeInTheDocument();

    // Live Demos Showcase
    expect(
      screen.getByText(/Experience Live Demonstrations/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Convention & Community Meetup/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Professional & Tech Unconference/i),
    ).toBeInTheDocument();

    // Feature Pillars
    expect(
      screen.getByText(/Built for Real-World Event Realities/i),
    ).toBeInTheDocument();

    // Deployment Guide
    expect(
      screen.getByText(/Host a Wishboard for Your Event/i),
    ).toBeInTheDocument();

    // Footer with Copyright
    expect(
      screen.getByText(/Wishboard Project\. All Rights Reserved\./i),
    ).toBeInTheDocument();
  });

  it("links to current Starlight documentation paths without legacy slugs", () => {
    const { container } = render(<App />);
    const hrefs = Array.from(container.querySelectorAll("a")).map((a) =>
      a.getAttribute("href"),
    );

    expect(hrefs).not.toContain(
      "https://wishboards.github.io/wishboard/kiosk/",
    );
    expect(hrefs).not.toContain(
      "https://wishboards.github.io/wishboard/serverless/",
    );
    expect(hrefs).toContain(
      "https://wishboards.github.io/wishboard/deployment-guide/",
    );
    expect(hrefs).toContain(
      "https://wishboards.github.io/wishboard/serverless-deployment/",
    );
    expect(hrefs).toContain(
      "https://wishboards.github.io/wishboard/ai-features/",
    );
    expect(hrefs).toContain(
      "https://wishboards.github.io/wishboard/storybook/",
    );
  });

  it("attributes core software to CC BY-NC 4.0 and current features", () => {
    const { container } = render(<App />);

    expect(container.textContent).not.toMatch(/\bMIT\b/);
    expect(screen.getByText(/Source & Repositories/i)).toBeInTheDocument();

    const coreLicenseLink = screen.getByText(/Core CC BY-NC 4\.0 License/i);
    expect(coreLicenseLink.closest("a")).toHaveAttribute(
      "href",
      "https://github.com/wishboards/wishboard/blob/main/LICENSE",
    );

    const websiteLicenseLink = screen.getByText(
      /Website License \(All Rights Reserved\)/i,
    );
    expect(websiteLicenseLink.closest("a")).toHaveAttribute(
      "href",
      "https://github.com/wishboards/wishboards.app/blob/main/LICENSE",
    );

    const contactLink = screen.getByText(/Contact & Issues/i);
    expect(contactLink.closest("a")).toHaveAttribute(
      "href",
      "https://github.com/wishboards/wishboards.app/issues",
    );

    expect(screen.getAllByText(/~\$0\.52\/mo/i).length).toBeGreaterThan(0);
    expect(container.textContent).not.toMatch(/\$0\/month/i);
    expect(
      screen.getByText(/no cookies, analytics, or third-party trackers/i),
    ).toBeInTheDocument();

    expect(screen.getByText(/validateRuleset/i)).toBeInTheDocument();
    expect(
      screen.getByText(/admin-governed taxonomy queue/i),
    ).toBeInTheDocument();
  });
});
