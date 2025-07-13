import { promises as fs } from "fs";
import path from "path";
import type { Pokemon } from "./pokeapi.js";

const SAVE_FILE = ".pokedex.json";

export class PersistenceManager {
  private savePath: string;

  constructor() {
    this.savePath = path.join(process.cwd(), SAVE_FILE);
  }

  async loadCaughtPokemon(): Promise<Record<string, Pokemon>> {
    try {
      const data = await fs.readFile(this.savePath, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      // Return empty object if file doesn't exist or is invalid
      return {};
    }
  }

  async saveCaughtPokemon(pokemon: Record<string, Pokemon>): Promise<void> {
    try {
      await fs.writeFile(this.savePath, JSON.stringify(pokemon, null, 2));
    } catch (error) {
      console.error("Failed to save Pokedex:", error);
    }
  }
}
