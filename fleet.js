// Dimensions in millimetres. Handling coefficients are simulator estimates.
export const fleet = [
  {
    id: "bj24",
    name: "Blackjack 24",
    brand: "Pro Boat",
    shape: "cat",
    length: 609,
    beam: 222.2,
    drive: 12.8,
    top: 16.5,
    cells: 3,
    color: "#ff5727",
    turn: 0.9,
    bank: 0.145,
  },
  {
    id: "bj24v2",
    name: "Blackjack 24 V2",
    brand: "Pro Boat",
    shape: "cat",
    length: 603.25,
    beam: 213.74,
    drive: 15,
    top: 22.65,
    cells: 4,
    color: "#00cbd6",
    turn: 0.93,
    bank: 0.16,
  },
  {
    id: "bj42",
    name: "Blackjack 42",
    brand: "Pro Boat",
    shape: "cat",
    length: 1086,
    beam: 387,
    drive: 15.8,
    top: 26.2,
    cells: 8,
    color: "#ffb31b",
    turn: 0.82,
    bank: 0.13,
  },
  {
    id: "recoil",
    name: "Recoil 2 18",
    brand: "Pro Boat",
    shape: "vee",
    length: 454,
    beam: 123,
    drive: 9.4,
    top: 10.7,
    cells: 3,
    color: "#b0ef23",
    turn: 1.06,
    bank: 0.29,
    auto: true,
  },
  {
    id: "de128",
    name: "DE128",
    brand: "DEERC",
    shape: "sport",
    length: 350,
    beam: 88,
    drive: 7.6,
    top: 10.12,
    cells: 2,
    color: "#1dbaff",
    turn: 1.14,
    bank: 0.265,
    auto: true,
  },
  {
    id: "d2008",
    name: "2008",
    brand: "DEERC",
    shape: "sport",
    length: 356,
    beam: 98,
    estimated: true,
    drive: 8,
    top: 10.2,
    cells: 2,
    color: "#37e464",
    turn: 1.1,
    bank: 0.25,
    auto: true,
  },
  {
    id: "custom",
    name: "Vector",
    brand: "Slipstream",
    shape: "vee",
    turn: 1,
    bank: 0.27,
  },
  {
    id: "swift",
    name: "Swift Jet 32",
    brand: "Slipstream",
    shape: "jet",
    jet: true,
    length: 320,
    beam: 121,
    drive: 8.45,
    top: 9.8,
    cells: 2,
    turn: 1.27,
    bank: 0.19,
    color: "#00dad4",
    auto: true,
  },
  {
    id: "rapids",
    name: "Rapids Jet 51",
    brand: "Slipstream",
    shape: "jet",
    jet: true,
    length: 510,
    beam: 182,
    drive: 12,
    top: 15.8,
    cells: 3,
    turn: 1.18,
    bank: 0.22,
    color: "#ff6822",
  },
];
export function marine(base, hull) {
  const f = fleet[hull];
  if (!f.length)
    return { ...base, ...f, length: base.scale * 920, beam: base.scale * 304 };
  let scale = f.length / 920;
  return {
    ...base,
    ...f,
    scale,
    mass: [1.35, 1.48, 5.2, 0.67, 0.39, 0.43, 0, 0.46, 1.16][hull],
    track: f.beam / 1000,
    wb: f.length * 0.00066,
    cg: scale * 0.068,
  };
}
export function recovery(s, w, enabled, h, gas) {
  if (!enabled || s.beach || s.height > 0.04) {
    s.rescue = 0;
    return false;
  }
  if (!s.rescue && Math.abs(gas) > 0.12) return false;
  s.rescue = (s.rescue || 0) + h;
  if (s.rescue < 1.25) return false;
  let axis = s.tip === "pitch" ? "pitch" : "roll",
    u = Math.min(1, (s.rescue - 1.25) / 1.05);
  s[axis] = s.sign * Math.PI * (1 - u * u * (3 - 2 * u));
  s[axis === "pitch" ? "roll" : "pitch"] *= 0.92;
  if (u === 1)
    Object.assign(s, {
      tip: null,
      crash: null,
      rescue: 0,
      roll: 0,
      pitch: 0,
      v: 0,
      side: 0,
      vy: 0,
      rr: 0,
      pr: 0,
      rate: 0,
      air: false,
      hang: 0,
      steer: 0,
    });
  return true;
}
