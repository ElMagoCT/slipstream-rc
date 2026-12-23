// All sound is synthesised, so nothing has to download. Motor pitch follows
// wheel or propeller speed, not ground speed: you can hear wheelspin and a
// propeller leaving the water.
const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
// Tests pass an offline context. The game uses the speakers.
export function engineRoom(ac = new AudioContext()) {
  const out = ac.createGain(),
    bells = ac.createGain(),
    limit = ac.createDynamicsCompressor(),
    guard = ac.createWaveShaper();
  out.gain.value = 0;
  // Everything ends in the same limiter, then a curve that is straight up to
  // 0.7 and can never pass 0.88, whatever happens at once.
  const curve = new Float32Array(4097);
  for (let i = 0; i < 4097; i++) {
    const x = (i / 2048 - 1) * 2,
      a = Math.abs(x);
    curve[i] = Math.sign(x) * (a < 0.7 ? a : 0.7 + 0.18 * Math.tanh((a - 0.7) / 0.18));
  }
  guard.curve = curve;
  // The shaper reads -1 to 1. Halving first gives it room for twice that.
  const half = ac.createGain();
  half.gain.value = 0.5;
  out.connect(limit);
  bells.connect(limit);
  limit.connect(half).connect(guard).connect(ac.destination);
  const noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate),
    data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const gain = (v, to) => {
    const g = ac.createGain();
    g.gain.value = v;
    g.connect(to);
    return g;
  };
  const tone = (type, to, detune = 0) => {
    const o = ac.createOscillator();
    o.type = type;
    o.detune.value = detune;
    o.connect(to);
    o.start();
    return o;
  };
  const hiss = (type, q, to) => {
    const src = ac.createBufferSource(),
      f = ac.createBiquadFilter(),
      g = gain(0, to);
    src.buffer = noise;
    src.loop = true;
    src.loopStart = Math.random();
    f.type = type;
    f.Q.value = q;
    src.connect(f).connect(g);
    src.start();
    return { f, g };
  };
  const body = ac.createBiquadFilter();
  body.type = "lowpass";
  body.Q.value = 0.8;
  const motor = gain(0, out);
  body.connect(motor);
  const saw = gain(0.34, body),
    tri = gain(0.5, body),
    whine = gain(0.1, motor);
  const oscs = [
    [tone("sawtooth", saw), 1],
    [tone("sawtooth", saw, 9), 1],
    [tone("triangle", tri), 0.5],
    [tone("sine", whine), 5.03],
  ];
  const road = hiss("bandpass", 0.5, out),
    scrub = hiss("bandpass", 2.6, out),
    rush = hiss("lowpass", 0.3, out),
    wash = hiss("bandpass", 0.7, out);
  // Glide at least as long as a frame lasts, so a slow screen gives a smooth
  // pitch instead of a staircase.
  let frame = 1 / 60,
    lastTime = 0;
  const set = (p, v, t = 0.04) => p.setTargetAtTime(v, ac.currentTime, Math.max(t, frame * 0.9));
  let quiet = 0;
  function hit(force, wet) {
    if (ac.currentTime < quiet || force < 0.4) return;
    quiet = ac.currentTime + 0.07;
    const src = ac.createBufferSource(),
      f = ac.createBiquadFilter(),
      g = ac.createGain(),
      t = ac.currentTime,
      k = clamp(force / 6);
    src.buffer = noise;
    f.type = "lowpass";
    f.frequency.setValueAtTime(wet ? 1500 : 900 + 900 * k, t);
    f.frequency.exponentialRampToValueAtTime(wet ? 240 : 110, t + (wet ? 0.34 : 0.16));
    g.gain.setValueAtTime(0.25 + 1.5 * k, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (wet ? 0.42 : 0.2));
    src.connect(f).connect(g).connect(out);
    src.start(t, Math.random(), 0.5);
    if (!wet) {
      const o = ac.createOscillator(),
        og = ac.createGain();
      o.frequency.setValueAtTime(150, t);
      o.frequency.exponentialRampToValueAtTime(48, t + 0.12);
      og.gain.setValueAtTime(0.6 * k, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(og).connect(out);
      o.start(t);
      o.stop(t + 0.18);
    }
  }
  // Start lights. They follow the volume slider like everything else.
  function beep(freq, length = 0.12, level = 0.4, volume = 24) {
    if (volume <= 0) return;
    level *= 0.85 * (volume / 100) ** 0.75;
    const o = ac.createOscillator(),
      g = ac.createGain(),
      t = ac.currentTime;
    o.type = "triangle";
    o.frequency.value = freq;
    g.gain.setValueAtTime(level, t);
    g.gain.setTargetAtTime(0, t + length, 0.03);
    o.connect(g).connect(bells);
    o.start(t);
    o.stop(t + length + 0.2);
  }
  function update(s, spec, input, volume, live, far = 0) {
    const t = ac.currentTime;
    if (t > lastTime) frame = clamp(t - lastTime, 1 / 240, 0.2);
    lastTime = t;
    // If frames stop, for example in a minimised window during a race, the
    // engine must not drone on. Each frame puts the fade off a little longer.
    out.gain.cancelScheduledValues(t);
    set(out.gain, live ? (volume / 100) * 0.62 * (1 / (1 + far * 0.05)) : 0, 0.05);
    out.gain.setTargetAtTime(0, t + 0.5, 0.12);
    if (!live) return;
    const boat = spec.boat,
      speed = Math.hypot(s.v, s.side),
      throttle = Math.abs(s.motor ?? input[1]);
    // Electrical speed as a share of the top speed of this vehicle.
    let turn = boat
      ? throttle * (0.45 + 0.4 * clamp(speed / spec.top)) + (1 - (s.bite ?? 1)) * throttle * 0.55
      : Math.abs(s.ws ?? s.v) / spec.top;
    if (s.sunk || s.crash) turn = boat ? throttle * 0.9 : turn * 0.4;
    turn = clamp(turn, 0, 1.5);
    const size = clamp(1.25 - spec.scale * 0.42, 0.7, 1.2),
      f = (58 + 620 * turn) * size;
    for (const [o, k] of oscs) set(o.frequency, Math.min(9000, f * k), 0.025);
    set(body.frequency, 260 + 2600 * throttle + 1500 * turn, 0.05);
    set(motor.gain, turn < 0.004 && throttle < 0.02 ? 0 : 0.1 + 0.3 * throttle + 0.12 * turn);
    set(whine.gain, 0.03 + 0.1 * turn);
    const grounded = !s.air && !s.crash;
    if (boat || s.skimming) {
      set(rush.f.frequency, 300 + speed * 110);
      set(rush.g.gain, grounded ? clamp(speed / 11) * 0.8 : 0.02);
      set(wash.f.frequency, 900 + 1500 * throttle);
      set(wash.g.gain, grounded ? 0.26 * throttle * (s.bite ?? 1) + clamp(Math.abs(s.side) / 3) * 0.3 : 0);
      set(road.g.gain, 0);
      set(scrub.g.gain, 0);
    } else {
      const soft = ["grass", "sand", "desert", "dirt", "gravel", "track"].includes(s.tread);
      set(road.f.frequency, (soft ? 260 : 620) + speed * (soft ? 45 : 95));
      set(road.g.gain, grounded ? clamp(speed / 14) * (soft ? 0.95 : 0.5) : 0);
      const slide = clamp(s.slip * 1.2 + (Math.abs(s.side) - 0.6) * 0.32);
      set(scrub.f.frequency, (soft ? 700 : 1350) + slide * 500);
      set(scrub.g.gain, grounded ? slide * (soft ? 1.25 : 1.9) * clamp(speed + s.slip * 3) : 0, 0.03);
      set(rush.g.gain, 0);
      set(wash.g.gain, 0);
    }
    if (s.knock > 0.6) hit(s.knock, false);
    if (s.thump > 1.1) hit(s.thump * 0.8, false);
  }
  return { ac, update, hit, beep, stems: { motor, road: road.g, scrub: scrub.g, rush: rush.g, wash: wash.g }, resume: () => ac.resume() };
}
