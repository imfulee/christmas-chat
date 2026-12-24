import React, { useState, useEffect, memo } from "react";
import { Face } from "./Art";

const cast = Array.from({ length: 10 }, (_, i) => i);
const Backdrop = memo(function Backdrop() {
  return (
    <>
      <defs>
        {cast.concat(10).map((i) => (
          <g id={"sprite" + i} key={i}>
            <svg width="16" height="16">
              <Face i={i % 10} boss={i === 10} />
            </svg>
          </g>
        ))}
        <g id="fir">
          <path
            fill="#16385a"
            d="M-4 0v-15h-18v-5h4v-6h4v-5h-5v-4h5v-6h4v-6h-4v-4h5v-7h4v-6h3v-7h4v7h3v6h4v7h5v4h-4v6h4v6h5v4h-5v5h4v6h4v5H4V0Z"
          />
          <path
            fill="#b7e3ff"
            d="M-2-72h4v8h3v6h4v7h5v4H5v-4h-8v5h-11v-5h5v-7h4v-6h3zM-14-36h7v-5h5v4h9v4h9v4H4v-3H-7v4h-12v-4h5z"
          />
        </g>
      </defs>
      <path fill="#10214c" d="M0 0H320V180H0z" />
      <path
        fill="#304d86"
        d="M0 90V66h12V56h15V46h10v10h15v10h14v10h40V66h18V56h16v10h21v10h30V66h27V56h20V46h19V36h9v10h17v10h15v10h22v50H0z"
      />
      <path
        fill="#ffdf86"
        d="M255 10h14v4h5v6h4v13h-4v5h-5v4h-14v-4h-6v-5h-3V20h3v-6h6z"
      />
      <path fill="#98c2eb" d="M0 88h64v6h59v7h79V90h58V79h60v102H0z" />
      {[4, 37, 80, 98, 162, 201, 227, 291, 317].map((x, i) => (
        <use
          key={i}
          href="#fir"
          transform={`translate(${x} ${97 + (i % 3) * 4}) scale(${i % 2 ? 0.72 : 1})`}
        />
      ))}
      <path fill="#e1f4ff" d="M0 91h44v5h54v9h63v-6h67v-6h42v-5h50v92H0Z" />
      <path fill="#bcdaf2" d="M0 159h53v6h42v4h99v-4h73v-6h53v21H0z" />
    </>
  );
});
const lines = [
  [0, "聖誕老人：「十個都抓到了！」"],
  [18, "「嘿嘿，北極最厲害的果然是我！」"],
  [39, "Mochi：「噓……這個結，拉一下就好。」"],
  [63, "「解開了！大家跟我走！」"],
  [84, "精靈們：「放假囉——！」"],
  [105, "聖誕老人：「咦？我的精靈呢？」"],
  [121, "「你、你們給我回來！！」"],
  [148, "十個精靈又溜了。明年記得打死結！"],
];
function Scene({ f }) {
  const angry = f >= 121,
    proud = f < 105,
    hop = angry ? [0, 5, 11, 12, 9, 3, 0, 0][f % 8] : 0;
  const shake = angry ? (f % 2 ? 2 : -2) : 0;
  const loose = Math.min(1, Math.max(0, (f - 48) / 14));
  return (
    <svg
      viewBox="0 0 320 180"
      role="img"
      aria-label="得意的聖誕老人沒注意到 Mochi 偷偷鬆綁，精靈全逃走了，聖誕老人氣得跳腳。"
      shapeRendering="crispEdges"
    >
      <Backdrop />
      {Array.from({ length: 54 }, (_, i) => (
        <rect
          key={i}
          x={(i * 83 + Math.floor(f / 3)) % 320}
          y={(i * 47 + f * (1 + (i % 2))) % 168}
          width={1 + (i % 2)}
          height={1 + (i % 2)}
          fill="white"
        />
      ))}
      <rect x="14" y="141" width="71" height="5" fill="#96bde2" />
      <g
        transform={`translate(${16 + shake} ${52 - hop + (proud && f % 6 < 3 ? 2 : 0)}) scale(4)`}
      >
        <path fill="#281d35" d="M2 18h5v5H1v-2h1zM10 18h4v3h2v2h-6z" />
        <path fill="#de3344" d="M1 13h14v7H1z" />
        <path fill="#331d30" d="M1 16h14v2H1z" />
        <path fill="#ffca51" d="M6 16h4v2H6z" />
        <use href="#sprite10" />
        {proud ? (
          <>
            <path fill="#ffd49c" d="M5 8h6v2H5z" />
            <path stroke="#271834" fill="none" d="M4 9l1-1 1 1m3 0 1-1 1 1" />
            <path
              fill="#571d32"
              d={f % 6 < 3 ? "M6 12h4v2H6z" : "M6 12h4v1H6z"}
            />
          </>
        ) : angry ? (
          <>
            <path fill="#fa6353" d="M4 7h8v3H4z" />
            <path
              fill="#291831"
              d="M3 6h2v1h2v3H5V8H3zm10 0h-2v1H9v3h2V8h2zM5 12h6v2H5z"
            />
            <path fill="white" d="M6 12h4v1H6z" />
          </>
        ) : (
          <path fill="#271834" d="M5 8h2v2H5zm5 0h2v2h-2zm-3 4h2v2H7z" />
        )}
        {[-1, 1].map((d) => (
          <g
            key={d}
            transform={`translate(${d === 1 ? 14 : 2} 15) scale(${d} 1) rotate(${angry ? -60 : proud ? -30 : 15})`}
          >
            <path fill="#de3344" d="M0-1h3v3H0z" />
            <path fill="white" d="M3-1h2v3H3z" />
            <path fill="#17956e" d="M5-2h2v4H5z" />
          </g>
        ))}
      </g>
      {proud &&
        f > 15 &&
        [0, 1, 2].map((i) => (
          <path
            key={i}
            transform={`translate(${12 + 35 * i} ${24 + ((f + i * 5) % 15)})`}
            fill="#ffda58"
            d="M-1-7h2v5h2v1h4v2H3v1H1v5h-2V2h-2V1h-4v-2h4v-1h2z"
          />
        ))}
      {!proud && (
        <text
          x="49"
          y="33"
          textAnchor="middle"
          fontSize="28"
          fontWeight="1000"
          fill={angry ? "#ff6155" : "#fff"}
        >
          {angry ? "!!!" : "?"}
        </text>
      )}
      {angry &&
        [0, 1].map((i) => (
          <g
            key={i}
            transform={`translate(${i ? 89 : 10} ${84 - (f % 8) * 6})`}
            opacity={1 - (f % 8) / 9}
          >
            <path fill="white" d="M-5-8H6v4h5v8H6v5H-5V4h-5v-8h5z" />
          </g>
        ))}
      {[0, 1].map((row) => {
        const freed =
          row === 0 ? Math.min(1, Math.max(0, (f - 65) / 10)) : loose;
        const y = 79 + row * 43;
        return (
          <g key={row}>
            {cast.slice(row * 5, row * 5 + 5).map((i) => {
              const run = Math.max(0, f - 77 - (4 - (i % 5)) * 3 - row * 3);
              // Mochi steps up to the other knot before joining the escape.
              const step =
                i === 5
                  ? Math.max(0, Math.min(1, (f - 61) / 5, (83 - f) / 7))
                  : 0;
              const x = 102 + (i % 5) * 41 + run * 11 - Math.round(step * 20);
              const bounce = run
                ? [0, 4, 7, 4][run % 4]
                : i === 5 && f > 38 && f < 62
                  ? f % 4
                  : 0;
              return (
                <g
                  key={i}
                  transform={`translate(${x} ${y - Math.round(step * 24)})`}
                >
                  <rect x="-1" y="34" width="33" height="4" fill="#a2c3e0" />
                  <g transform={`translate(0 ${-bounce}) scale(2)`}>
                    <path
                      fill="#32213b"
                      d={
                        run % 4 >= 2
                          ? "M0 16h6v2H0zM10 17h6v2h-6z"
                          : "M3 16h4v3H2v-2h1zM9 16h4v1h1v2H9z"
                      }
                    />
                    <use href={"#sprite" + ((i + 5) % 10)} />
                  </g>
                </g>
              );
            })}
            <g transform={`translate(0 ${y + 28 + Math.round(11 * freed)})`}>
              {[0, 4].map((n) => (
                <path
                  key={n}
                  stroke={n ? "#894528" : "#c9772e"}
                  strokeWidth="3"
                  fill="none"
                  d={`M${98 + freed * 32} ${n}q40 ${freed * 6} 80 0t${127 - freed * 65} 0`}
                />
              ))}
              {freed < 1 && (
                <g transform={`translate(${114 + freed * 26} 1)`}>
                  <path
                    fill="none"
                    stroke="#ffcb69"
                    strokeWidth="3"
                    d="M0 0l-8-6v7h16v-7zM0 0l-5 8m5-8 7 7"
                  />
                </g>
              )}
            </g>
          </g>
        );
      })}
      {f >= 39 && f < 76 && (
        <g
          transform={`translate(${110 + Math.floor((f < 62 ? loose : Math.max(0, (66 - f) / 4)) * 20) + (f % 4)} ${f < 62 ? 149 : 149 - Math.min(41, (f - 62) * 10)})`}
        >
          <path
            stroke="#6d3927"
            strokeWidth="2"
            fill="#ffe0ae"
            d="M0 0h8v4h4v7H0z"
          />
          <path
            stroke="#ffb42f"
            strokeWidth="3"
            d="M-4 1l-7-5m8 11h-10m11 5-7 6"
          />
        </g>
      )}
    </svg>
  );
}
export default function Finale({ close, reset }) {
  const [frame, setFrame] = useState(0);
  const playing = frame < 155;
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setFrame((n) => n + 1), 80);
    return () => clearInterval(id);
  }, [playing]);
  return (
    <>
      <h2>全員逮捕！ · 10 / 10</h2>
      <Scene f={frame} />
      <p aria-live="polite">{lines.filter(([n]) => frame >= n).at(-1)[1]}</p>
      <div>
        <button className="secondary" onClick={close}>
          回顧動態
        </button>
        {frame >= 148 && (
          <button className="secondary" onClick={() => setFrame(0)}>
            重播
          </button>
        )}
        {frame >= 148 ? (
          <button className="primary" onClick={reset}>
            重新抽題
          </button>
        ) : (
          <button className="secondary" onClick={() => setFrame(155)}>
            跳過動畫
          </button>
        )}
      </div>
    </>
  );
}
