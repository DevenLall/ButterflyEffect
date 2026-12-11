import puzzles from "./puzzles.json";

const LAUNCH = "2026-12-11"; // the date of puzzle #1; set it to today for testing
const DAY = 24 * 60 * 60 * 1000; // one day in milliseconds

// Turns a date like "2026-12-11" into today's puzzle, or an error.
function puzzleFor(date) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? "")) return { error: "Bad date", status: 400 };
	const time = Date.parse(date);
	// Players in other time zones can be about a day ahead or behind; anything further is peeking.
	if (Math.abs(time - Date.now()) > 2 * DAY) return { error: "Not today's puzzle", status: 403 };
	const index = Math.round((time - Date.parse(LAUNCH)) / DAY);
	const puzzle = puzzles[index];
	if (!puzzle) return { error: "No puzzle today", status: 404 };
	return { puzzle, number: index + 1 };
}

export default {
	async fetch(request, env, ctx) {
		const url = new URL(request.url);

		if (request.method === "GET" && url.pathname === "/api/puzzle") {
			const { puzzle, number, error, status } = puzzleFor(url.searchParams.get("date"));
			if (error) return Response.json({ error }, { status });
			// Only the shown events go out: never send the hidden ones.
			return Response.json({
				number,
				ending: puzzle.ending,
				shown: { 1: puzzle.events[0].text, 4: puzzle.events[3].text },
				hidden: [2, 3, 5, 6],
			});
		}

		return Response.json({ error: "Not found" }, { status: 404 });
	},
};