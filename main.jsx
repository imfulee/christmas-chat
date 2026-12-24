import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  CircleHelp,
  Settings,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Send,
  Ellipsis,
  X,
  Check,
  Expand,
  Timer,
  Play,
  LockKeyhole,
} from "lucide-react";
import { Night, Face, Avatar, ChristmasSky } from "./Art";
import Finale from "./Finale";
import cities from "./cities.json";
import "./style.css";

const names = [
  "Mochi",
  "Coco",
  "Jingle",
  "Berry",
  "Pip",
  "Ginger",
  "Maple",
  "Noel",
  "Cookie",
  "Mint",
];
const times = [3, 8, 12, 19, 27, 36, 42, 45, 52, 58];
const posts = [
  "今天不上班啦！🤫",
  "聖誕老公公找不到我吧 😎",
  "比北極暖多了 ☀️",
  "聖誕假期開始囉 🎄",
  "包禮物？明天再說 😜",
  "打卡成功 ✌️",
  "馴鹿借我停一下 🦌",
  "好想住在這裡！✨",
  "放風一下就回去 🍪",
  "有人要一起翹班嗎？👀",
];
const levels = ["簡單", "困難", "聖誕"];
const themes = ["世界大城市", "世界城市挑戰", "聖誕市集名城"];
const aliases = {
  2: ["nyc", "newyorkcity"],
  11: ["hk"],
  12: ["kl"],
  15: ["sf"],
  24: ["rio"],
  100: ["la"],
  108: ["macao"],
  116: ["xian", "xi’an"],
  117: ["okinawa"],
  126: ["saint louis"],
  127: ["new delhi"],
  45: ["oporto"],
  46: ["marrakech"],
  49: ["nürnberg"],
  53: ["münchen"],
  52: ["köln"],
  51: ["wien"],
  66: ["quebec"],
  63: ["frankfurt am main"],
};
const normalize = (s) =>
  s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{M}|[\s.-]/gu, "")
    .replaceAll("臺", "台")
    .replace(/市$/, "");
const matches = (q, s) =>
  [q.en, ...q.zh.split("|"), ...(aliases[q.i] || [])].some(
    (a) => normalize(a) === normalize(s),
  );
const photo = (q) => window.offlinePhotos?.[q.i] ?? "./photos/" + q.i + ".webp";
function draw(l, old = []) {
  const pool = cities.filter((q) => q.level === l && !old.includes(q));
  const list =
    !old.length && !l
      ? [0, 1, 3].map(
          (id) =>
            pool.splice(
              pool.findIndex((q) => q.i === id),
              1,
            )[0],
        )
      : [];
  while (list.length < 10)
    list.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  if (!old.length && !l) list.push(...list.splice(2, 1));
  return { list, caught: [], pos: 0, end: 0, expired: false };
}
function Setup({ settings, save, started }) {
  return (
    <>
      <h2>追緝設定</h2>
      {started && <p>新設定會套用到下一場挑戰，本輪倒數和目標維持不變。</p>}
      <form
        className="setup"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          save({
            minutes: Number(data.get("minutes")),
            goal: Number(data.get("goal")),
          });
        }}
      >
        <label>
          限時
          <input
            type="number"
            name="minutes"
            min="1"
            max="120"
            required
            inputMode="numeric"
            aria-label="分鐘"
            defaultValue={settings.minutes}
          />
          分鐘
        </label>
        <label>
          逮捕目標
          <input
            type="number"
            name="goal"
            min="1"
            max="10"
            required
            inputMode="numeric"
            aria-label="目標人數"
            defaultValue={settings.goal}
          />
          人
        </label>
        <button className="primary">儲存設定</button>
      </form>
    </>
  );
}
function Story({ q, i, done, catchElf, open, next, controls }) {
  const [value, set] = useState(""),
    [wrong, error] = useState(false);
  function submit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    if (matches(q, value)) catchElf();
    else error(true);
  }
  return (
    <article>
      <img
        className="cover"
        data-city={q.i}
        src={photo(q)}
        alt="精靈拍攝的城市地標"
      />
      <div className="bars">
        {names.map((n, j) => (
          <span key={n} className={j <= i ? "on" : ""} />
        ))}
      </div>
      <div className="profile">
        <Avatar i={i} />
        <strong>{names[i]}</strong>
        <small>{times[i]} 分鐘前</small>
        <button aria-label="查看完整照片" onClick={() => open("photo")}>
          <Expand size={19} />
        </button>
        <button aria-label="更多選項" onClick={() => open("more")}>
          <Ellipsis />
        </button>
      </div>
      <button
        aria-label="放大地標"
        className="zoom"
        onClick={() => open("photo")}
      />
      <div className="bottom">
        {controls ||
          (done ? (
            <button className="solved" onClick={next}>
              <Check />
              已逮捕 · {q.zh.split("|")[0]}
              <ChevronRight />
            </button>
          ) : (
            <>
              <div className="sticker">{posts[i]}</div>
              {wrong && (
                <div className="error" role="alert">
                  精靈不在這裡，再猜一次！
                </div>
              )}
              <form onSubmit={submit}>
                <input
                  aria-label="城市名稱"
                  value={value}
                  onChange={(e) => {
                    set(e.target.value);
                    error(false);
                  }}
                  placeholder="猜猜我在哪個城市…"
                  required
                  autoComplete="off"
                />
                <button aria-label="送出答案">
                  <Send size={21} />
                </button>
              </form>
            </>
          ))}
      </div>
    </article>
  );
}
function Landmark({ city, dismiss }) {
  const ref = useRef();
  useEffect(() => {
    ref.current.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className="landmark"
      onClose={dismiss}
      aria-labelledby="landmark-name"
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      <button
        className="close"
        aria-label="關閉地標"
        onClick={() => ref.current.close()}
      >
        <X />
      </button>
      <div className="location">
        {city.zh.split("|")[0]} <span>{city.en}</span>
      </div>
      <img src={photo(city)} alt={city.landmark} />
      <h2 id="landmark-name">{city.landmark}</h2>
      <span>{city.landmarkEn}</span>
      <button className="secondary" onClick={() => ref.current.close()}>
        <ChevronLeft size={16} />
        返回答案清單
      </button>
    </dialog>
  );
}
function App() {
  const [detail, showDetail] = useState(null);
  const [rounds, update] = useState(() => levels.map((_, i) => draw(i)));
  const [l, level] = useState(0),
    [modal, open] = useState(""),
    [version, bump] = useState(0);
  const [settings, configure] = useState({ minutes: 5, goal: 10 });
  const [now, tick] = useState(Date.now);
  const { list, caught, pos, end, expired, goal } = rounds[l],
    q = list[pos],
    touch = useRef(),
    dialog = useRef();
  const complete = caught.length === 10;
  const success = caught.length >= goal;
  const seconds = Math.max(0, Math.ceil((end - now) / 1000));
  const clock = [Math.floor(seconds / 60), seconds % 60]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
  function start() {
    const t = Date.now();
    tick(t);
    change({
      end: t + Number(settings.minutes) * 60000,
      goal: Number(settings.goal),
    });
  }
  useEffect(() => {
    if (!end || expired || complete) return;
    function check() {
      const t = Date.now();
      tick((prev) =>
        Math.ceil((end - prev) / 1000) === Math.ceil((end - t) / 1000)
          ? prev
          : t,
      );
      if (t >= end) {
        change({ expired: true });
        open("timeout");
      }
    }
    check();
    const id = setInterval(check, 250);
    return () => clearInterval(id);
  }, [end, expired, complete, l]);
  function change(patch) {
    update((prev) => prev.map((r, i) => (i === l ? { ...r, ...patch } : r)));
  }
  function go(n) {
    change({ pos: (n + 10) % 10 });
  }
  function next() {
    if (caught.length === 10) return open("win");
    for (let n = 1; n <= 10; n++)
      if (!caught.includes((pos + n) % 10)) return go(pos + n);
  }
  function catchElf() {
    if (!end || Date.now() >= end || caught.includes(pos)) return;
    change({ caught: [...caught, pos] });
    if (caught.length === 9) open("win");
  }
  function redraw() {
    update(rounds.map((r, i) => draw(i, r.list)));
    bump(version + 1);
    open("");
  }
  useEffect(() => {
    if (modal) dialog.current.showModal();
    else dialog.current.close();
  }, [modal]);
  useEffect(() => {
    function key(e) {
      if (modal || e.target.tagName === "INPUT") return;
      if (e.key === "ArrowLeft") go(pos - 1);
      if (e.key === "ArrowRight") go(pos + 1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  function side(d) {
    const i = (pos + 10 + d) % 10;
    return (
      <button className="side" onClick={() => go(i)}>
        <img
          className="cover"
          data-city={list[i].i}
          src={photo(list[i])}
          alt=""
        />
        <span className="ring">
          <Avatar i={i} />
        </span>
        <strong>{names[i]}</strong>
        <small>{caught.includes(i) ? "已逮捕" : times[i] + " 分鐘前"}</small>
      </button>
    );
  }
  const close = () => open("");
  return (
    <main>
      <Night />
      {l === 2 && <ChristmasSky />}
      <header>
        <h1>
          <Face boss />
          精靈追緝令
        </h1>
        <nav>
          {levels.map((v, i) => (
            <button
              key={v}
              title={themes[i]}
              aria-pressed={l === i}
              onClick={() => level(i)}
            >
              <span>{i === 2 ? "❄" : "★".repeat(i + 1)}</span>
              {v}
            </button>
          ))}
        </nav>
        <div className="tools">
          <button aria-label="遊戲說明" onClick={() => open("help")}>
            <CircleHelp />
          </button>
          <button
            className="reset"
            aria-label="重新抽題"
            onClick={() =>
              rounds.some((r) => r.end) ? open("reset") : redraw()
            }
          >
            <RotateCw size={18} />
            <span>重新抽題</span>
          </button>
          <button
            aria-label="追緝設定"
            title="追緝設定"
            aria-haspopup="dialog"
            onClick={() => open("settings")}
          >
            <Settings size={23} />
          </button>
        </div>
      </header>
      <section
        key={version}
        onTouchStart={(e) => (touch.current = e.touches[0])}
        onTouchEnd={(e) => {
          const a = touch.current,
            b = e.changedTouches[0];
          if (!a) return;
          const x = a.clientX - b.clientX;
          if (Math.abs(x) > 55 && Math.abs(x) > Math.abs(a.clientY - b.clientY))
            go(pos + Math.sign(x));
        }}
      >
        {side(-1)}
        <button
          className="arrow prev"
          aria-label="上一則"
          onClick={() => go(pos - 1)}
        >
          <ChevronLeft />
        </button>
        <Story
          key={q.i}
          controls={
            !end ? (
              <button className="primary start" onClick={start}>
                <Play size={17} fill="currentColor" />
                開始追緝
              </button>
            ) : expired ? (
              <button className="solved" onClick={() => open("answers")}>
                揭曉答案 <ChevronRight />
              </button>
            ) : null
          }
          {...{ q, i: pos, open, next, catchElf, done: caught.includes(pos) }}
        />
        <button
          className="arrow right"
          aria-label="下一則"
          onClick={() => go(pos + 1)}
        >
          <ChevronRight />
        </button>
        {side(1)}
      </section>
      <footer>
        <div className="count">
          {end > 0 && (
            <strong
              className={seconds <= 30 && !complete ? "timer red" : "timer"}
            >
              <Timer size={16} />
              {complete ? "完成" : clock}
            </strong>
          )}
          <LockKeyhole size={16} />
          {success ? "已達標！已抓" : "已逮捕"} <b>{caught.length}</b>
          <span>{success ? "人" : "/ " + (goal ?? (settings.goal || 10))}</span>
        </div>
        <div className="heads">
          {names.map((name, i) => (
            <button
              key={name}
              aria-label={name + (caught.includes(i) ? " 已逮捕" : "")}
              aria-current={i === pos}
              onClick={() => go(i)}
            >
              {caught.includes(i) ? <Check /> : <Face i={i} />}
            </button>
          ))}
        </div>
      </footer>
      <dialog
        ref={dialog}
        className={modal === "photo" ? "full" : modal === "win" ? "cinema" : ""}
        onCancel={close}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <button className="close" aria-label="關閉" onClick={close}>
          <X />
        </button>
        {modal === "photo" && (
          <img src={photo(q)} alt="完整地標照" onClick={close} />
        )}
        {modal === "settings" && (
          <Setup
            settings={settings}
            started={Boolean(end)}
            save={(values) => {
              configure(values);
              close();
            }}
          />
        )}
        {modal === "help" && (
          <>
            <h2>聖誕老人，出發吧！</h2>
            <p>
              10
              個精靈從北極溜出去玩了。看他們的限時動態，輸入照片中的城市名稱（中文或英文），答對就能逮捕精靈。
            </p>
            <p>
              左右滑動、按方向鍵或點下方頭像切換精靈。點照片可以看全貌，答錯可再猜。
            </p>
            {themes.map((t, i) => (
              <p key={t}>
                <b>{levels[i]}</b>　{t}
              </p>
            ))}
            <p>
              點右上角的齒輪可設定 1–120 分鐘、目標 1–10
              人。達標後可繼續追緝，抓滿 10
              人有特別結局！時間到可揭曉答案。切換難度後原本的倒數仍會繼續。重新抽題會重設三組挑戰。
            </p>
            <button className="primary" onClick={close}>
              知道了
            </button>
          </>
        )}
        {modal === "more" && (
          <>
            <h2>限時動態</h2>
            <p>
              {themes[l]} · 第 {pos + 1} / 10 則
            </p>
            <button className="primary" onClick={() => open("photo")}>
              查看完整照片
            </button>
            <button className="secondary" onClick={() => open("credit")}>
              照片來源（可能透露答案）
            </button>
          </>
        )}
        {modal === "credit" && (
          <>
            <h2>照片來源</h2>
            <p>{q.author}</p>
            <p>照片已縮放並轉為 WebP，沿用原授權。</p>
            <a href={q.link || q.source} target="_blank" rel="noreferrer">
              {q.license}
            </a>
            <p>
              <a href={q.source} target="_blank" rel="noreferrer">
                Wikimedia Commons ↗
              </a>
            </p>
          </>
        )}
        {modal === "timeout" && (
          <>
            <h2>{success ? "時間到，挑戰成功！" : "時間到！"}</h2>
            <p>
              {levels[l]} · 目標 {goal} 人，已逮捕 {caught.length} 人。
              {!success && `還差 ${goal - caught.length} 人就達標了！`}
            </p>
            <button className="primary" onClick={() => open("answers")}>
              揭曉答案
            </button>
            <button className="secondary" onClick={() => open("reset")}>
              重新抽題
            </button>
          </>
        )}
        {modal === "answers" && (
          <>
            <h2>{levels[l]} · 答案揭曉</h2>
            <p>
              {success ? "已達標" : "未達標"} · 已逮捕 {caught.length} 人，目標{" "}
              {goal} 人
            </p>
            {list.map((city, i) => (
              <button
                key={city.i}
                className="answer"
                onClick={() => showDetail(city)}
                aria-haspopup="dialog"
              >
                <img src={photo(city)} alt="" />
                {names[i]}
                {caught.includes(i) && <Check size={16} />}
                <b>
                  {city.zh.split("|")[0]}
                  <small>{city.en}</small>
                </b>
                <ChevronRight size={16} />
              </button>
            ))}
            <button className="primary" onClick={() => open("reset")}>
              重新抽題
            </button>
          </>
        )}
        {modal === "win" && (
          <Finale close={close} reset={() => open("reset")} />
        )}
        {modal === "reset" && (
          <>
            <h2>重新抽題？</h2>
            <p>三個難度都會換成新題目，倒數和逮捕進度會清空。</p>
            <button className="primary" onClick={redraw}>
              確認重新抽題
            </button>
            <button className="secondary" onClick={close}>
              取消
            </button>
          </>
        )}
      </dialog>
      {detail && <Landmark city={detail} dismiss={() => showDetail(null)} />}
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
