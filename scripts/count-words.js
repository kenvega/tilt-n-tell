// Prints how many words each category in words.js has, and checks that
// every category has 2 examples taken from its own word list.
//
// Run from the project folder:
//   node scripts/count-words.js

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const file = path.join(__dirname, "..", "words.js");
const context = {};
vm.runInNewContext(fs.readFileSync(file, "utf8") + "\nthis.CATEGORIES = CATEGORIES;", context);
const categories = context.CATEGORIES;

// Numbers go first so the column lines up whatever the emoji's width.
const row = (count, label) => console.log(`${String(count).padStart(5)}  ${label}`);
let total = 0;

for (const cat of categories) {
  row(cat.words.length, `${cat.emoji} ${cat.name}`);
  total += cat.words.length;
}

// "Todas" mode keeps each word once, so it can be smaller than the sum.
const unique = new Set(categories.flatMap((c) => c.words)).size;

console.log("-".repeat(30));
row(categories.length, "categories");
row(total, "words (sum of all categories)");
row(unique, "words in Todas (repeats counted once)");

const problems = [];
for (const cat of categories) {
  const examples = cat.examples || [];
  if (examples.length !== 2) {
    problems.push(`${cat.name}: has ${examples.length} examples, should have 2`);
  }
  for (const example of examples) {
    if (!cat.words.includes(example)) {
      problems.push(`${cat.name}: example "${example}" is not in its word list`);
    }
  }
}

console.log("");
if (problems.length === 0) {
  console.log("Examples: all OK");
} else {
  console.log("Examples: problems found");
  for (const p of problems) console.log(`  - ${p}`);
  process.exitCode = 1;
}
