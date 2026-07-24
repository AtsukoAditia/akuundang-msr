import { describe, it, expect } from "vitest";
import { GET } from "../../app/api/calendar/[slug]/route";
import { NextRequest } from "next/server";

function makeCalendarRequest(slug: string, event?: string) {
  const qs = event ? `?event=${event}` : "";
  return new NextRequest(`http://localhost/api/calendar/${slug}${qs}`, {
    method: "GET",
  });
}

describe("GET /api/calendar/[slug]", () => {
  it("returns 404 for unknown slug", async () => {
    const req = makeCalendarRequest("nonexistent-slug");
    const res = await GET(req, {
      params: Promise.resolve({ slug: "nonexistent-slug" }),
    });
    expect(res.status).toBe(404);
    const data = await res.json();
    expect(data.error).toContain("tidak ditemukan");
  });

  it("returns ICS file for valid slug", async () => {
    const req = makeCalendarRequest("demo-dan-demo");
    const res = await GET(req, {
      params: Promise.resolve({ slug: "demo-dan-demo" }),
    });
    expect(res.status).toBe(200);
    const contentType = res.headers.get("content-type");
    expect(contentType).toContain("text/calendar");
    const content = await res.text();
    expect(content).toContain("BEGIN:VCALENDAR");
    expect(content).toContain("END:VCALENDAR");
    expect(content).toContain("BEGIN:VEVENT");
  });

  it("returns correct filename in Content-Disposition", async () => {
    const req = makeCalendarRequest("demo-dan-demo");
    const res = await GET(req, {
      params: Promise.resolve({ slug: "demo-dan-demo" }),
    });
    const disposition = res.headers.get("content-disposition");
    expect(disposition).toContain("attachment");
    expect(disposition).toContain("demo-dan-demo");
    expect(disposition).toContain(".ics");
  });

  it("selects specific event when event param is provided", async () => {
    const req = makeCalendarRequest("demo-dan-demo", "akad");
    const res = await GET(req, {
      params: Promise.resolve({ slug: "demo-dan-demo" }),
    });
    expect(res.status).toBe(200);
    const content = await res.text();
    expect(content).toContain("BEGIN:VCALENDAR");
  });
});
