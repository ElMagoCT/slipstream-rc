// Nicknames are picked from these lists and never typed, so nobody can enter a
// real name or a message. The server only accepts list positions.
export const first = ["Quick", "Lucky", "Turbo", "Dusty", "Rapid", "Solar", "Copper", "Silent", "Rocket", "Desert", "Electric", "Cosmic", "Steady", "Clever", "Midnight", "Thunder"];
export const second = ["Otter", "Falcon", "Gecko", "Coyote", "Heron", "Badger", "Comet", "Javelina", "Roadrunner", "Marlin", "Bobcat", "Beetle", "Condor", "Puffin", "Mantis", "Cactus"];
export const nick = (a, b) => first[a] + " " + second[b];
export const roll = () => ({ a: Math.floor(Math.random() * first.length), b: Math.floor(Math.random() * second.length), n: 1 + Math.floor(Math.random() * 99) });
// A network code is the host's address, written without look-alike characters.
const set = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
export function packAddress(ip) {
  let n = ip.split(".").reduce((a, b) => a * 256 + +b, 0),
    out = "";
  for (let i = 0; i < 7; i++) {
    out = set[n % 32] + out;
    n = Math.floor(n / 32);
  }
  return out;
}
export function unpackAddress(code) {
  let n = 0;
  for (const c of code) {
    const i = set.indexOf(c);
    if (i < 0) return null;
    n = n * 32 + i;
  }
  if (n >= 2 ** 32) return null;
  const ip = [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256);
  // Only addresses on a home or school network. A code can never point a
  // computer at somewhere on the internet.
  const [a, b] = ip,
    local = a === 10 || a === 127 || (a === 172 && b > 15 && b < 32) || (a === 192 && b === 168) || (a === 169 && b === 254);
  return local ? ip.join(".") : null;
}
export const tidy = (s) => s.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/O/g, "Q").replace(/[I1]/g, "L").replace(/0/g, "Q").slice(0, 7);
