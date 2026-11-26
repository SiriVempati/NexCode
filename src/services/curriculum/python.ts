import { buildModules, M } from './helpers';
const mods: M[] = [
['Foundations: Syntax, Types & I/O',[
['Variables, Dynamic Typing & Numbers','Python is dynamically typed: names are references to objects and may be rebound to any type. int is arbitrary precision; / always returns float, // floors.',String.raw`x = 10
x = "ten"          # rebinding is fine
print(type(10 / 2), 10 // 3, 2 ** 100)`,['What does 7 // 2 return?',['3.5','3','4','2'],1,'// is floor division, so 7 // 2 is 3.']],
['Strings, f-strings & Input/Output','Strings are immutable sequences. f-strings embed expressions; input() always returns str.',String.raw`name = input().strip()
print(f"Hello {name.title()}! len={len(name)}")
print("a,b,c".split(","), "-".join(["x","y"]))`,['What type does input() return?',['int','str','depends on input','bytes'],1,'input() always returns a string; convert explicitly.']]]],
['Control Flow & Comprehensions',[
['Conditionals and Loops','if/elif/else, for over iterables, while with break/continue and the loop else clause.',String.raw`for n in range(2, 20):
    for d in range(2, n):
        if n % d == 0:
            break
    else:
        print(n, "is prime")`,['When does a for-loop else block run?',['Always','When the loop ends without break','Only on break','Never'],1,'else runs if the loop was not terminated by break.']],
['List, Dict & Set Comprehensions','Comprehensions build collections declaratively and are usually faster than append loops.',String.raw`squares = [x*x for x in range(10) if x % 2 == 0]
freq = {c: "banana".count(c) for c in set("banana")}
uniq = {len(w) for w in ["a", "bb", "cc"]}`,['Which builds a dict?',['[k for k in d]','{k: v for k, v in pairs}','(k for k in d)','{k for k in d}'],1,'Curly braces with key: value make a dict comprehension.']]]],
['Data Structures: list, tuple, dict, set',[
['Lists and Tuples','Lists are mutable dynamic arrays (append O(1) amortized, insert O(n)); tuples are immutable and hashable.',String.raw`a = [3, 1, 2]
a.sort(); a.append(9)
t = (1, 2); x, y = t
print(a[::-1], a[1:3], t)`,['Which is hashable?',['list','dict','tuple of ints','set'],2,'Immutable tuples of hashables can be dict keys; lists cannot.']],
['Dictionaries, Sets & collections','dict and set give average O(1) lookups. collections adds Counter, defaultdict, deque and OrderedDict.',String.raw`from collections import Counter, defaultdict, deque
c = Counter("mississippi")
g = defaultdict(list); g["a"].append(1)
q = deque([1, 2]); q.appendleft(0)
print(c.most_common(2))`,['Average cost of key lookup in a dict?',['O(n)','O(log n)','O(1)','O(n log n)'],2,'Hash tables give O(1) average lookups.']]]],
['Functions, Scope & Closures',[
['Arguments, *args/**kwargs & Defaults','Python supports positional, keyword, default, variadic and keyword-only parameters. Never use a mutable default value.',String.raw`def f(a, b=2, *args, key=None, **kw):
    return a, b, args, key, kw
def bad(x, acc=[]):      # shared across calls!
    acc.append(x); return acc`,['Why is acc=[] a bad default?',['It is slow','The list is created once and shared','Syntax error','It is read-only'],1,'Defaults are evaluated once at definition time.']],
['Closures, Lambdas & LEGB','Name lookup follows Local, Enclosing, Global, Built-in. nonlocal rebinds enclosing variables.',String.raw`def counter():
    n = 0
    def inc():
        nonlocal n
        n += 1
        return n
    return inc
c = counter(); c(); print(c())   # 2`,['What does nonlocal do?',['Creates a global','Rebinds a variable in the enclosing function','Deletes a name','Imports a module'],1,'nonlocal binds to the nearest enclosing function scope.']]]],
['Object-Oriented Programming',[
['Classes, Dunder Methods & Properties','Classes bundle data and behavior. Dunders (__init__, __repr__, __eq__, __len__) hook into language syntax; @property gives controlled attributes.',String.raw`class Vec:
    def __init__(self, x, y): self.x, self.y = x, y
    def __add__(self, o): return Vec(self.x + o.x, self.y + o.y)
    def __repr__(self): return f"Vec({self.x}, {self.y})"
print(Vec(1, 2) + Vec(3, 4))`,['Which dunder implements the + operator?',['__plus__','__add__','__sum__','__concat__'],1,'__add__ is called for a + b.']],
['Inheritance, MRO, ABCs & dataclasses','Python supports multiple inheritance resolved by C3 MRO. abc defines abstract interfaces; @dataclass generates boilerplate.',String.raw`from abc import ABC, abstractmethod
from dataclasses import dataclass
class Shape(ABC):
    @abstractmethod
    def area(self): ...
@dataclass
class Sq(Shape):
    s: float
    def area(self): return self.s ** 2`,['What does an @abstractmethod force?',['Static binding','Subclasses to override it before instantiation','Private access','Faster calls'],1,'Instantiating a class with unimplemented abstract methods raises TypeError.']]]],
['Iterators, Generators & Decorators',[
['Iterators and Generators','Generators produce values lazily with yield, keeping O(1) memory for large streams.',String.raw`def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
from itertools import islice
print(list(islice(fib(), 10)))`,['What does yield do?',['Returns and ends the function','Pauses the function and produces a value','Raises an error','Imports a generator'],1,'yield suspends the function and resumes on the next request.']],
['Decorators & functools','A decorator wraps a function to add behavior. Use functools.wraps to keep metadata; lru_cache memoizes.',String.raw`import functools, time
def timed(fn):
    @functools.wraps(fn)
    def w(*a, **k):
        t = time.perf_counter(); r = fn(*a, **k)
        print(fn.__name__, time.perf_counter() - t); return r
    return w
@functools.lru_cache(maxsize=None)
def fib(n): return n if n < 2 else fib(n-1) + fib(n-2)`,['@dec above def f is equivalent to?',['f = dec(f)','dec = f(dec)','f = f(dec)','dec(f) only once'],0,'The decorator syntax rebinds f to dec(f).']]]],
['Errors, Files & Context Managers',[
['Exceptions','try/except/else/finally; raise custom exceptions deriving from Exception; catch specific types.',String.raw`class InsufficientFunds(Exception): pass
def withdraw(bal, amt):
    if amt > bal: raise InsufficientFunds(f"need {amt - bal} more")
    return bal - amt
try: withdraw(10, 50)
except InsufficientFunds as e: print("error:", e)
finally: print("done")`,['Which block always runs?',['except','else','finally','try only'],2,'finally runs whether or not an exception occurred.']],
['File I/O, JSON & with','with guarantees cleanup. Use pathlib for paths and json for serialization.',String.raw`import json
from pathlib import Path
p = Path("data.json")
p.write_text(json.dumps({"a": 1}))
with p.open() as f:
    print(json.load(f))`,['Why use with open(...)?',['Faster reads','The file is closed automatically','Enables binary mode','Locks the disk'],1,'The context manager closes the file even when errors occur.']]]],
['Modules, Packages & Typing',[
['Modules, venv & pip','Every .py file is a module; packages are folders with __init__.py. Use venv per project and pip for dependencies.',String.raw`# python -m venv .venv && source .venv/bin/activate
# pip install requests
import math, random
from collections import namedtuple
if __name__ == "__main__":
    print(math.sqrt(16))`,['What does if __name__ == "__main__" do?',['Runs code only when the file is executed directly','Imports main','Marks a private module','Creates a package'],0,'It guards code from running on import.']],
['Type Hints & Testing with pytest','Type hints document intent and enable mypy. pytest discovers test_* functions and uses plain asserts.',String.raw`def avg(xs: list[float]) -> float:
    return sum(xs) / len(xs)
def test_avg():
    assert avg([1, 2, 3]) == 2`,['Do type hints change runtime behavior?',['Yes, they are enforced','No, they are not enforced by default','Only for classes','Only in loops'],1,'CPython ignores hints at runtime; tools like mypy check them.']]]],
['Concurrency & Async',[
['Threads, Processes & the GIL','The GIL lets one thread run Python bytecode at a time. Use threads for I/O, multiprocessing for CPU work.',String.raw`from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor
def sq(n): return n * n
with ProcessPoolExecutor() as ex:
    print(list(ex.map(sq, range(5))))`,['Best fit for CPU-bound parallelism in CPython?',['threading','multiprocessing','asyncio','time.sleep'],1,'Separate processes bypass the GIL.']],
['asyncio Basics','async def defines coroutines; await yields to the event loop; gather runs coroutines concurrently.',String.raw`import asyncio
async def job(n):
    await asyncio.sleep(0.1)
    return n * 2
async def main():
    print(await asyncio.gather(job(1), job(2), job(3)))
asyncio.run(main())`,['What does await do?',['Blocks the whole program','Suspends this coroutine until the awaitable finishes','Starts a new process','Compiles code'],1,'It yields control to the event loop while waiting.']]]],
['Python for the Real World',[
['Standard Library Toolbox','datetime, re, itertools, heapq, bisect and argparse cover most scripting needs.',String.raw`import re, heapq, bisect
print(re.findall(r"\d+", "a1b22c333"))
h = []; heapq.heappush(h, 5); heapq.heappush(h, 1)
print(heapq.heappop(h), bisect.bisect_left([1,3,5], 4))`,['heapq implements which structure?',['Max-heap list','Min-heap on a list','Hash map','Trie'],1,'heapq is a min-heap; negate values for max-heap behavior.']],
['Web APIs & Data with pandas (Intro)','Use requests for HTTP, FastAPI/Flask for services, and pandas for tabular data.',String.raw`import pandas as pd
df = pd.DataFrame({"city": ["A", "B", "A"], "sales": [10, 20, 30]})
print(df.groupby("city")["sales"].sum())`,['Which call aggregates per group in pandas?',['df.sort()','df.groupby(...).sum()','df.map()','df.merge()'],1,'groupby splits data, then sum aggregates each group.']]]],
];
export const PYTHON_MODULES = buildModules('py', 'python', mods);
