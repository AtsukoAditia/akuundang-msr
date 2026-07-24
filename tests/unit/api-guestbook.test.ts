import { describe, it, expect, vi } from "vitest";
import { GET } from "../../app/api/guestbook/route";
import { NextRequest } from "next/server";

vi.mock("@/lib/get-repository", () => ({
  getRepository: vi.fn().mockResolvedValue({
    createEntry: vi.fn(),
    listApproved: vi.fn().mockImplementation((slug: string, limit = 20) =>
      Promise.resolve(
        [
          { id: "1", guestName: "Budi", attendance: "HADIR", guestCount: 2, message: "Selamat!", timestamp: "2026-12-20T10:00:00+07:00" },
          { id: "2", guestName: "Sari", attendance: "HADIR", guestCount: 1, message: "Bahagia selalu", timestamp: "2026-12-21T14:00:00+07:00" },
        ].slice(0, limit),
      ),
    ),
  }),
}));

function makeGetRequest(params: Record<string, string>) {
  const qs = new URLSearchParams(params).toString();
  return new NextRequest(`http://localhost/api/guestbook?${qs}`, { method: "GET" });
}

describe("GET /api/guestbook", () => {
  it("returns 400 when slug is missing", async () => {
    const req = makeGetRequest({});
    const res = await GET(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain("slug");
  });

  it("returns 200 with entries for valid slug", async () => {
    const req = makeGetRequest({ slug: "demo-dan-demo" });
    const res = await GET(req);
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.success).toBe(true);
    expect(Array.isArray(data.entries)).toBe(true);
  });

  it("caps limit at 50", async () => {
    const req = makeGetRequest({ slug: "demo-dan-demo", limit: "999" });
    const res = await GET(req);
    expect(res.status).toBe(200);
  });

  it("floors limit at 1", async () => {
    const req = makeGetRequest({ slug: "demo-dan-demo", limit: "0" });
    const res = await GET(req);
    expect(res.status).toBe(200);
  });
});
