import { buildModules, M } from './helpers';
const mods: M[] = [
['JavaScript Core',[
['Variables, Types & Coercion','Use const/let (block scoped), never var. Primitives: number, string, boolean, null, undefined, symbol, bigint. Prefer === to avoid coercion.',String.raw`const a = 0.1 + 0.2;
console.log(a === 0.3, typeof null, [] + {}, "5" * 2, 1 == "1", 1 === "1");`,['Why use === over ==?',['Faster','No type coercion','Works with objects only','It is required'],1,'=== compares without implicit conversion.']],
['Functions, Closures & this','Functions are first-class. Closures capture variables; arrow functions inherit this lexically.',String.raw`function counter() { let n = 0; return () => ++n; }
const c = counter(); c();
console.log(c());   // 2`,['What does a closure capture?',['Values only','Variables from its lexical scope','Global state only','The call stack'],1,'It keeps the enclosing variables alive.']]]],
['Objects, Arrays & Modern Syntax',[
['Destructuring, Spread & Array Methods','map/filter/reduce transform arrays without mutation; destructuring and spread keep code concise.',String.raw`const users = [{n: "a", age: 20}, {n: "b", age: 31}];
const names = users.filter(u => u.age > 25).map(({n}) => n);
const total = [1, 2, 3].reduce((s, x) => s + x, 0);
const merged = {...users[0], age: 21};`,['reduce returns?',['Always an array','A single accumulated value','A promise','Nothing'],1,'It folds an array into one value.']],
['Prototypes, Classes & Modules','Classes are syntax over prototypes. ES modules use import/export.',String.raw`class Animal {
  constructor(name) { this.name = name; }
  speak() { return this.name + " makes a sound"; }
}
class Dog extends Animal { speak() { return super.speak() + ": woof"; } }
export default Dog;`,['JavaScript inheritance is based on?',['Classes only','Prototype chains','Interfaces','Templates'],1,'Objects delegate to their prototype.']]]],
['Asynchronous JavaScript',[
['Event Loop, Callbacks & Promises','JS is single-threaded: the call stack runs, then microtasks (promises), then macrotasks (timers).',String.raw`console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);   // 1 4 3 2`,['Order for the snippet?',['1 2 3 4','1 4 3 2','1 3 4 2','4 1 2 3'],1,'Microtasks run before timers.']],
['async/await & Error Handling','async functions return promises; use try/catch and Promise.all for parallelism.',String.raw`async function load(urls) {
  try {
    const rs = await Promise.all(urls.map(u => fetch(u)));
    return await Promise.all(rs.map(r => r.json()));
  } catch (e) { console.error(e); return []; }
}`,['Promise.all rejects when?',['All fail','Any input rejects','Never','All succeed'],1,'It fails fast on the first rejection.']]]],
['DOM & Browser APIs',[
['DOM Selection, Events & Delegation','querySelector selects elements; event delegation uses one listener on a parent.',String.raw`document.querySelector("#list").addEventListener("click", e => {
  const li = e.target.closest("li");
  if (li) li.classList.toggle("done");
});`,['Why delegate events?',['Less memory and works for dynamic children','Faster CSS','Avoids bubbling','Required by DOM'],0,'One listener handles many (even future) children.']],
['fetch, Storage & Web Workers','fetch calls HTTP APIs; localStorage persists strings; workers run CPU work off the main thread.',String.raw`const r = await fetch("/api/items");
const data = await r.json();
localStorage.setItem("items", JSON.stringify(data));
const saved = JSON.parse(localStorage.getItem("items") ?? "[]");`,['localStorage stores?',['Objects','Strings','Blobs only','Functions'],1,'Serialize objects with JSON.stringify.']]]],
['TypeScript Essentials',[
['Types, Interfaces & Unions','TypeScript adds static types erased at compile time. Unions and narrowing model variants safely.',String.raw`type Shape = {kind: "c"; r: number} | {kind: "s"; w: number};
function area(s: Shape): number {
  return s.kind === "c" ? Math.PI * s.r ** 2 : s.w ** 2;
}
interface User { id: number; name?: string }`,['TypeScript types exist at?',['Runtime','Compile time only','Both','Neither'],1,'They are erased in emitted JavaScript.']],
['Generics, Utility Types & tsconfig','Generics build reusable typed code; Partial, Pick, Omit and Record transform types; strict mode catches bugs.',String.raw`function first<T>(xs: T[]): T | undefined { return xs[0]; }
type U = {id: number; name: string; age: number};
type Draft = Partial<Pick<U, "name" | "age">>;`,['Partial<T> makes properties?',['Required','Optional','Readonly','Private'],1,'Every property becomes optional.']]]],
['Node.js & Backend',[
['Modules, npm & the fs/http APIs','Node runs JS outside the browser; npm manages packages; avoid blocking the event loop with sync I/O.',String.raw`import { readFile } from "node:fs/promises";
import http from "node:http";
http.createServer(async (req, res) => {
  res.end(await readFile("index.html"));
}).listen(3000);`,['Why avoid readFileSync on servers?',['It is removed','It blocks the event loop','It is insecure','It needs root'],1,'It stalls every other request.']],
['Express, REST & Authentication','Express routes map HTTP verbs to handlers; use middleware, validation and hashed passwords + JWT/sessions.',String.raw`import express from "express";
const app = express(); app.use(express.json());
app.get("/api/users/:id", (req, res) => res.json({ id: req.params.id }));
app.post("/api/users", (req, res) => res.status(201).json(req.body));
app.listen(5000);`,['Status code for created resource?',['200','201','204','301'],1,'201 Created is standard for POST that creates.']]]],
['React & Tooling',[
['Components, State & Effects','React renders UI from state; useState holds state, useEffect syncs with external systems.',String.raw`function Counter() {
  const [n, setN] = React.useState(0);
  React.useEffect(() => { document.title = "Count " + n; }, [n]);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}`,['useEffect with [] runs?',['Every render','Once after first render','Never','Before render'],1,'An empty dependency array means mount only.']],
['Testing, Bundling & Performance','Jest/Vitest test units; Vite/webpack bundle; memoize expensive work and debounce events.',String.raw`import { test, expect } from "vitest";
const add = (a, b) => a + b;
test("adds", () => expect(add(1, 2)).toBe(3));
const debounce = (f, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };`,['Debounce does what?',['Runs on every event','Delays until events stop for a period','Cancels forever','Runs in parallel'],1,'It collapses bursts into one call.']]]],
];
export const JS_MODULES = buildModules('js', 'javascript', mods);
