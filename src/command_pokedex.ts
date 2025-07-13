import type { State } from "./state.js";

// It takes no arguments but prints a list of all the names of the Pokemon the user has caught
export async function commandPokedex(state: State) {
  console.log("Your Pokedex:");
  for (const pokemon of Object.values(state.caughtPokemon)) {
    console.log(` - ${pokemon.name}`);
  }
}
