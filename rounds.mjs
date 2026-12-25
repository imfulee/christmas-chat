export const levels = ["乖寶寶", "薑餅人", "熱紅酒"];
export const themes = [
  "1～2 分，從熟悉的城市地標開始",
  "2～3 分，試著從建築和街景找線索",
  "3～5 分，挑戰聖誕市集和冷門地標",
];

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function drawRounds(cities, previous = []) {
  // Different landmarks in the same city still have the same answer.
  const used = new Set(previous.flatMap((r) => r.list.map((q) => q.en)));
  function take(count, difficulty, festive) {
    const pool = cities.filter(
      (q) =>
        q.difficulty === difficulty &&
        (festive === undefined || Boolean(q.festive) === festive) &&
        !used.has(q.en),
    );
    const picked = [];
    for (const q of shuffle(pool)) {
      if (used.has(q.en)) continue;
      used.add(q.en);
      picked.push(q);
      if (picked.length === count) return picked;
    }
    throw new Error(`難度 ${difficulty} 的不重複城市不足 ${count} 題`);
  }

  const opening = previous.length ? [] : [0, 1, 3].map((id) => {
    const q = cities.find((city) => city.i === id && city.difficulty === 1);
    if (!q) throw new Error(`開場題 ${id} 必須是 1 分題`);
    used.add(q.en);
    return q;
  });
  const easy = shuffle([...take(5 - opening.length, 1), ...take(5, 2)]);
  if (opening.length) {
    const [paris, tokyo, london] = opening;
    easy.unshift(paris, tokyo);
    easy.push(london);
  }
  const medium = shuffle([...take(3, 2), ...take(7, 3)]);
  const hard = shuffle([
    ...take(3, 3),
    ...take(3, 4, true),
    ...take(2, 4, false),
    ...take(2, 5),
  ]);
  return [easy, medium, hard].map((list) => ({
    list,
    caught: [],
    pos: 0,
    end: 0,
    expired: false,
  }));
}
