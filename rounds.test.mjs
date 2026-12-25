import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import cities from "./cities.json" with { type: "json" };
import { drawRounds } from "./rounds.mjs";

test("every question has a matching image, credit and difficulty", () => {
  const photos = readdirSync("public/photos").filter((f) => f.endsWith(".webp"));
  assert.deepEqual(photos.sort(), cities.map((q) => q.i + ".webp").sort());
  for (const q of cities) {
    assert.ok([1, 2, 3, 4, 5].includes(q.difficulty));
    assert.ok(q.author && q.license && q.source && q.landmark && q.landmarkEn);
    assert.ok(q.focus === undefined || (q.focus >= 0 && q.focus <= 100));
  }
  const festive = cities.filter((q) => q.festive);
  assert.equal(festive.length, 20);
  assert.equal(new Set(festive.map((q) => q.en)).size, 20);
});

test("opening order, difficulty limits and city exclusions survive redraws", () => {
  const expected = ["1111122222", "2223333333", "3334444455"];
  let rounds = drawRounds(cities);
  const first = rounds[0].list;
  assert.deepEqual([first.at(-1).en, first[0].en, first[1].en], [
    "London", "Paris", "Tokyo",
  ]);
  let previous = [];
  for (let i = 0; i < 500; i++) {
    const answers = rounds.flatMap((r) => r.list.map((q) => q.en));
    assert.equal(new Set([...previous, ...answers]).size, previous.length + 30);
    assert.deepEqual(
      rounds.map((r) => r.list.map((q) => q.difficulty).sort().join("")),
      expected,
    );
    assert.ok(rounds[2].list.filter((q) => q.festive).length >= 3);
    previous = answers;
    rounds = drawRounds(cities, rounds);
  }
});
