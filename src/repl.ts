import type { State } from "./state.js";

export async function startREPL(state: State): Promise<void> {
  // Set up initial prompt
  state.readline.prompt();

  // Handle each line of input
  state.readline.on("line", async (input: string) => {
    try {
      const words = cleanInput(input);

      // Handle empty input
      if (words.length === 0) {
        state.readline.prompt();
        return;
      }

      // Extract command and arguments
      const [commandName, ...args] = words;
      const cmd = state.commands[commandName];

      // Handle unknown commands
      if (!cmd) {
        console.log(
          `Unknown command: "${commandName}". Type "help" for a list of commands.`
        );
        state.readline.prompt();
        return;
      }

      // Execute the command
      await cmd.callback(state, ...args);
    } catch (err) {
      // Handle any errors during command execution
      console.error(`Error: ${(err as Error).message}`);
    } finally {
      // Always show the prompt again after command completion
      state.readline.prompt();
    }
  });

  // Handle CTRL+C
  state.readline.on("SIGINT", () => {
    console.log("\nTo exit the Pokedex, type 'exit' or press CTRL+D");
    state.readline.prompt();
  });

  // Handle CTRL+D
  state.readline.on("close", () => {
    state.pokeAPI.closeCache();
    process.exit(0);
  });
}

/**
 * Cleans and tokenizes user input
 * @param input Raw user input string
 * @returns Array of cleaned command words
 */
export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}
