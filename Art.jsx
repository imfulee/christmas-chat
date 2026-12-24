import React from "react";

const elf = [
  "..........kkk...",
  "........kkrrkwk.",
  ".......krrrkkwk.",
  "......krrrk..k..",
  ".....krrrrrk....",
  "....krrrrrrrk...",
  "...kgggggggggk..",
  "...kgggggygggk..",
  "...khhhssshhhk..",
  "ksskhsks sskshkssk".replace(" ", ""),
  ".kshss kss ksshsk.".replaceAll(" ", ""),
  "..khsppssppshk..",
  "...khsskksshk...",
  "....kksssskk....",
  "...krgywwygrk...",
  "..krrggyyggrrk..",
];
const santa = [
  ".........kkkk...",
  ".......k krrrkwk.".replace(" ", ""),
  ".....kkrrrrkkwk.",
  "....krrrrrrkkk..",
  "...krrrrrrrrk...",
  "..kwwwwwwwwwwk..",
  "..kwwwwwwwwwwk..",
  "..kwhhsssshhwk..",
  "..kwssks sksswk..".replace(" ", ""),
  "..kwppksskppwk..",
  "..kwwwsppswwwk..",
  ".krkwwwwwwwwkrk.",
  "krrrkw wkkwwkrrrk".replace(" ", ""),
  "krrrkkwwwwkkrrrk",
  "kkkkkkkkkkkkkkkk",
];
const colors = [
  "#ee4648",
  "#37b878",
  "#a471ee",
  "#ffa431",
  "#5592ff",
  "#fc70ab",
  "#13bbb6",
  "#f67837",
  "#8381ff",
  "#72c750",
];
export function Face({ i = 0, boss = false }) {
  const palette = {
    k: "#22162a",
    s: ["#ffd49c", "#fdb883", "#ffe0ac", "#bd7954"][i % 4],
    p: "#ff856d",
    y: "#ffc039",
    r: colors[i],
    g: i % 2 ? "#f55142" : "#21ab6c",
    h: ["#994327", "#422631", "#df7d29", "#412430", "#f8ca56"][i % 5],
    w: "#fff8e7",
  };
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {(boss ? santa : elf).map((row, y) =>
        [...row].map(
          (v, x) =>
            v !== "." && (
              <rect
                key={x}
                x={x}
                y={y}
                width="1"
                height="1"
                fill={palette[v]}
              />
            ),
        ),
      )}
    </svg>
  );
}
export function Avatar({ i }) {
  return (
    <span className="portrait" style={{ background: colors[i] + "88" }}>
      <Face i={i} />
    </span>
  );
}

function Pine({ x, y, s, lit }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path fill="#121e3b" d="M-2 0v-16h4V0z" />
      {[2, 1, 0].map((n) => (
        <g
          key={n}
          transform={`translate(0 ${n * 10 - 48}) scale(${1 + n * 0.4})`}
        >
          <path
            fill="#0b1d38"
            d="M-1 0h2v4h2v4h2v3h2v3h2v3h-5v-1h-8v1h-5v-3h2v-3h2V8h2V4h2z"
          />
          <path fill="#204466" d="M0 1v10h2v3h-5v1h-5v-1h2v-3h2V8h2V3z" />
          <path
            fill="#7eabdb"
            d="M-1 0h2v4h2v4h2v3h-3v-1h-3v2h-2v1h-4v-2h2V8h2V4h2z"
          />
          <path fill="#d2ecff" d="M-1 0h2v4h1v3h-3v2h-2v2h-2V8h2V4h2z" />
          {lit && (
            <path
              fill={n === 1 ? "#ff6a57" : "#ffcd59"}
              d="M-5 13h2v2h-2zM3 10h2v2H3z"
            />
          )}
        </g>
      ))}
    </g>
  );
}
function Cabin({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill="#43283e" d="M0 0v-20l15-15h25l16 15V0zM35-27v-12h6v12" />
      <path fill="#a3443a" d="M1 0v-19l14-14 14 14V0z" />
      <path fill="#ee5942" d="M17-33h24l17 16H33z" />
      <path fill="#a6c5ee" d="M-4-16v-5l18-17h28l18 17v4H32L15-32 0-16z" />
      <path fill="white" d="M-4-21l18-18h28v4H14L-2-19z" />
      <path
        fill="#ffca54"
        d="M6-13h7v8H6zM18-13h6v8h-6zM34-14h6v8h-6zM46-14h6v8h-6zM13-24h5v5h-5z"
      />
      <path stroke="#5c3242" d="M9-13v8m12 0v-8m16-1v8m12 0v-8" />
    </g>
  );
}
export const Night = React.memo(function Night() {
  let seed = 740;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  return (
    <div className="night">
      {Array.from({ length: 155 }, (_, i) => (
        <i
          key={i}
          style={{
            left: rand() * 100 + "%",
            top: rand() * 100 + "%",
            opacity: rand() * 0.7 + 0.25,
            color: i % 3 ? "#c0dcff" : "#ffdb83",
          }}
        >
          {i % 12 === 0 ? "✦" : ""}
        </i>
      ))}
      <svg className="moon" viewBox="0 0 32 32" shapeRendering="crispEdges">
        <path
          fill="#ffcf65"
          d="M12 2h9v2h-6v3h-3v5h-1v5h2v4h3v2h5v1h5v-2h3v-2h2v4h-3v3h-4v2H11v-2H7v-3H4v-4H2V10h2V7h3V4h5z"
        />
        <path
          fill="#fff3b4"
          d="M12 2h8v2h-7v3h-3v5H9v6h2v4h4v3h10v2H11v-2H7v-3H5v-5H4v-7h2V7h3V4h3z"
        />
      </svg>
      <svg
        className="forest"
        viewBox="0 0 600 110"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
      >
        <path
          fill="#253f69"
          d="M0 33L70 61 112 54 227 89 389 90 490 58 525 63 600 27V110H0Z"
        />
        {Array.from({ length: 65 }, (_, i) => (
          <path
            key={i}
            transform={`translate(${i * 10} ${85 - Math.abs(i - 30) * 1.25}) scale(${rand() * 0.7 + 0.4})`}
            fill="#142b50"
            d="M-10 20L-5 6h-3L0-16 8 6H5L10 20z"
          />
        ))}
        <path fill="#6087bb" d="M0 56L107 76 240 99H377L600 51v65H0z" />
        <Cabin x={43} y={83} />
        <Cabin x={510} y={85} />
        <path
          fill="#9bbde6"
          d="M0 70L56 80 136 86 210 101H389L532 81 600 76V111H0Z"
        />
        {[
          [12, 86, 1.65],
          [36, 93, 1.12],
          [99, 95, 0.84],
          [117, 96, 1.15],
          [148, 100, 0.55],
          [467, 100, 0.86],
          [493, 99, 1.25],
          [514, 90, 0.55],
          [571, 86, 1.6],
          [595, 90, 1.2],
        ].map(([x, y, s], i) => (
          <Pine key={i} {...{ x, y, s, lit: i % 3 === 0 }} />
        ))}
        <path
          fill="#daf0ff"
          d="M0 92L50 87 66 87 180 103 305 108 501 100 585 80H600V111H0Z"
        />
        <path
          fill="#a2c8f2"
          d="M0 94L47 90 119 101 66 96 30 97 0 102zM480 108L560 93 600 89V110Z"
        />
      </svg>
    </div>
  );
});

// A distant layer behind the stories, with a few flakes close to the viewer.
export const ChristmasSky = React.memo(function ChristmasSky() {
  return (
    <>
      {[false, true].map((near) => (
        <div
          key={String(near)}
          aria-hidden="true"
          className={near ? "snow near" : "snow"}
        >
          {Array.from({ length: near ? 26 : 100 }, (_, i) => {
            const size = near ? 4 + (i % 3) : 2 + (i % 4);
            const duration = (near ? 6 : 10) + ((i * 13) % 7);
            return (
              <i
                key={i}
                style={{
                  left: ((i * 37.23) % 100) + "%",
                  width: size,
                  height: size,
                  opacity: 0.35 + (i % 5) / 8,
                  animationDuration: duration + "s",
                  animationDelay: -((i * 7.71) % duration) + "s",
                  "--drift": (i % 2 ? 1 : -1) * (18 + (i % 47)) + "px",
                }}
              />
            );
          })}
        </div>
      ))}
      <div className="flight" aria-hidden="true">
        <svg viewBox="0 0 88 44" shapeRendering="crispEdges">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path
              key={i}
              fill="#ffdb76"
              opacity={0.25 + i * 0.12}
              transform={`translate(${4 + i * 5} ${22 + ((i * 11) % 16)}) scale(${i % 2 ? 0.45 : 0.85})`}
              d="M-1-4h2v3h3v2H1v3h-2V1h-3v-2h3z"
            />
          ))}
          <g fill="#773821">
            <path
              className="hoof"
              d="M43 28h5v6h-4v3h-6v2h-5v-4h4v-2h6zM61 29h4v4h6v4h-5v-2h-5z"
            />
            <path
              className="hoof back"
              fill="#ba6334"
              d="M47 29h5v7h-4v4h-6v-4h5zM59 28h6v5h8v3h-9v-2h-5z"
            />
          </g>
          <path
            fill="#61311e"
            d="M66 17V8h-3V3h2v4h3V2h2v8h-2v7zM72 16V8h2V2h2v5h3V4h2v6h-6v6z"
          />
          <path
            fill="#d98a43"
            stroke="#582234"
            d="M39 25h21v-5h5v-4h-3v-4h6v2h9v5h6v5h-9v3h-6v5H43v-3h-4z"
          />
          <path
            fill="#ffebc0"
            d="M74 20h8v4h-8zM36 22h5v4h-5zM44 30h18v2H44z"
          />
          <path fill="#21152a" d="M73 16h2v3h-2z" />
          <path fill="#f0393c" d="M63 22h4v2h4v3h-6v-2h-2zM80 18h5v5h-5z" />
          <path fill="#ffd850" d="M65 26h4v4h-4z" />
          <path fill="#178258" d="M36 16h10v8H34v-6h2z" />
          <g transform="translate(39 1)">
            <svg width="24" height="24">
              <Face boss />
            </svg>
          </g>
          <path fill="#362037" d="M49 24h5v4h3v3h-8z" />
        </svg>
      </div>
    </>
  );
});
