// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import { initState } from "./state.js";

async function main() {
  const state = await initState(1000 * 60 * 5); // 5 minutes cache interval
  await startREPL(state);
}

main();
