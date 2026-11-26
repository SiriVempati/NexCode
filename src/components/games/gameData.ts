import { TECHNICAL_GAMES } from '../../services/mockData';

/* ------------------------------------------------------------------ *
 *  Quiz bank (Quiz Rush + Daily Challenge)
 * ------------------------------------------------------------------ */
export type QuizCategory =
  | 'Python' | 'JavaScript' | 'Java' | 'SQL' | 'DSA' | 'OS'
  | 'Networking' | 'Security' | 'Aptitude' | 'Git & Web' | 'Debugging';

export type Level = 'Easy' | 'Medium' | 'Hard';

export interface QuizQ {
  id: string;
  category: QuizCategory;
  difficulty: Level;
  question: string;
  code?: string;
  options: string[];
  answer: string;
  explanation: string;
}

export const CATEGORY_META: Record<QuizCategory, { icon: string; chip: string }> = {
  Python: { icon: '🐍', chip: 'from-yellow-500 to-amber-600' },
  JavaScript: { icon: '⚡', chip: 'from-yellow-400 to-orange-500' },
  Java: { icon: '☕', chip: 'from-orange-500 to-red-600' },
  SQL: { icon: '🗄️', chip: 'from-sky-500 to-blue-600' },
  DSA: { icon: '🧩', chip: 'from-fuchsia-500 to-purple-600' },
  OS: { icon: '💻', chip: 'from-slate-500 to-slate-700' },
  Networking: { icon: '🌐', chip: 'from-cyan-500 to-teal-600' },
  Security: { icon: '🛡️', chip: 'from-emerald-500 to-green-700' },
  Aptitude: { icon: '⏱️', chip: 'from-pink-500 to-rose-600' },
  'Git & Web': { icon: '🔧', chip: 'from-indigo-500 to-violet-600' },
  Debugging: { icon: '🐞', chip: 'from-red-500 to-rose-700' },
};

let counter = 0;
const q = (
  category: QuizCategory, difficulty: Level, question: string, code: string | undefined,
  answer: string, wrong: [string, string, string], explanation: string,
): QuizQ => ({ id: `q-${++counter}`, category, difficulty, question, code, options: [answer, ...wrong], answer, explanation });

const NEW_QUESTIONS: QuizQ[] = [
  // ---------- Python ----------
  q('Python', 'Easy', 'What does this print?', 'print(0.1 + 0.2 == 0.3)', 'False', ['True', 'Error', 'None'],
    'Binary floating point cannot represent 0.1 or 0.2 exactly, so the sum is 0.30000000000000004. Use math.isclose for comparisons.'),
  q('Python', 'Medium', 'What is the output of the second call?', 'def f(x, bucket=[]):\n    bucket.append(x)\n    return bucket\n\nf(1)\nprint(f(2))', '[1, 2]', ['[2]', '[1]', '[]'],
    'The default list is created once when the function is defined and shared between calls. Use bucket=None and create the list inside.'),
  q('Python', 'Easy', 'What does this print?', 'a = [1, 2, 3]\nb = a[:]\nb.append(4)\nprint(a)', '[1, 2, 3]', ['[1, 2, 3, 4]', '[4]', 'Error'],
    'a[:] makes a shallow copy, so appending to b does not change a.'),
  q('Python', 'Medium', 'What does this print?', 'x = 5\nprint(x // 2, x % 2, -x // 2)', '2 1 -3', ['2 1 -2', '2.5 1 -2.5', '2 1 -2.5'],
    'Floor division rounds toward negative infinity: -5 // 2 is -3.'),
  q('Python', 'Easy', 'What does bool("False") evaluate to?', undefined, 'True', ['False', 'Error', 'None'],
    'Any non-empty string is truthy, whatever its content.'),
  q('Python', 'Easy', 'What happens when you run this?', 't = (1, 2, 3)\nt[0] = 10', 'TypeError: tuples do not support item assignment', ['t becomes (10, 2, 3)', 'IndexError', 'Nothing, it runs silently'],
    'Tuples are immutable. Build a new tuple or use a list if you need to change items.'),
  // ---------- JavaScript ----------
  q('JavaScript', 'Easy', 'What does typeof null return?', undefined, '"object"', ['"null"', '"undefined"', '"number"'],
    'A historic quirk of the language: typeof null is "object". Check with value === null.'),
  q('JavaScript', 'Medium', 'What is logged?', 'console.log(1 < 2 < 3, 3 > 2 > 1);', 'true false', ['true true', 'false false', 'false true'],
    '3 > 2 is true, and true > 1 becomes 1 > 1, which is false. Comparisons chain left to right with coercion.'),
  q('JavaScript', 'Hard', 'What is logged?', 'for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}', '3 3 3', ['0 1 2', '2 2 2', '0 0 0'],
    'var is function scoped, so all callbacks share one i, which is 3 when the timers fire. Using let creates a fresh i per iteration.'),
  q('JavaScript', 'Medium', 'What is logged?', "console.log('5' * '2', '5' + 2);", '10 52', ['10 7', '52 7', '7 52'],
    '* coerces both strings to numbers; + with a string concatenates.'),
  q('JavaScript', 'Easy', 'What does Number("12px") return?', undefined, 'NaN', ['12', '0', 'undefined'],
    'Number() is strict: any trailing garbage gives NaN. parseInt("12px") would give 12.'),
  q('JavaScript', 'Medium', 'After this runs, what is a?', 'const a = [1, 2, 3];\na.length = 0;', '[] (an empty array)', ['[1, 2, 3]', 'It throws because a is const', 'undefined'],
    'const stops reassignment, not mutation. Setting length to 0 empties the array.'),
  // ---------- Java ----------
  q('Java', 'Easy', 'What does this print?', 'int x = 7 / 2;\nSystem.out.println(x);', '3', ['3.5', '4', '3.0'],
    'Both operands are int, so Java does integer division and drops the fraction.'),
  q('Java', 'Hard', 'What does this print?', 'Integer a = 127, b = 127;\nInteger c = 128, d = 128;\nSystem.out.println((a == b) + " " + (c == d));', 'true false', ['true true', 'false false', 'false true'],
    'Integer values from -128 to 127 are cached, so == compares the same object. 128 creates two objects. Use equals().'),
  q('Java', 'Easy', 'What does this print?', 'String s = "hi";\ns.concat(" there");\nSystem.out.println(s);', 'hi', ['hi there', 'there', 'null'],
    'Strings are immutable. concat returns a new string that is thrown away here.'),
  q('Java', 'Medium', 'What does this print?', 'System.out.println(10 + 20 + "30" + 40);', '303040', ['100', '10203040', '30304'],
    '10 + 20 is added first (30), then string concatenation takes over: "30" + "30" + "40".'),
  q('Java', 'Easy', 'Which collection does NOT allow duplicate elements?', undefined, 'HashSet', ['ArrayList', 'LinkedList', 'ArrayDeque'],
    'A Set holds unique elements; adding an existing one returns false.'),
  q('Java', 'Medium', 'What does this print?', "char c = 'a';\nc += 1;\nSystem.out.println(c);", 'b', ['98', 'a1', 'Compile error'],
    'Compound assignment includes an implicit cast, so c stays a char and becomes b.'),
  // ---------- SQL ----------
  q('SQL', 'Easy', 'Which clause filters groups AFTER aggregation?', undefined, 'HAVING', ['WHERE', 'GROUP BY', 'ORDER BY'],
    'WHERE filters rows before grouping; HAVING filters the aggregated groups.'),
  q('SQL', 'Medium', 'How do COUNT(*) and COUNT(col) differ?', undefined, 'COUNT(col) skips rows where col is NULL', ['COUNT(*) skips NULLs', 'They always return the same number', 'COUNT(col) counts distinct values only'],
    'COUNT(*) counts rows; COUNT(col) counts non-NULL values.'),
  q('SQL', 'Easy', 'Which join keeps every row from the left table even when nothing matches?', undefined, 'LEFT JOIN', ['INNER JOIN', 'CROSS JOIN', 'SELF JOIN'],
    'Unmatched left rows appear with NULLs for the right-hand columns.'),
  q('SQL', 'Medium', 'What does WHERE col = NULL return?', undefined, 'No rows (use IS NULL)', ['All rows where col is empty', 'An error', 'Only the first row'],
    'NULL = NULL is unknown, not true. Use col IS NULL.'),
  q('SQL', 'Medium', 'UNION vs UNION ALL: what is the difference?', undefined, 'UNION removes duplicate rows, UNION ALL keeps them', ['UNION ALL removes duplicates', 'UNION is faster than UNION ALL', 'There is no difference'],
    'UNION has to de-duplicate, which costs extra. Use UNION ALL when duplicates are fine.'),
  q('SQL', 'Hard', 'Which clause is logically evaluated FIRST?', undefined, 'FROM', ['SELECT', 'WHERE', 'ORDER BY'],
    'Logical order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. That is why you cannot use a SELECT alias in WHERE.'),
  // ---------- DSA ----------
  q('DSA', 'Easy', 'What is the time complexity of binary search?', undefined, 'O(log n)', ['O(n)', 'O(n log n)', 'O(1)'],
    'Each step halves the search range.'),
  q('DSA', 'Easy', 'Which structure does Breadth-First Search use?', undefined, 'Queue', ['Stack', 'Heap', 'Hash set only'],
    'A FIFO queue explores nodes level by level. DFS uses a stack (or recursion).'),
  q('DSA', 'Medium', 'What is the worst-case time of quicksort?', undefined, 'O(n²)', ['O(n log n)', 'O(n)', 'O(log n)'],
    'Consistently bad pivots (e.g. sorted input with a first-element pivot) give n levels of n work.'),
  q('DSA', 'Medium', 'What does an in-order traversal of a binary search tree produce?', undefined, 'Values in sorted order', ['Values in reverse order', 'Level-by-level order', 'Random order'],
    'Left subtree, node, right subtree visits keys in ascending order.'),
  q('DSA', 'Medium', 'Which algorithm detects a cycle in a linked list using O(1) extra space?', undefined, "Floyd's tortoise and hare", ["Kruskal's algorithm", 'Binary lifting', "Kadane's algorithm"],
    'A slow and a fast pointer meet inside a cycle.'),
  q('DSA', 'Hard', "Dijkstra's algorithm gives wrong answers when the graph has:", undefined, 'Negative edge weights', ['Cycles', 'More than 1000 nodes', 'Parallel edges'],
    'Once a node is finalised Dijkstra never revisits it. Negative edges can break that. Use Bellman-Ford instead.'),
  // ---------- OS ----------
  q('OS', 'Medium', 'Which of these is one of the four necessary conditions for deadlock?', undefined, 'Circular wait', ['Round-robin scheduling', 'Paging', 'Preemption'],
    'The four conditions: mutual exclusion, hold and wait, no preemption, circular wait.'),
  q('OS', 'Medium', 'What is thrashing?', undefined, 'The system spends most of its time swapping pages instead of running code', ['A disk head crash', 'A CPU overheating', 'A process stuck on a lock'],
    'Too many processes for the available RAM cause constant page faults.'),
  q('OS', 'Hard', 'Which scheduling policy can starve long jobs?', undefined, 'Shortest Job First', ['Round Robin', 'First Come First Served', 'Multilevel feedback with aging'],
    'If short jobs keep arriving, a long job never gets the CPU.'),
  q('OS', 'Easy', 'What do threads of the same process share?', undefined, 'Heap memory and open files', ['Their stacks', 'Their registers', 'Their program counters'],
    'Each thread has its own stack, registers and program counter. Heap and file descriptors are shared.'),
  q('OS', 'Easy', 'What is a page fault?', undefined, 'A referenced page is not currently in physical memory', ['A hardware failure in RAM', 'A syntax error in a program', 'Two processes writing the same file'],
    'The OS loads the page from disk and restarts the instruction.'),
  q('OS', 'Medium', 'What gets saved during a context switch?', undefined, 'CPU registers and process state (PCB)', ['The whole hard disk cache', 'Only the program counter', 'Nothing, it is stateless'],
    'The scheduler stores the running process state so it can resume later.'),
  // ---------- Networking ----------
  q('Networking', 'Easy', 'What is the default port for HTTPS?', undefined, '443', ['80', '22', '8080'],
    'HTTP uses 80, SSH uses 22, HTTPS uses 443.'),
  q('Networking', 'Easy', 'What does DNS do?', undefined, 'Translates domain names to IP addresses', ['Encrypts web traffic', 'Assigns MAC addresses', 'Blocks malicious sites'],
    'It is the internet phone book.'),
  q('Networking', 'Medium', 'Which statement about UDP is true?', undefined, 'It is connectionless and does not guarantee delivery', ['It guarantees ordering', 'It performs a three-way handshake', 'It retransmits lost packets'],
    'That makes it fast, which suits streaming, gaming and DNS.'),
  q('Networking', 'Medium', 'At which OSI layer does IP operate?', undefined, 'Network layer (3)', ['Transport layer (4)', 'Data link layer (2)', 'Application layer (7)'],
    'IP routes packets; TCP and UDP sit one layer above.'),
  q('Networking', 'Medium', 'Which HTTP status code means "Too Many Requests" (rate limited)?', undefined, '429', ['404', '403', '503'],
    '429 tells the client to slow down, often with a Retry-After header.'),
  q('Networking', 'Hard', 'What does ARP resolve?', undefined, 'IP address to MAC address', ['Domain name to IP address', 'MAC address to port', 'IP address to hostname'],
    'ARP finds the hardware address of a host on the local network.'),
  // ---------- Security ----------
  q('Security', 'Easy', 'What is Cross-Site Scripting (XSS)?', undefined, "Injecting malicious script into pages other users view", ['Stealing a password with a keylogger', 'Flooding a server with traffic', 'Guessing passwords with a dictionary'],
    'Escape output and use a Content-Security-Policy to defend against it.'),
  q('Security', 'Medium', 'How should passwords be stored?', undefined, 'Salted hash with bcrypt or Argon2', ['Encrypted with a shared key', 'As plain text in a protected table', 'Base64 encoded'],
    'Slow, salted hashes make brute force expensive and cannot be reversed.'),
  q('Security', 'Medium', 'Which defence best blocks CSRF?', undefined, 'Anti-CSRF tokens and SameSite cookies', ['Using HTTPS only', 'Longer passwords', 'Hiding the login URL'],
    'The server must be able to tell the request came from its own page.'),
  q('Security', 'Easy', 'What does HTTPS protect against?', undefined, 'Eavesdropping and tampering on the network', ['SQL injection', 'Weak passwords', 'Malware on your laptop'],
    'TLS encrypts data in transit; it does nothing for bugs in the application itself.'),
  q('Security', 'Medium', 'The principle of least privilege says:', undefined, 'Give each account only the access it needs', ['Give admins everything by default', 'Share one account across a team', 'Remove all passwords'],
    'Smaller permissions limit the damage of a mistake or a breach.'),
  q('Security', 'Easy', 'Which of these is a phishing sign?', undefined, 'An urgent email asking you to confirm your password via a link', ['A message from your own IT team in person', 'A software update inside the app store', 'An invoice you were expecting'],
    'Urgency plus a credential request through a link is the classic pattern.'),
  // ---------- Aptitude ----------
  q('Aptitude', 'Easy', 'A 120 m train at 54 km/h passes a pole. How long does it take?', undefined, '8 seconds', ['6 seconds', '10 seconds', '12 seconds'],
    '54 km/h = 15 m/s, and 120 / 15 = 8.'),
  q('Aptitude', 'Medium', 'A price rises 25%, then falls 20%. The net change is:', undefined, 'No change', ['5% increase', '5% decrease', '2% decrease'],
    '1.25 × 0.80 = 1.00.'),
  q('Aptitude', 'Medium', 'Next number: 2, 6, 12, 20, 30, ?', undefined, '42', ['40', '36', '44'],
    'The terms are n(n+1): 1×2, 2×3, 3×4, ... 6×7 = 42.'),
  q('Aptitude', 'Medium', 'A does a job in 12 days, B in 24 days. Together they need:', undefined, '8 days', ['9 days', '10 days', '6 days'],
    '1/12 + 1/24 = 1/8 of the job per day.'),
  q('Aptitude', 'Easy', 'Simple interest on 5000 at 8% per year for 3 years:', undefined, '1200', ['1000', '1500', '1600'],
    '5000 × 8 × 3 / 100 = 1200.'),
  q('Aptitude', 'Easy', 'Probability of two heads in two fair coin tosses:', undefined, '1/4', ['1/2', '1/3', '3/4'],
    '(1/2) × (1/2) = 1/4.'),
  // ---------- Git & Web ----------
  q('Git & Web', 'Medium', 'What does git rebase do?', undefined, 'Replays your commits on top of another base, rewriting history', ['Deletes a branch', 'Merges without creating new commits ever', 'Uploads commits to the remote'],
    'Rebase makes history linear but rewrites commit IDs, so avoid it on shared branches.'),
  q('Git & Web', 'Medium', 'Which HTTP method is idempotent?', undefined, 'PUT', ['POST', 'Every method is', 'None of them'],
    'Repeating the same PUT leaves the server in the same state; repeating POST may create duplicates.'),
  q('Git & Web', 'Easy', 'Which React hook runs side effects after render?', undefined, 'useEffect', ['useState', 'useMemo', 'useRef'],
    'Use it for fetching, subscriptions and manual DOM work.'),
  q('Git & Web', 'Easy', 'Which verb is normally used to create a REST resource?', undefined, 'POST', ['GET', 'DELETE', 'HEAD'],
    'POST to the collection creates a new item.'),
  q('Git & Web', 'Medium', 'Which of these is NOT a primitive type in JavaScript?', undefined, 'float', ['bigint', 'symbol', 'string'],
    'JavaScript has one numeric type, number, plus bigint. There is no separate float.'),
  q('Git & Web', 'Easy', 'What does git stash do?', undefined, 'Shelves uncommitted changes so you can switch tasks', ['Deletes the last commit', 'Pushes to the remote', 'Creates a tag'],
    'git stash pop brings the changes back.'),
];

const GAME_TYPE_TO_CATEGORY: Record<string, QuizCategory> = {
  'py-output': 'Python', 'java-debug': 'Java', 'find-error': 'Debugging', 'sql-challenge': 'SQL',
  'dsa-puzzle': 'DSA', 'ds-matching': 'DSA', 'net-sim': 'Networking', 'os-challenge': 'OS',
  'cyber-puzzle': 'Security', 'aptitude-speed': 'Aptitude',
};

/** The original questions from mockData are kept and merged in. */
const LEGACY_QUESTIONS: QuizQ[] = TECHNICAL_GAMES
  .filter(g => Array.isArray(g.options) && typeof g.correctAnswer === 'string' && (g.options as string[]).includes(g.correctAnswer as string))
  .map(g => ({
    id: `legacy-${g.id}`,
    category: GAME_TYPE_TO_CATEGORY[g.gameType] ?? 'DSA',
    difficulty: 'Medium' as Level,
    question: g.question,
    code: g.codeSnippet,
    options: g.options as string[],
    answer: g.correctAnswer as string,
    explanation: g.explanation,
  }));

export const QUIZ_BANK: QuizQ[] = [...LEGACY_QUESTIONS, ...NEW_QUESTIONS];
export const QUIZ_CATEGORIES: QuizCategory[] = (Object.keys(CATEGORY_META) as QuizCategory[]).filter(c => QUIZ_BANK.some(x => x.category === c));

/* ------------------------------------------------------------------ *
 *  Bug Hunter: click the line that contains the bug
 * ------------------------------------------------------------------ */
export interface BugSnippet { id: string; lang: string; title: string; lines: string[]; bugLine: number; explanation: string; fix: string; level: Level }

export const BUG_SNIPPETS: BugSnippet[] = [
  { id: 'b1', lang: 'Python', title: 'Factorial returns zero', level: 'Easy',
    lines: ['def factorial(n):', '    if n == 0:', '        return 0', '    return n * factorial(n - 1)'], bugLine: 3,
    explanation: 'The base case returns 0, so every product collapses to 0.', fix: 'return 1' },
  { id: 'b2', lang: 'JavaScript', title: 'Sum gives NaN', level: 'Easy',
    lines: ['function sum(arr) {', '  let total = 0;', '  for (let i = 0; i <= arr.length; i++) {', '    total += arr[i];', '  }', '  return total;', '}'], bugLine: 3,
    explanation: 'Off-by-one: i <= arr.length reads arr[arr.length], which is undefined, so the total becomes NaN.', fix: 'i < arr.length' },
  { id: 'b3', lang: 'Java', title: 'Login check never matches', level: 'Easy',
    lines: ['String role = request.getParameter("role");', 'if (role == "admin") {', '    grantAdminAccess();', '}'], bugLine: 2,
    explanation: '== compares references, not content. A string read at runtime is a different object from the literal.', fix: '"admin".equals(role)' },
  { id: 'b4', lang: 'Python', title: 'Binary search crashes', level: 'Medium',
    lines: ['def binary_search(a, x):', '    lo, hi = 0, len(a) - 1', '    while lo <= hi:', '        mid = (lo + hi) / 2', '        if a[mid] == x:', '            return mid', '        elif a[mid] < x:', '            lo = mid + 1', '        else:', '            hi = mid - 1', '    return -1'], bugLine: 4,
    explanation: 'In Python 3 the / operator returns a float, and a list cannot be indexed with a float.', fix: 'mid = (lo + hi) // 2' },
  { id: 'b5', lang: 'C', title: 'Buffer overflow', level: 'Medium',
    lines: ['#include <string.h>', 'int main(void) {', '    char buf[5];', '    strcpy(buf, "hello");', '    return 0;', '}'], bugLine: 4,
    explanation: '"hello" needs 6 bytes including the terminating null, but buf holds 5. strcpy writes past the end.', fix: 'char buf[6]; or use strncpy / snprintf' },
  { id: 'b6', lang: 'SQL', title: 'Aggregate in WHERE', level: 'Medium',
    lines: ['SELECT dept, AVG(salary) AS avg_sal', 'FROM employees', 'WHERE AVG(salary) > 50000', 'GROUP BY dept;'], bugLine: 3,
    explanation: 'WHERE runs before grouping, so aggregate functions are not allowed there.', fix: 'GROUP BY dept HAVING AVG(salary) > 50000' },
  { id: 'b7', lang: 'JavaScript', title: 'Missing await', level: 'Medium',
    lines: ['async function load() {', "  const res = fetch('/api/user');", '  const user = await res.json();', '  return user.name;', '}'], bugLine: 2,
    explanation: 'fetch returns a Promise. Without await, res is a Promise and res.json is not a function.', fix: "const res = await fetch('/api/user');" },
  { id: 'b8', lang: 'Python', title: 'Shared default list', level: 'Medium',
    lines: ['def add_item(item, bucket=[]):', '    bucket.append(item)', '    return bucket'], bugLine: 1,
    explanation: 'The default list is created once and reused by every call, so items leak between calls.', fix: 'bucket=None, then bucket = [] inside' },
  { id: 'b9', lang: 'Java', title: 'ConcurrentModificationException', level: 'Hard',
    lines: ['List<Integer> nums = new ArrayList<>(List.of(1, 2, 3, 4));', 'for (Integer x : nums) {', '    if (x % 2 == 0) {', '        nums.remove(x);', '    }', '}'], bugLine: 4,
    explanation: 'Removing from a list while a for-each iterator walks it throws ConcurrentModificationException.', fix: 'nums.removeIf(x -> x % 2 == 0);' },
  { id: 'b10', lang: 'JavaScript', title: 'Everyone is an admin', level: 'Easy',
    lines: ['function canDelete(user) {', "  if (user.role = 'admin') {", '    return true;', '  }', '  return false;', '}'], bugLine: 2,
    explanation: 'A single = assigns the string to user.role and the condition is always truthy.', fix: "user.role === 'admin'" },
  { id: 'b11', lang: 'C++', title: 'Use after free', level: 'Hard',
    lines: ['#include <iostream>', 'int main() {', '    int* p = new int(5);', '    delete p;', '    std::cout << *p << std::endl;', '    return 0;', '}'], bugLine: 5,
    explanation: 'p is dangling after delete. Dereferencing it is undefined behaviour.', fix: 'Do not use p after delete, or use std::unique_ptr' },
  { id: 'b12', lang: 'JavaScript', title: 'Constant reassigned', level: 'Easy',
    lines: ['const TAX_RATE = 0.18;', 'function price(base) {', '  return base * (1 + TAX_RATE);', '}', 'TAX_RATE = 0.2;'], bugLine: 5,
    explanation: 'A const binding cannot be reassigned; this throws a TypeError at runtime.', fix: 'Use let, or define the new value once' },
];

/* ------------------------------------------------------------------ *
 *  Code Order: put the shuffled lines back in the right order
 * ------------------------------------------------------------------ */
export interface OrderPuzzle { id: string; title: string; lang: string; level: Level; goal: string; lines: string[] }

export const ORDER_PUZZLES: OrderPuzzle[] = [
  { id: 'o1', title: 'Fibonacci', lang: 'Python', level: 'Easy', goal: 'Return the n-th Fibonacci number iteratively.',
    lines: ['def fib(n):', '    a, b = 0, 1', '    for _ in range(n):', '        a, b = b, a + b', '    return a'] },
  { id: 'o2', title: 'Count vowels', lang: 'Python', level: 'Easy', goal: 'Count the vowels in a string.',
    lines: ['def count_vowels(s):', '    count = 0', '    for ch in s.lower():', '        if ch in "aeiou":', '            count += 1', '    return count'] },
  { id: 'o3', title: 'Factorial', lang: 'Python', level: 'Easy', goal: 'Recursive factorial with a base case.',
    lines: ['def factorial(n):', '    if n <= 1:', '        return 1', '    return n * factorial(n - 1)'] },
  { id: 'o4', title: 'Two Sum', lang: 'Python', level: 'Medium', goal: 'Find indices of two numbers adding up to target using a hash map.',
    lines: ['def two_sum(nums, target):', '    seen = {}', '    for i, x in enumerate(nums):', '        if target - x in seen:', '            return [seen[target - x], i]', '        seen[x] = i'] },
  { id: 'o5', title: "Kadane's algorithm", lang: 'Python', level: 'Medium', goal: 'Maximum sum of a contiguous subarray.',
    lines: ['def max_subarray(nums):', '    best = cur = nums[0]', '    for x in nums[1:]:', '        cur = max(x, cur + x)', '        best = max(best, cur)', '    return best'] },
  { id: 'o6', title: 'Debounce', lang: 'JavaScript', level: 'Hard', goal: 'Delay a function until calls stop for ms milliseconds.',
    lines: ['function debounce(fn, ms) {', '  let t;', '  return (...args) => {', '    clearTimeout(t);', '    t = setTimeout(() => fn(...args), ms);', '  };', '}'] },
  { id: 'o7', title: 'Busy departments', lang: 'SQL', level: 'Medium', goal: 'Departments with more than 2 well-paid employees, biggest first.',
    lines: ['SELECT dept, COUNT(*) AS n', 'FROM employees', 'WHERE salary > 50000', 'GROUP BY dept', 'HAVING COUNT(*) > 2', 'ORDER BY n DESC;'] },
];

/* ------------------------------------------------------------------ *
 *  Memory Match: pairs of (term, meaning)
 * ------------------------------------------------------------------ */
export interface MemorySet { id: string; title: string; icon: string; pairs: [string, string][] }

export const MEMORY_SETS: MemorySet[] = [
  { id: 'bigo', title: 'Big-O Match', icon: '📈', pairs: [
    ['Binary search', 'O(log n)'], ['Hash lookup (avg)', 'O(1)'], ['Merge sort', 'O(n log n)'], ['Bubble sort', 'O(n²)'],
    ['Linked list search', 'O(n)'], ['Dijkstra', 'Priority queue'], ['BFS', 'Queue'], ['DFS', 'Stack'] ] },
  { id: 'ports', title: 'Ports & Protocols', icon: '🔌', pairs: [
    ['HTTP', '80'], ['HTTPS', '443'], ['SSH', '22'], ['DNS', '53'], ['FTP', '21'], ['SMTP', '25'], ['MySQL', '3306'], ['PostgreSQL', '5432'] ] },
  { id: 'http', title: 'HTTP Status Codes', icon: '🌐', pairs: [
    ['200', 'OK'], ['201', 'Created'], ['301', 'Moved Permanently'], ['400', 'Bad Request'], ['401', 'Unauthorized'], ['403', 'Forbidden'], ['404', 'Not Found'], ['500', 'Server Error'] ] },
  { id: 'git', title: 'Git Commands', icon: '🔧', pairs: [
    ['git clone', 'Copy a remote repo'], ['git commit', 'Save a snapshot'], ['git push', 'Upload commits'], ['git pull', 'Fetch + merge'],
    ['git branch', 'Parallel line of work'], ['git stash', 'Shelve changes'], ['git rebase', 'Replay commits'], ['git log', 'Show history'] ] },
];

/* ------------------------------------------------------------------ *
 *  Code Typer
 * ------------------------------------------------------------------ */
export interface TyperSnippet { id: string; lang: string; level: Level; text: string }

export const TYPER_SNIPPETS: TyperSnippet[] = [
  { id: 't1', lang: 'Python', level: 'Easy', text: 'squares = [x * x for x in range(10)]' },
  { id: 't2', lang: 'JavaScript', level: 'Easy', text: 'const total = items.reduce((s, i) => s + i.price, 0);' },
  { id: 't3', lang: 'SQL', level: 'Easy', text: 'SELECT name, salary FROM employees WHERE salary > 50000;' },
  { id: 't4', lang: 'Python', level: 'Medium', text: 'print({k: v for k, v in sorted(d.items()) if v > 1})' },
  { id: 't5', lang: 'JavaScript', level: 'Medium', text: 'const unique = [...new Set(arr)].filter(Boolean).sort((a, b) => a - b);' },
  { id: 't6', lang: 'Java', level: 'Medium', text: 'List<String> names = users.stream().map(User::getName).toList();' },
  { id: 't7', lang: 'C++', level: 'Hard', text: 'sort(v.begin(), v.end(), [](int a, int b) { return a > b; });' },
  { id: 't8', lang: 'Go', level: 'Hard', text: 'for i, v := range nums { if v%2 == 0 { evens = append(evens, v) } }' },
];
