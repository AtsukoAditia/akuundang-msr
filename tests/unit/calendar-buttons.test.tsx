import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import CalendarButtons from "@/components/invitation/CalendarButtons";
import type { WeddingEvent } from "@/types/invitation";

const demoEvent: WeddingEvent = {
  id: "akad",
  title: "Akad Nikah",
  startAt: "2027-01-24T08:00:00+07:00",
  endAt: "2027-01-24T09:00:00+07:00",
  venue: "Gedung Serbaguna",
  address: "Jl. Raya No. 1",
  mapsUrl: "https://maps.google.com/?q=-6.200000,106.816666",
};

const demoEvent2: WeddingEvent = {
  id: "resepsi",
  title: "Resepsi",
  startAt: "2027-01-24T10:00:00+07:00",
  endAt: "2027-01-24T12:00:00+07:00",
  venue: "Gedung Serbaguna",
  address: "Jl. Raya No. 1",
  mapsUrl: "https://maps.google.com/?q=-6.200000,106.816666",
};

describe("CalendarButtons", () => {
  it("renders without crashing - single event", () => {
    render(
      <CalendarButtons event={demoEvent} slug="demo-dan-demo" coupleName="Demo & Dan" />,
    );
    expect(screen.getByText("Google Calendar")).toBeInTheDocument();
  });

  it("renders with events array", () => {
    render(
      <CalendarButtons
        events={[demoEvent, demoEvent2]}
        slug="demo-dan-demo"
        coupleName="Demo & Dan"
      />,
    );
    expect(screen.getAllByText("Google Calendar")).toHaveLength(2);
  });

  it("Google Calendar button has valid href", () => {
    render(
      <CalendarButtons event={demoEvent} slug="demo-dan-demo" coupleName="Demo & Dan" />,
    );
    const button = screen.getByText("Google Calendar");
    expect(button.closest("a")).toHaveAttribute("href");
    expect(button.closest("a")!.getAttribute("href")).toContain("google.com/calendar");
  });

  it("ICS button has correct href", () => {
    render(
      <CalendarButtons event={demoEvent} slug="demo-dan-demo" coupleName="Demo & Dan" />,
    );
    const icsButton = screen.getByText(".ics");
    expect(icsButton.closest("a")).toHaveAttribute("href");
    expect(icsButton.closest("a")!.getAttribute("href")).toContain("/api/calendar/demo-dan-demo");
    expect(icsButton.closest("a")!.getAttribute("href")).toContain("event=akad");
  });
});
