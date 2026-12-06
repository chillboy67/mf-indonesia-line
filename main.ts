// Entry for make.fun: Indonesia in One Line.
// One line, 280 characters at most, promoting Indonesia to the world:
// beaches, mountains, food, culture, people — book the ticket.
// Volcano sunrise, rice terraces, rendang: one trip, three postcards.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Indonesia: sunrise over Bromo, rice terraces in Bali, rendang in Padang — come for the beaches, stay because the flight home feels like leaving family.");
