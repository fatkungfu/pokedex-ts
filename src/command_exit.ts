import { State } from "./state";

export async function commandExit(state: State) {
  console.log("\nClosing the Pokedex... Goodbye!");
  // Save final state before exit
  await state.persistence.saveCaughtPokemon(state.caughtPokemon);
  state.readline.close();
  state.pokeAPI.closeCache();
  process.exit(0);
}
