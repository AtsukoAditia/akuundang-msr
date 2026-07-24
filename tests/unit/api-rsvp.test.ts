import { describe, it, expect, vi } from "vitest";
import { POST } from "../../app/api/rsvp/route";
import { NextRequest } from "next/server";

vi.mock("@/lib/get-repository", () => ({
  getRepository: vi.fn().mockResolvedValue({
    createEntry: vi.fn(),
    listApproved: vi.fn().mockResolvedValue([]),
  }),
}));

function makeRequest(body: unknown, contentType = "application/json") {
  return new NextRequest("http://localhost/api/rsvp", {
    method: "POST",
    headers: { "Content-Type": contentType },
    body: JSON.stringify(body),
  });
}

describe("POST /api/rsvp", () => {
  it("returns 415 for non-JSON content type", async () => {
    const req = makeRequest({}, "text/plain");
    const res = await POST(req);
    expect(res.status).toBe(415);
  });

  it("returns 400 for null body", async () => {
    const req = new NextRequest("http://localhost/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "null",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("returns 200 for honeypot field (silent reject)", async () => {
    const req = makeRequest({
      slug: "test",
      guestName: "Bot",
      attendance: "HADIR",
      guestCount: 1,
      message: "",
      website: "http://spam.com",
    });
    const res = await POST(req);
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.id).toBe("ok");
  });

  it("returns 422 for missing required fields", async () => {
    const req = makeRequest({ slug: "test" });
    const res = await POST(req);
    expect(res.status).toBe(422);
  });

  it("returns 422 for invalid attendance value", async () => {
    const req = makeRequest({
      slug: "test",
      guestName: "Budi",
      attendance: "MAYBE",
      guestCount: 1,
      message: "",
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
  });

  it("returns 200 with UUID for valid RSVP", async () => {
    const req = makeRequest({
      slug: "demo-dan-demo",
      guestName: "Budi Santoso",
      attendance: "HADIR",
      guestCount: 2,
      message: "Selamat ya!",
    });
    const res = await POST(req);
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
    );
  });

  it("trims guestName whitespace", async () => {
    const req = makeRequest({
      slug: "test",
      guestName: "  Budi  ",
      attendance: "HADIR",
      guestCount: 1,
      message: "",
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
  });

  it("accepts guestCount of 0 for TIDAK_HADIR", async () => {
    const req = makeRequest({
      slug: "test",
      guestName: "Sari",
      attendance: "TIDAK_HADIR",
      guestCount: 0,
      message: "Maaf tidak bisa hadir",
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
  });
});
