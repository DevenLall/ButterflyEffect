import puzzles from './puzzles.js';

const launch = "2026-12-11";
const day = 24* 60 * 60 * 1000; //a day

//turns a date into todays puzzle 
function puzzleFor(date){
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? "")) return { error: "Bad date", 
		status: 400 };
		const time = Date.parse(date);

	if (Math.abs(time - Date.now()) > 2 * day) return { error: "Not todays puzzle", status: 403 };

	const index = Math.round((time - Date.parse(launch)) / day);
	const puzzle = puzzles[index];
	if (!puzzle) return { error: "no puzzles today", status: 404 };
	return { puzzle, number: index + 1};
	}

	export default {
		async fetch (request, env, ctx) {
			const url = new URL(request.url);
			
			if (request.mothod === "GET" && url.pathname === "/api/puzzle"){
				const { puzzle, number, error, status } = 
					puzzleFor(url.searchParams.get("date"));
					if (error) return Response.json({ error }, {status});

					return Response.json({
						number,
						ending: puzzle.ending,
						shown: {1: puzzle.shown[0].text, 4: puzzle.events[3].text 
						},
						hidden: [2,3,5,6],
					});
				}
				return Response.json ({ error: "not found" }, { status: 404 });
			}
		}
