import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import cities from "./cities.json";
import "./review.css";

const questions = [...cities].sort(
  (a, b) => a.difficulty - b.difficulty || a.i - b.i,
);
const cityCount = new Set(cities.map((q) => q.en)).size;

// Historical selections from the photo review, independent of the deployed branch.
const latest = new Set([2, 27, 36, 43, 44, 45, 113, 121, 131, 138, 140, 141]);
const original = new Set([
  5, 8, 13, 15, 16, 19, 21, 24, 33, 100, 102, 105, 106, 107, 110, 123, 128, 142,
]);
const groups = {
  all: ["全部題庫", () => true],
  festive: ["聖誕精選", (q) => q.festive],
  latest: ["第二批換圖", (q) => latest.has(q.i)],
  changed: ["聖誕改版換圖", (q) => !original.has(q.i)],
  kept: ["沿用原圖", (q) => original.has(q.i)],
};

function normalize(text) {
  return text.trim().toLowerCase().replaceAll("臺", "台").replaceAll("ł", "l")
    .normalize("NFD").replace(/\p{M}/gu, "");
}

function Card({ q, full, show }) {
  const name = q.zh.split("|")[0];
  return (
    <article>
      <button className="photo" onClick={() => show(q)} aria-label={`放大${name}`}>
        <img
          loading="lazy"
          src={`./photos/${q.i}.webp`}
          alt={q.landmark}
          style={{ objectPosition: full ? "center" : `${q.focus ?? 50}% center` }}
        />
      </button>
      <h2><b>{q.difficulty} 分</b>　{name}</h2>
      <p>#{q.i}　{q.en}<br />{q.landmark}</p>
      <details>
        <summary>署名 · {q.license}</summary>
        {q.author}<br />
        <a href={q.source} target="_blank" rel="noreferrer">Commons 原圖</a>
        {q.link && <>　<a href={q.link} target="_blank" rel="noreferrer">授權</a></>}
      </details>
    </article>
  );
}

function Review() {
  const [group, setGroup] = useState("all");
  const [score, setScore] = useState("");
  const [query, setQuery] = useState("");
  const [full, setFull] = useState(false);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const term = normalize(query);
  const visible = questions.filter((q) => {
    if (!groups[group][1](q) || (score && q.difficulty !== Number(score))) return false;
    if (/^#?\d+$/.test(term)) return q.i === Number(term.replace("#", ""));
    return normalize([q.zh, q.en, q.landmark, q.landmarkEn].join(" ")).includes(term);
  });

  function show(q) {
    setSelected(q);
    dialog.current.showModal();
  }

  return (
    <>
      <header>
        <b>精靈追緝令　/　題庫檢視</b>
        <h1>{cities.length} 張照片，{cityCount} 座城市</h1>
        <p>乖寶寶　1 分 × 5、2 分 × 5　 ·　薑餅人　2 分 × 3、3 分 × 7　 ·　熱紅酒　3 分 × 3、4 分 × 5、5 分 × 2</p>
        <p>依遊戲桌機版直式比例預覽。點照片看全景，展開署名可查原圖。照片經縮放或轉為 WebP，沿用原授權。難度為預估值。</p>
      </header>
      <div className="filters" role="search" aria-label="題庫篩選">
        <select aria-label="分組" value={group} onChange={(e) => setGroup(e.target.value)}>
          {Object.entries(groups).map(([id, [label]]) => (
            <option key={id} value={id}>{label}</option>
          ))}
        </select>
        <select aria-label="難度" value={score} onChange={(e) => setScore(e.target.value)}>
          <option value="">全部分數</option>
          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} 分</option>)}
        </select>
        <input type="search" aria-label="搜尋城市、地標或編號" placeholder="搜尋城市、地標或編號"
          value={query} onChange={(e) => setQuery(e.target.value)} />
        <button onClick={() => setFull(!full)}>{full ? "看直式裁切" : "看完整構圖"}</button>
        <output>{visible.length} 張</output>
      </div>
      <main className={full ? "full" : ""}>
        {visible.map((q) => <Card key={q.i} q={q} full={full} show={show} />)}
        {!visible.length && <p>找不到符合條件的照片，請調整篩選或搜尋內容。</p>}
      </main>
      <dialog ref={dialog} aria-label="照片全景" onClick={() => dialog.current.close()}
        onClose={() => setSelected(null)}>
        {selected && <>
          <img src={`./photos/${selected.i}.webp`} alt={selected.landmark} />
          <button autoFocus>{selected.zh.split("|")[0]} · {selected.en}　關閉 ×</button>
        </>}
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Review />);
