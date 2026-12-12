import { describe, expect, it } from "vitest";
import { GET } from "../app/api/data/route";

describe("GET /api/data", () => {
  it("returns a page and the next offset", async () => {
    const response = GET(
      new Request("http://localhost/api/data?offset=10&limit=5"),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.items).toHaveLength(5);
    expect(body.items[0].value).toBe("option-11");
    expect(body.nextOffset).toBe(15);
    expect(body.total).toBe(48);
  });

  it("returns the final partial page with no next offset", async () => {
    const response = GET(
      new Request("http://localhost/api/data?offset=45&limit=10"),
    );
    const body = await response.json();

    expect(body.items).toHaveLength(3);
    expect(body.nextOffset).toBeNull();
  });

  it("rejects invalid pagination parameters", async () => {
    const response = GET(
      new Request("http://localhost/api/data?offset=-1&limit=10"),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "offset must be a non-negative integer.",
    });
  });
});
