import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { InteractiveSandbox } from "./InteractiveSandbox";

describe("InteractiveSandbox", () => {
  it("allows switching between tabs", () => {
    render(<InteractiveSandbox />);

    expect(screen.getByText(/Attendee: Post a Wish/i)).toBeInTheDocument();
    expect(screen.getByText(/Dynamic Rule Matching/i)).toBeInTheDocument();
    expect(screen.getByText(/Organizer: 5-Minute Setup/i)).toBeInTheDocument();

    // Switch to Rule Matching
    fireEvent.click(screen.getByText(/Dynamic Rule Matching/i));
    expect(
      screen.getByText(
        /Wishboard evaluates deterministic, profile-driven rules in @wishboards\/matching-engine from rules stored in SQLite/i,
      ),
    ).toBeInTheDocument();

    // Switch to Organizer
    fireEvent.click(screen.getByText(/Organizer: 5-Minute Setup/i));
    expect(
      screen.getByText(/100% Offline Kiosk \(Raspberry Pi\)/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/AWS Serverless Cloud/i)).toBeInTheDocument();
  });

  it("allows creating and pinning a wish on the corkboard", () => {
    render(<InteractiveSandbox />);

    const topicInput = screen.getByPlaceholderText(/BOARD GAMES/i);
    fireEvent.change(topicInput, { target: { value: "RETRO GAMING" } });

    const textInput = screen.getByPlaceholderText(
      /What are you hoping to find or offer/i,
    );
    fireEvent.change(textInput, {
      target: { value: "Looking for a Mario Kart 64 rival!" },
    });

    // Click pin button
    const pinBtn = screen.getByText(/Pin to Corkboard/i);
    fireEvent.click(pinBtn);

    expect(screen.getByText(/Pinned to live board!/i)).toBeInTheDocument();
    expect(screen.getByText(/RETRO GAMING/i)).toBeInTheDocument();
    expect(
      screen.getAllByText(/Looking for a Mario Kart 64 rival!/i).length,
    ).toBeGreaterThanOrEqual(1);
  });

  it("supports ADR 0011 tactile paper tints, pushpin colors, and links to Storybook", () => {
    const { container } = render(<InteractiveSandbox />);

    fireEvent.click(screen.getByRole("button", { name: "Rose" }));
    fireEvent.click(screen.getByRole("button", { name: "Sapphire" }));
    fireEvent.change(screen.getByPlaceholderText(/BOARD GAMES/i), {
      target: { value: "CUSTOM SWATCH" },
    });
    fireEvent.click(screen.getByText(/Pin to Corkboard/i));

    const pinnedCard = container.querySelector(
      '.pin-card[data-card-paper="rose"][data-card-pin="sapphire"]',
    );
    expect(pinnedCard).toBeInTheDocument();

    const storybookLink = screen.getByText(/Browse Storybook Catalog/i);
    expect(storybookLink.closest("a")).toHaveAttribute(
      "href",
      "https://wishboards.github.io/wishboard/storybook/",
    );
  });

  it("faithfully demonstrates dynamic rule types without hallucinated scores", () => {
    render(<InteractiveSandbox />);

    // Switch to Rule Matching
    fireEvent.click(screen.getByText(/Dynamic Rule Matching/i));

    // Test cross_match (Mentoring ↔ Mentee)
    fireEvent.click(
      screen.getByText(/Cross-Match: Mentee Looking for Mentor/i),
    );
    expect(
      screen.getByText(/Rule: cross_match \(Mentoring ↔ Mentee\)/i),
    ).toBeInTheDocument();

    // Test expansion (Tabletop RPG → Board Games)
    fireEvent.click(screen.getByText(/Expansion: Tabletop RPG → Board Games/i));
    expect(
      screen.getByText(/Rule: expansion \(Tabletop RPG → Board Games\)/i),
    ).toBeInTheDocument();

    // Test cross_match (Cosplayer ↔ Photographer)
    fireEvent.click(screen.getByText(/Cross-Match: Cosplayer ↔ Photographer/i));
    expect(
      screen.getByText(/Rule: cross_match \(Cosplayer ↔ Photographer\)/i),
    ).toBeInTheDocument();
  });

  it("resets both board cards and form inputs when clicking Reset Board", () => {
    const { container } = render(<InteractiveSandbox />);

    expect(
      screen.queryByText(/Auto-pruning live feed/i),
    ).not.toBeInTheDocument();

    const topicInput = screen.getByLabelText(/Your Topic/i) as HTMLInputElement;
    const textInput = screen.getByLabelText(
      /Wish Description/i,
    ) as HTMLTextAreaElement;

    fireEvent.change(topicInput, { target: { value: "CUSTOM TOPIC" } });
    fireEvent.change(textInput, {
      target: { value: "Custom description to be cleared." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Rose" }));
    fireEvent.click(screen.getByText(/Pin to Corkboard/i));

    expect(screen.getByText(/CUSTOM TOPIC/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Reset Board/i }));

    expect(screen.queryByText(/CUSTOM TOPIC/i)).not.toBeInTheDocument();
    expect(topicInput.value).toBe("BOARD GAMES");
    expect(textInput.value).toBe(
      "Looking for 2 more players for Root tonight at 8pm in the hotel lobby!",
    );
    expect(
      container.querySelector('.swatch-btn.active[aria-pressed="true"]'),
    ).toHaveTextContent("Canary");
  });
});
