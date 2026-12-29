# Checks

Run all four before each push:

1. `bun run check`: format, lint and types.
2. `bun run test`: every test suite.
3. `bun run fallow`: dead code and duplication.
4. `bun run build`: prerenders the shell, which runs the app and catches breakage that type checks miss.
