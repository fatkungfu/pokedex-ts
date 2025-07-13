# Pokedex TypeScript CLI

A feature-rich command-line Pokedex application built with TypeScript. Explore Pokemon locations, catch Pokemon, and manage your collection with persistent storage.

## Features

- Explore Pokemon locations and areas
- Catch Pokemon in different locations
- View detailed Pokemon information
- Cache API responses for better performance
- Interactive command-line interface
- Persistent storage of caught Pokemon
- Type-safe implementation
- Error handling and recovery

## Prerequisites

- Node.js v22.15.0 (specified in `.nvmrc`)
- npm (Node Package Manager)

## Installation

1. Clone the repository:

```bash
git clone https://github.com/fatkungfu/pokedex-ts.git
cd pokedex-ts
```

2. Install dependencies:

```bash
npm install
```

## Usage

Start the Pokedex:

```bash
npm run dev
```

### Available Commands

| Command              | Description                          |
| -------------------- | ------------------------------------ |
| `help`               | Display available commands and usage |
| `map`                | Show the next page of locations      |
| `mapb`               | Show the previous page of locations  |
| `explore <location>` | List Pokemon in a specific location  |
| `catch <pokemon>`    | Try to catch a Pokemon               |
| `inspect <pokemon>`  | View details of a caught Pokemon     |
| `pokedex`            | List all caught Pokemon              |
| `exit`               | Save and exit the application        |

### Data Persistence

- Caught Pokemon are automatically saved to `.pokedex.json`
- Progress is preserved between sessions
- Save file is user-specific (gitignored)

### Project Structure

```
src/
├── main.ts           # Application entry point
├── repl.ts          # REPL implementation
├── state.ts         # Application state management
├── pokeapi.ts       # Pokemon API client
├── pokecache.ts     # API response caching
├── persistence.ts   # Data persistence
└── commands/        # Command implementations
```

### Technical Details

- **Language**: TypeScript with ESM modules
- **API**: PokeAPI (https://pokeapi.co/api/v2)
- **Testing**: Vitest
- **State Management**: In-memory with file persistence
- **Error Handling**: Graceful error recovery
- **Cache System**: Time-based cache with automatic cleanup

### Type Definitions

- `Pokemon`: Complete Pokemon data structure
- `Location`: Location area information
- `ShallowLocations`: Paginated location list
- `State`: Application state interface
- `CLICommand`: Command structure
