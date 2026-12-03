# Tilt n' Tell

Party guessing game for the phone browser. Plain HTML, CSS and JavaScript, no build step.
All game content (categories and words) lives in `words.js`. See `README.md` for the rest.

## Working on words and categories

- **Suggest first, then wait.** When asked for more words or a new category, list the
  suggestions grouped by category and wait for approval before editing `words.js`.
- **Never add anything that was not asked for**, not even "nice extras". If something extra
  seems like a good fit, mention it as a question.
- Every category has exactly 2 `examples`: easy, well-known words from its own list, shown
  on the home screen card. When suggesting a new category, suggest its 2 examples too. If an
  example word is removed or renamed, suggest a replacement.
- After editing, check that `words.js` still loads and that no new word repeats a word in
  another category (in "all categories" mode a repeated word only shows once).
- Keep the existing formatting: 2-space indent, words wrapped at about 78 characters.
- The user manages git staging. Don't stage, commit or push unless asked.

## Rules for choosing words

The players are a group of friends in Peru. Every word should pass all of these:

1. **Known in Peru.** A group of friends there should recognize it right away. Nothing that is
   regional to another country (for example Mexican dishes, or local Mexican, Argentine or
   Colombian shows and actors). This also applies inside Peru: known nationwide, not just in
   one region.
2. **The name people actually say.** Use the name people really use, not an official
   translation nobody says (for example "Merlina" was removed). Use Peruvian Spanish where it
   differs: Palta, Canchita, Tallarines, Manjar blanco, Torta tres leches, Saltar soga,
   Jugar bowling.
3. **No old things.**
4. **Easy names.** No actors whose names are hard to remember or pronounce. No titles that are
   too long, or so short they are confusing (like "Up").
5. **Popular hits, not niche.** For series, shows from a 90s/2000s childhood fit well
   (Drake & Josh, Power Rangers).
6. **Nothing Peruvian unless the category says Peruvian.** General categories stay general.
   Peruvian content goes only in categories like Comidas peruanas and Marcas peruanas.
7. **Comidas peruanas** takes dishes and snacks, but not plain ingredients or fruits.
