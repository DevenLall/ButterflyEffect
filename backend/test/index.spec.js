import { SELF } from "cloudflare:test";
import { describe, it, expect } from "vitest";
import puzzles from "../src/puzzles.json";

describe("GET /api/puzzle", () => {
	it("rejects a bad date", async () => {
		const res = await SELF.fetch("http://x/api/puzzle?date=banana");
		expect(res.status).toBe(400);
	});

	it("rejects a future date", async () => {
		const res = await SELF.fetch("http://x/api/puzzle?date=2099-01-01");
		expect(res.status).toBe(403);
	});

	it("never sends hidden events", async () => {
		const today = new Date().toISOString().slice(0, 10);
		const res = await SELF.fetch(`http://x/api/puzzle?date=${today}`);
		if (res.status !== 200) return; // no puzzle for today's date
		const body = await res.text();
		for (const p of puzzles) for (const i of [1, 2, 4, 5]) expect(body).not.toContain(p.events[i].text);
	});
});