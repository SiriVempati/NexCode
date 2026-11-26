import { PYTHON_MODULES } from './curriculum/python';
import { JAVA_MODULES } from './curriculum/java';
import { C_MODULES } from './curriculum/c';
import { CPP_MODULES } from './curriculum/cpp';
import { JS_MODULES } from './curriculum/js';
import { GO_MODULES } from './curriculum/go';
import { SQL_MODULES } from './curriculum/sql';
import { Course, CodingProblem, GameChallenge, CompanyPrep, ProjectTrack, CareerPath, CommunityPost, Certificate, SkillPassport } from '../types';

const BASE_COURSES: Course[] = [
  // 1. Python
  {
    id: 'course-python',
    title: 'Python: From Zero to Industry Pro',
    slug: 'python-programming',
    description: 'Master Python syntax, data structures, OOP, file handling, and real-world backend & automation projects.',
    category: 'languages',
    level: 'Beginner',
    durationHours: 24,
    icon: '🐍',
    color: 'from-blue-600 to-yellow-500',
    prerequisites: [],
    totalLessons: 6,
    skillsGained: ['Python 3', 'OOP', 'Data Structures', 'Error Handling', 'Decorators', 'File I/O'],
    instructorName: 'Dr. Sarah Jenkins',
    modules: [
      {
        id: 'py-mod-1',
        title: 'Module 1: Foundations & Control Flow',
        lessons: [
          {
            id: 'py-les-1',
            title: '1.1 Python Architecture, Variables & Dynamic Typing',
            duration: '15 min',
            language: 'python',
            codeSnippet: `# Variables and Dynamic Typing in Python
user_name = "Alex"
user_xp = 250
is_active = True
skills = ["Python", "Algorithms"]

print(f"Student: {user_name} | Total XP: {user_xp}")
print(f"Type of user_xp: {type(user_xp)}")`,
            content: `Python is an interpreted, high-level, dynamically typed language. Unlike C++ or Java, variable types are inferred automatically at runtime.

### Key Concepts:
1. **Dynamic Typing:** A variable can change types during execution.
2. **Memory Model:** In Python, everything is an object. Variables are references to memory addresses where objects reside.
3. **Naming Conventions:** PEP 8 dictates \`snake_case\` for functions/variables and \`PascalCase\` for classes.`,
            quiz: [
              {
                id: 'q-py-1',
                question: 'Which PEP document defines the standard style guide for Python code?',
                options: ['PEP 20', 'PEP 8', 'PEP 484', 'PEP 3107'],
                correctIndex: 1,
                explanation: 'PEP 8 is the official Style Guide for Python Code.'
              },
              {
                id: 'q-py-2',
                question: 'What is the output of type(10 / 2) in Python 3?',
                options: ['<class \'int\'>', '<class \'float\'>', '<class \'double\'>', '<class \'number\'>'],
                correctIndex: 1,
                explanation: 'In Python 3, the single slash division operator always returns a float (5.0).'
              }
            ]
          },
          {
            id: 'py-les-2',
            title: '1.2 Conditionals, Loops & Comprehensions',
            duration: '20 min',
            language: 'python',
            codeSnippet: `# List Comprehension & Filter
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
even_squares = [x**2 for x in numbers if x % 2 == 0]
print("Even squares:", even_squares)`,
            content: `List comprehensions provide a concise way to create lists. They are generally faster than standard for-loops due to C-level optimizations.

### Syntax:
\`[expression for item in iterable if condition]\``,
            quiz: [
              {
                id: 'q-py-3',
                question: 'Which of the following creates a dictionary comprehension in Python?',
                options: [
                  '{k: v for k, v in pairs}',
                  '[k: v for k, v in pairs]',
                  '(k: v for k, v in pairs)',
                  '<k: v for k, v in pairs>'
                ],
                correctIndex: 0,
                explanation: 'Dictionary comprehensions use curly braces with a key-value colon syntax.'
              }
            ]
          }
        ]
      },
      {
        id: 'py-mod-2',
        title: 'Module 2: Object-Oriented Programming (OOP) in Python',
        lessons: [
          {
            id: 'py-les-3',
            title: '2.1 Classes, Dunder Methods & Encapsulation',
            duration: '25 min',
            language: 'python',
            codeSnippet: `class Student:
    def __init__(self, name: str, xp: int = 0):
        self._name = name      # Protected
        self.__xp = xp         # Private with name mangling

    def add_xp(self, points: int):
        if points > 0:
            self.__xp += points

    def __repr__(self):
        return f"Student(name={self._name}, xp={self.__xp})"

s = Student("Priya", 100)
s.add_xp(50)
print(s)`,
            content: `Python uses double-underscore (dunder) methods like \`__init__\`, \`__str__\`, and \`__repr__\` for operator overloading and lifecycle hooks. Private variables prefixing with \`__\` invoke name mangling to prevent accidental overwrites.`,
            quiz: [
              {
                id: 'q-py-4',
                question: 'What happens when a variable is prefixed with double underscores (e.g., __salary)?',
                options: [
                  'It throws a syntax error',
                  'It gets deleted from memory',
                  'Python applies name mangling by prefixing _ClassName',
                  'It becomes public in subclasses'
                ],
                correctIndex: 2,
                explanation: 'Python alters the name to _ClassName__salary to avoid collisions in inheritance.'
              }
            ]
          }
        ]
      },
      {
        id: 'py-mod-3',
        title: 'Module 3: Functions, Closures, Lambdas & Scopes',
        lessons: [
          {
            id: 'py-les-4',
            title: '3.1 Higher-Order Functions, Closures & LEGB Scope Rule',
            duration: '22 min',
            language: 'python',
            codeSnippet: `# Closure and LEGB Scope Example
def multiplier_factory(factor):
    def multiply(x):
        return x * factor # factor is captured from enclosing scope
    return multiply

double = multiplier_factory(2)
triple = multiplier_factory(3)
print(double(5)) # 10
print(triple(5)) # 15`,
            content: `Python resolves variable names using the **LEGB rule**:
1. **L (Local):** Defined inside the current function.
2. **E (Enclosing):** In enclosing outer functions (closures).
3. **G (Global):** At module level.
4. **B (Built-in):** In Python's builtins library (e.g. \`len\`, \`range\`).`,
            quiz: [
              {
                id: 'q-py-5',
                question: 'What order does Python follow when looking up a variable identifier?',
                options: ['Global, Local, Enclosing, Built-in', 'LEGB (Local, Enclosing, Global, Built-in)', 'B-tree order', 'FIFO order'],
                correctIndex: 1,
                explanation: 'Python checks Local first, then Enclosing closures, then Global module, then Built-in.'
              }
            ]
          }
        ]
      },
      {
        id: 'py-mod-4',
        title: 'Module 4: Advanced Python Decorators & Generators',
        lessons: [
          {
            id: 'py-les-5',
            title: '4.1 Function Decorators & Lazy Generator Pipelines',
            duration: '26 min',
            language: 'python',
            codeSnippet: `import time

def timing_decorator(func):
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.perf_counter() - start:.6f}s")
        return result
    return wrapper

@timing_decorator
def fib_generator(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

print(list(fib_generator(8)))`,
            content: `Decorators allow metaprogramming by wrapping functions without modifying their source. Generators utilize the \`yield\` keyword to produce items lazily on demand, using $O(1)$ memory.`,
            quiz: [
              {
                id: 'q-py-6',
                question: 'What is the memory advantage of a generator over a standard list for 10 million elements?',
                options: [
                  'None, uses same RAM',
                  'Generators stream elements one-by-one, keeping memory consumption at O(1)',
                  'Generators write data directly to SSD',
                  'Generators bypass CPU cache'
                ],
                correctIndex: 1,
                explanation: 'Generators generate items on-the-fly via yield, requiring negligible memory compared to allocating 10 million items in RAM.'
              }
            ]
          }
        ]
      },
      {
        id: 'py-mod-5',
        title: 'Module 5: Exception Handling & Context Managers',
        lessons: [
          {
            id: 'py-les-6',
            title: '5.1 Custom Exceptions, Cleanups & with Statements',
            duration: '20 min',
            language: 'python',
            codeSnippet: `class InsufficientFundsError(Exception):
    """Raised when account balance is too low."""
    pass

class SafeAccount:
    def __init__(self, balance):
        self.balance = balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise InsufficientFundsError(f"Cannot withdraw {amount} from balance {self.balance}")
        self.balance -= amount
        return self.balance

acc = SafeAccount(100)
try:
    acc.withdraw(150)
except InsufficientFundsError as e:
    print(f"Handled: {e}")`,
            content: `Custom exception classes inherit from \`Exception\`. Context managers implement \`__enter__\` and \`__exit__\` to guarantee resource deallocation even when runtime errors occur.`,
            quiz: [
              {
                id: 'q-py-7',
                question: 'Which magic methods must an object implement to be used in a "with" statement?',
                options: ['__init__ and __del__', '__enter__ and __exit__', '__open__ and __close__', '__start__ and __stop__'],
                correctIndex: 1,
                explanation: 'Context managers require __enter__ to establish the context and __exit__ for cleanup.'
              }
            ]
          }
        ]
      },
      {
        id: 'py-mod-6',
        title: 'Module 6: Asynchronous Concurrency & AsyncIO',
        lessons: [
          {
            id: 'py-les-7',
            title: '6.1 Async/Await Event Loop & Non-Blocking Coroutines',
            duration: '25 min',
            language: 'python',
            codeSnippet: `import asyncio

async def fetch_telemetry(sensor_id: int):
    print(f"Reading sensor {sensor_id}...")
    await asyncio.sleep(0.5) # Non-blocking cooperative yield
    return {"sensor": sensor_id, "reading": 42.8}

async def main():
    tasks = [fetch_telemetry(i) for i in range(5)]
    results = await asyncio.gather(*tasks)
    print("Telemetry received:", results)

asyncio.run(main())`,
            content: `Python \`asyncio\` executes single-threaded concurrent coroutines on an event loop. Using \`await asyncio.gather()\` enables handling thousands of concurrent network connections without thread context-switching overhead.`,
            quiz: [
              {
                id: 'q-py-8',
                question: 'What is the key benefit of asyncio over multi-threading for I/O bound tasks in Python?',
                options: [
                  'Asyncio avoids GIL contention and heavy thread OS memory overhead',
                  'Asyncio runs on GPU directly',
                  'Asyncio eliminates all Python bugs',
                  'Asyncio converts Python into C'
                ],
                correctIndex: 0,
                explanation: 'Asyncio uses cooperative multitasking on a single thread event loop, eliminating thread memory overhead and race conditions.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 2. C Programming
  {
    id: 'course-c-lang',
    title: 'C Programming: Low-Level Foundations',
    slug: 'c-programming-foundations',
    description: 'Learn memory management, pointers, structs, stack vs heap, and system calls with standard ISO C.',
    category: 'languages',
    level: 'Beginner',
    durationHours: 20,
    icon: '🇨',
    color: 'from-slate-600 to-blue-700',
    prerequisites: [],
    totalLessons: 4,
    skillsGained: ['Pointers', 'malloc / free', 'Memory Layout', 'Structs', 'Bitwise Operators'],
    instructorName: 'Prof. Ananya Sen',
    modules: [
      {
        id: 'c-mod-1',
        title: 'Module 1: Pointer Basics & Dynamic Allocation',
        lessons: [
          {
            id: 'c-les-1',
            title: '1.1 Memory Addresses, Pointer Dereferencing & malloc',
            duration: '22 min',
            language: 'c',
            codeSnippet: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int* ptr = (int*)malloc(sizeof(int) * 3);
    if (ptr == NULL) return 1;

    ptr[0] = 10; ptr[1] = 20; ptr[2] = 30;
    printf("First value: %d at address: %p\\n", *ptr, (void*)ptr);

    free(ptr); // Prevent memory leak
    return 0;
}`,
            content: `C provides direct manual memory access:
- \`malloc(size)\`: Allocates uninitialized memory on the Heap.
- \`free(ptr)\`: Returns memory back to the Operating System. Always set \`ptr = NULL\` after freeing to prevent dangling pointers.`,
            quiz: [
              {
                id: 'q-c-1',
                question: 'What happens if you do not call free() on memory allocated with malloc() before program termination?',
                options: ['OS reboots', 'Memory leak occurs during runtime', 'CPU crashes', 'Compiler error'],
                correctIndex: 1,
                explanation: 'Unfreed heap memory remains allocated until the process terminates, causing a memory leak.'
              }
            ]
          }
        ]
      },
      {
        id: 'c-mod-2',
        title: 'Module 2: Structs, Unions & Memory Alignment',
        lessons: [
          {
            id: 'c-les-2',
            title: '2.1 Struct Layout, Padding, and Alignment Boundaries',
            duration: '24 min',
            language: 'c',
            codeSnippet: `#include <stdio.h>

struct Packet {
    char flag;      // 1 byte
    // 3 bytes compiler padding
    int sequence;   // 4 bytes
    double latency; // 8 bytes
};

int main() {
    printf("Size of Packet: %zu bytes\\n", sizeof(struct Packet)); // 16 bytes due to padding
    return 0;
}`,
            content: `CPUs read data more efficiently from aligned memory boundaries (e.g. 4-byte or 8-byte multiples). C compilers insert **padding bytes** between struct members to align them to natural word boundaries.`,
            quiz: [
              {
                id: 'q-c-2',
                question: 'Why does the C compiler add padding inside struct definitions?',
                options: [
                  'To protect against viruses',
                  'To align variables with hardware bus boundaries for faster memory access',
                  'To encrypt memory',
                  'To format printf statements'
                ],
                correctIndex: 1,
                explanation: 'Processors access memory in words (4 or 8 bytes). Natural alignment minimizes CPU read cycles.'
              }
            ]
          }
        ]
      },
      {
        id: 'c-mod-3',
        title: 'Module 3: File I/O, Buffer Safety & String Security',
        lessons: [
          {
            id: 'c-les-3',
            title: '3.1 Safe String Handling & Mitigating Buffer Overflows',
            duration: '25 min',
            language: 'c',
            codeSnippet: `#include <stdio.h>
#include <string.h>

void safe_copy(const char* input) {
    char buffer[16];
    // PREFER snprintf over dangerous strcpy or gets
    snprintf(buffer, sizeof(buffer), "%s", input);
    printf("Safe buffer: %s\\n", buffer);
}

int main() {
    safe_copy("SkillVerseAI_Security_Test");
    return 0;
}`,
            content: `Buffer overflows occur when writing data past the boundary of a fixed-size buffer on the Stack, overwriting adjacent memory and return pointers. Never use deprecated functions like \`gets()\` or unconstrained \`strcpy()\`. Always use bounds-checking functions like \`snprintf()\` and \`fgets()\`.`,
            quiz: [
              {
                id: 'q-c-3',
                question: 'Which C standard library function was officially removed in C11 due to being inherently vulnerable to buffer overflows?',
                options: ['printf', 'gets', 'malloc', 'strlen'],
                correctIndex: 1,
                explanation: 'gets() cannot specify maximum buffer length, making safe execution mathematically impossible.'
              }
            ]
          }
        ]
      },
      {
        id: 'c-mod-4',
        title: 'Module 4: Bitwise Manipulation & Low-Level Registers',
        lessons: [
          {
            id: 'c-les-4',
            title: '4.1 Bit Masks, Bit Shifts & Flag Registers',
            duration: '22 min',
            language: 'c',
            codeSnippet: `#include <stdio.h>

#define FLAG_READ    (1 << 0) // 0001
#define FLAG_WRITE   (1 << 1) // 0010
#define FLAG_EXECUTE (1 << 2) // 0100

int main() {
    unsigned char perms = FLAG_READ | FLAG_WRITE; // 0011

    // Check if WRITE is enabled
    if (perms & FLAG_WRITE) {
        printf("Write permission granted!\\n");
    }

    // Toggle EXECUTE
    perms ^= FLAG_EXECUTE;
    printf("Updated Permissions: 0x%02X\\n", perms);
    return 0;
}`,
            content: `Bit manipulation allows embedded and systems programmers to pack flags, manage hardware registers, and execute high-speed binary operations using AND (\`&\`), OR (\`|\`), XOR (\`^\`), and bit shifts (\`<<\`, \`>>\`).`,
            quiz: [
              {
                id: 'q-c-4',
                question: 'What is the result of expression (x & (x - 1)) == 0 for a positive integer x?',
                options: [
                  'Checks if x is odd',
                  'Checks if x is a power of 2',
                  'Calculates square root of x',
                  'Multiplies x by 2'
                ],
                correctIndex: 1,
                explanation: 'Subtracting 1 flips the lowest set bit. If x has only one set bit (power of 2), the bitwise AND yields 0.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 3. C++
  {
    id: 'course-cpp',
    title: 'C++ Systems Programming & STL',
    slug: 'cpp-systems-stl',
    description: 'Pointers, dynamic memory allocation, modern C++20, templates, and high-performance competitive programming.',
    category: 'languages',
    level: 'Intermediate',
    durationHours: 26,
    icon: '⚙️',
    color: 'from-blue-700 to-indigo-800',
    prerequisites: ['C syntax fundamentals'],
    totalLessons: 4,
    skillsGained: ['Raw Pointers', 'RAII & Smart Pointers', 'STL Containers', 'Templates', 'Memory Management'],
    instructorName: 'Elena Rostova',
    modules: [
      {
        id: 'cpp-mod-1',
        title: 'Module 1: Pointer Arithmetic & Dynamic Memory',
        lessons: [
          {
            id: 'cpp-les-1',
            title: '1.1 Pointers, References & Smart Pointers',
            duration: '22 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <memory>

int main() {
    auto smartPtr = std::make_unique<int>(100);
    std::cout << "Smart pointer value: " << *smartPtr << std::endl;
    return 0;
}`,
            content: `Pointers store memory addresses. In modern C++, prefer smart pointers (\`std::unique_ptr\`, \`std::shared_ptr\`) to enforce RAII and eliminate memory leaks.`,
            quiz: [
              {
                id: 'q-cpp-1',
                question: 'What is the primary benefit of std::unique_ptr over a raw pointer?',
                options: [
                  'It runs 10x faster',
                  'It automatically frees heap memory when leaving scope (no memory leaks)',
                  'It can be shared across infinite threads without mutex',
                  'It bypasses OS security'
                ],
                correctIndex: 1,
                explanation: 'std::unique_ptr guarantees single ownership and automatically invokes delete upon destruction.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 4. Java
  {
    id: 'course-java',
    title: 'Java 21 Enterprise & Spring Boot',
    slug: 'java-enterprise',
    description: 'Core Java, JVM internals, garbage collection algorithms, multithreading, and Spring Boot architecture.',
    category: 'languages',
    level: 'Intermediate',
    durationHours: 28,
    icon: '☕',
    color: 'from-red-600 to-orange-500',
    prerequisites: ['Basic programming syntax'],
    totalLessons: 4,
    skillsGained: ['Java 21', 'JVM Memory Model', 'Streams API', 'Virtual Threads', 'Spring Boot'],
    instructorName: 'Vikram Mehta',
    modules: [
      {
        id: 'java-mod-1',
        title: 'Module 1: Java Memory Model & JVM Internals',
        lessons: [
          {
            id: 'java-les-1',
            title: '1.1 JVM Architecture: Stack vs Heap & Garbage Collection',
            duration: '25 min',
            language: 'java',
            codeSnippet: `public class MemoryDemo {
    public static void main(String[] args) {
        int primitiveVar = 42; // Stack allocation
        String heapString = new String("SkillVerse AI"); // Heap allocation
        System.out.println("Heap reference: " + heapString);
    }
}`,
            content: `Java memory is divided into:
- **Stack Memory:** Stores method execution frames and local primitives.
- **Heap Memory:** Stores actual object instances created via \`new\`.`,
            quiz: [
              {
                id: 'q-java-1',
                question: 'Where are string literal values stored in Java?',
                options: ['Stack Memory', 'String Constant Pool in the Heap', 'CPU Cache', 'Metaspace OS Native'],
                correctIndex: 1,
                explanation: 'String literals are cached in the String Constant Pool inside the Heap to save memory.'
              }
            ]
          }
        ]
      },
      {
        id: 'java-mod-2',
        title: 'Module 2: Java Collections Framework & Generics',
        lessons: [
          {
            id: 'java-les-2',
            title: '2.1 ArrayList vs LinkedList & HashMap Collision Handling',
            duration: '24 min',
            language: 'java',
            codeSnippet: `import java.util.*;

public class CollectionsDemo {
    public static void main(String[] args) {
        Map<String, Integer> wordCounts = new HashMap<>();
        wordCounts.put("Java", 10);
        wordCounts.put("Spring", 25);
        wordCounts.merge("Java", 5, Integer::sum);
        System.out.println("Counts: " + wordCounts);
    }
}`,
            content: `Java's \`HashMap\` uses an array of buckets. When collisions occur, Java 8 converts linked list nodes into balanced Red-Black Trees once bucket size reaches \`TREEIFY_THRESHOLD = 8\`, reducing lookup latency from $O(n)$ to $O(\\log n)$.`,
            quiz: [
              {
                id: 'q-java-2',
                question: 'In Java 8+, when does a HashMap bucket convert from a LinkedList to a Red-Black Tree?',
                options: ['At 2 elements', 'At 8 elements (TREEIFY_THRESHOLD)', 'At 100 elements', 'Never'],
                correctIndex: 1,
                explanation: 'Java 8 optimizes hash collisions by treeifying buckets containing 8 or more entries.'
              }
            ]
          }
        ]
      },
      {
        id: 'java-mod-3',
        title: 'Module 3: Streams API, Functional Interfaces & Lambdas',
        lessons: [
          {
            id: 'java-les-3',
            title: '3.1 Declarative Pipelines with filter, map & reduce',
            duration: '25 min',
            language: 'java',
            codeSnippet: `import java.util.*;
import java.util.stream.Collectors;

public class StreamsDemo {
    public static void main(String[] args) {
        List<String> names = List.of("Alex", "Priya", "Arjun", "Vikram", "Ananya");
        List<String> result = names.stream()
            .filter(n -> n.startsWith("A"))
            .map(String::toUpperCase)
            .sorted()
            .collect(Collectors.toList());
        System.out.println("Filtered: " + result);
    }
}`,
            content: `Java Streams provide functional-style operations on streams of elements. Stream operations are divided into intermediate operations (lazy) and terminal operations (eager).`,
            quiz: [
              {
                id: 'q-java-3',
                question: 'Are intermediate stream operations in Java executed eagerly or lazily?',
                options: ['Eagerly immediately upon declaration', 'Lazily, executed only when a terminal operation is invoked', 'Synchronously on OS level', 'Randomly'],
                correctIndex: 1,
                explanation: 'Intermediate stream operations (like filter and map) are lazy and only execute when a terminal operation (like collect) is invoked.'
              }
            ]
          }
        ]
      },
      {
        id: 'java-mod-4',
        title: 'Module 4: Concurrency & Java 21 Virtual Threads',
        lessons: [
          {
            id: 'java-les-4',
            title: '4.1 Project Loom: Virtual Threads vs OS Platform Threads',
            duration: '28 min',
            language: 'java',
            codeSnippet: `public class VirtualThreadDemo {
    public static void main(String[] args) throws Exception {
        // Spawning 10,000 lightweight Virtual Threads with minimal RAM
        try (var executor = java.util.concurrent.Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 10_000; i++) {
                final int taskId = i;
                executor.submit(() -> {
                    Thread.sleep(100);
                    return taskId;
                });
            }
        }
        System.out.println("All 10,000 virtual threads finished cleanly!");
    }
}`,
            content: `Java 21 introduces **Virtual Threads** (Project Loom). Unlike heavy OS platform threads (which take ~1MB of stack each), virtual threads are managed in user space by the JVM and take only a few hundred bytes, allowing millions of concurrent tasks per JVM.`,
            quiz: [
              {
                id: 'q-java-4',
                question: 'What is the primary benefit of Java 21 Virtual Threads over traditional OS platform threads?',
                options: [
                  'Virtual threads make single-threaded code 10x faster',
                  'They allow millions of concurrent blocking I/O tasks with tiny memory footprint (~1KB vs 1MB)',
                  'They eliminate the need for Garbage Collection',
                  'They run without CPU cycles'
                ],
                correctIndex: 1,
                explanation: 'Virtual threads decoupling thread count from OS kernel threads, allowing massive concurrency for I/O bound web services.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 5. JavaScript / TypeScript
  {
    id: 'course-js-ts',
    title: 'JavaScript & TypeScript Mastery',
    slug: 'javascript-typescript',
    description: 'Master the event loop, async/await, closures, prototypes, TypeScript generics, and modern ESNext patterns.',
    category: 'languages',
    level: 'Beginner',
    durationHours: 30,
    icon: '⚡',
    color: 'from-amber-500 to-yellow-600',
    prerequisites: [],
    totalLessons: 4,
    skillsGained: ['Event Loop', 'Async/Await', 'TypeScript Generics', 'Closures', 'Promises', 'Type Narrowing'],
    instructorName: 'David K.',
    modules: [
      {
        id: 'js-mod-1',
        title: 'Module 1: The JavaScript Execution Context',
        lessons: [
          {
            id: 'js-les-1',
            title: '1.1 The Event Loop, Call Stack & Microtask Queue',
            duration: '20 min',
            language: 'javascript',
            codeSnippet: `console.log("1: Synchronous start");
setTimeout(() => console.log("2: Macrotask"), 0);
Promise.resolve().then(() => console.log("3: Microtask"));
console.log("4: Synchronous end");`,
            content: `Microtasks (Promise.then) always drain completely before the event loop advances to the next macrotask (setTimeout).`,
            quiz: [
              {
                id: 'q-js-1',
                question: 'Which queue has higher execution priority after the call stack empties?',
                options: ['Macrotask Queue', 'Microtask Queue', 'Worker Thread Queue', 'Garbage Collector'],
                correctIndex: 1,
                explanation: 'Microtasks are processed immediately when the call stack clears, before any macrotask runs.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 6. C# & .NET
  {
    id: 'course-csharp',
    title: 'C# & Modern .NET Core Web APIs',
    slug: 'csharp-dotnet-core',
    description: 'Master LINQ, async Task, ASP.NET Core Web API, Entity Framework, and enterprise microservice patterns.',
    category: 'languages',
    level: 'Intermediate',
    durationHours: 24,
    icon: '🔷',
    color: 'from-purple-700 to-indigo-600',
    prerequisites: ['OOP concepts'],
    totalLessons: 4,
    skillsGained: ['C# 12', 'LINQ', 'ASP.NET Core', 'Entity Framework Core', 'Dependency Injection'],
    instructorName: 'Marcus Vance',
    modules: [
      {
        id: 'cs-mod-1',
        title: 'Module 1: LINQ & Modern C# Features',
        lessons: [
          {
            id: 'cs-les-1',
            title: '1.1 LINQ Queries, Lambdas & Pattern Matching',
            duration: '22 min',
            language: 'csharp',
            codeSnippet: `var scores = new List<int> { 85, 92, 78, 96, 64 };
var topScores = scores.Where(s => s >= 85).OrderByDescending(s => s);
foreach (var s in topScores) {
    Console.WriteLine($"Score: {s}");
}`,
            content: `Language Integrated Query (LINQ) provides a declarative syntax for querying in-memory collections, databases, and XML documents.`,
            quiz: [
              {
                id: 'q-cs-1',
                question: 'What is deferred execution in LINQ?',
                options: [
                  'Query executes immediately when declared',
                  'Query execution is delayed until the data is enumerated (e.g., in a foreach loop)',
                  'Code runs only on background threads',
                  'Query is discarded'
                ],
                correctIndex: 1,
                explanation: 'LINQ queries with deferred execution only evaluate when their results are iterated.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 7. Go / Golang
  {
    id: 'course-go',
    title: 'Go (Golang) for High-Throughput Microservices',
    slug: 'golang-microservices',
    description: 'Goroutines, channels, pointers, HTTP server architecture, and low-latency cloud backend development.',
    category: 'languages',
    level: 'Intermediate',
    durationHours: 22,
    icon: '🐹',
    color: 'from-cyan-600 to-blue-500',
    prerequisites: ['Basic programming syntax'],
    totalLessons: 4,
    skillsGained: ['Goroutines', 'Channels', 'Select Statements', 'Gin Web Framework', 'Concurrency'],
    instructorName: 'Alex Rivera',
    modules: [
      {
        id: 'go-mod-1',
        title: 'Module 1: Concurrency with Goroutines and Channels',
        lessons: [
          {
            id: 'go-les-1',
            title: '1.1 Lightweight Threads (Goroutines) and Channel Communication',
            duration: '24 min',
            language: 'go',
            codeSnippet: `package main
import (
    "fmt"
    "time"
)

func worker(id int, ch chan string) {
    time.Sleep(time.Millisecond * 100)
    ch <- fmt.Sprintf("Worker %d completed", id)
}

func main() {
    ch := make(chan string)
    go worker(1, ch)
    msg := <-ch
    fmt.Println(msg)
}`,
            content: `Go uses CSP (Communicating Sequential Processes). Goroutines are managed in user space by the Go runtime scheduler (M:N scheduler) with an initial stack size of just 2KB.`,
            quiz: [
              {
                id: 'q-go-1',
                question: 'What is the default memory footprint of a new Goroutine in Go?',
                options: ['1 MB', '2 KB', '64 KB', '8 MB'],
                correctIndex: 1,
                explanation: 'Goroutines start with only ~2KB of stack memory, allowing thousands to run concurrently.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 8. SQL & Relational Databases
  {
    id: 'course-sql',
    title: 'SQL, Indexing & Database Engineering',
    slug: 'sql-database-engineering',
    description: 'PostgreSQL, MySQL, complex joins, window functions, B-Tree indexing, transactions, and ACID isolation levels.',
    category: 'languages',
    level: 'Beginner',
    durationHours: 20,
    icon: '🗄️',
    color: 'from-sky-700 to-indigo-800',
    prerequisites: [],
    totalLessons: 4,
    skillsGained: ['SELECT Joins', 'Window Functions', 'ACID Transactions', 'B-Tree Indexing', 'EXPLAIN ANALYZE'],
    instructorName: 'Prof. Ananya Sen',
    modules: [
      {
        id: 'sql-mod-1',
        title: 'Module 1: Joins & Window Functions',
        lessons: [
          {
            id: 'sql-les-1',
            title: '1.1 Inner vs Outer Joins & DENSE_RANK() Window Functions',
            duration: '20 min',
            language: 'sql',
            codeSnippet: `-- Find top 3 highest paid employees in each department
SELECT department_id, employee_name, salary,
       DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) as rank
FROM employees
WHERE salary > 50000;`,
            content: `Window functions perform calculations across a set of table rows related to the current row without collapsing rows like a GROUP BY.`,
            quiz: [
              {
                id: 'q-sql-1',
                question: 'What is the difference between RANK() and DENSE_RANK()?',
                options: [
                  'RANK skips positions after duplicates; DENSE_RANK leaves no gaps',
                  'DENSE_RANK only works on strings',
                  'RANK is deprecated',
                  'No difference'
                ],
                correctIndex: 0,
                explanation: 'If two rows tie for 1st place, RANK assigns the next row 3, whereas DENSE_RANK assigns 2.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 9. Data Structures & Algorithms
  {
    id: 'course-dsa',
    title: 'Data Structures & Algorithms: Zero to FAANG',
    slug: 'dsa-competitive',
    description: 'Master Big-O, arrays, linked lists, binary trees, graphs, dynamic programming, and interview patterns.',
    category: 'cs-fundamentals',
    level: 'Intermediate',
    durationHours: 45,
    icon: '🌳',
    color: 'from-emerald-600 to-teal-500',
    prerequisites: ['Python, Java, or C++ syntax fundamentals'],
    totalLessons: 6,
    skillsGained: ['Big-O Notation', 'Two Pointers', 'Sliding Window', 'Binary Search', 'Trees & Graphs', 'Dynamic Programming'],
    instructorName: 'Arjun Rao (Ex-Google)',
    modules: [
      {
        id: 'dsa-mod-1',
        title: 'Module 1: Asymptotic Analysis & Two Pointers',
        lessons: [
          {
            id: 'dsa-les-1',
            title: '1.1 Time & Space Complexity (Big-O, Omega, Theta)',
            duration: '20 min',
            language: 'python',
            codeSnippet: `def two_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        curr = nums[left] + nums[right]
        if curr == target: return [left, right]
        elif curr < target: left += 1
        else: right -= 1
    return []`,
            content: `Big-O represents the upper bound of the growth rate of an algorithm:
- **O(1):** Constant time
- **O(log n):** Logarithmic time (Binary Search)
- **O(n):** Linear time (Single loop scan)
- **O(n log n):** MergeSort & QuickSort
- **O(n²):** Quadratic time (Nested loops)`,
            quiz: [
              {
                id: 'q-dsa-1',
                question: 'What is the average time complexity of searching an element in a balanced Binary Search Tree (BST)?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                correctIndex: 1,
                explanation: 'A balanced BST cuts search space in half at each node step, yielding O(log n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 10. Operating Systems
  {
    id: 'course-os',
    title: 'Operating Systems: Architecture & Concurrency',
    slug: 'operating-systems-architecture',
    description: 'Processes, threads, CPU scheduling algorithms, virtual memory paging, mutex locks, and deadlock prevention.',
    category: 'cs-fundamentals',
    level: 'Intermediate',
    durationHours: 25,
    icon: '💻',
    color: 'from-blue-600 to-cyan-700',
    prerequisites: ['C or C++ basics'],
    totalLessons: 4,
    skillsGained: ['Virtual Memory', 'Page Faults', 'Process Scheduling', 'Semaphores & Mutexes', 'Coffman Conditions'],
    instructorName: 'Dr. Sarah Jenkins',
    modules: [
      {
        id: 'os-mod-1',
        title: 'Module 1: Processes, Virtual Memory & Deadlocks',
        lessons: [
          {
            id: 'os-les-1',
            title: '1.1 Virtual Memory Management: Page Tables & TLB',
            duration: '22 min',
            codeSnippet: `// Virtual Address Breakdown:
// Virtual Address = [ Page Number (VPN) | Offset ]
// Physical Address = [ Frame Number (PFN) | Offset ]`,
            content: `Virtual Memory isolates process address spaces. The Translation Lookaside Buffer (TLB) is a hardware cache on the CPU that speeds up virtual-to-physical address translations.`,
            quiz: [
              {
                id: 'q-os-1',
                question: 'What triggers a Page Fault in an operating system?',
                options: [
                  'Program compiles with errors',
                  'CPU attempts to access a virtual page not currently mapped to physical RAM',
                  'Hard drive runs out of disk space',
                  'User disconnects network'
                ],
                correctIndex: 1,
                explanation: 'A page fault occurs when a program tries to access a page in virtual address space that is not loaded in physical memory.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 11. Full-Stack Web Development
  {
    id: 'course-fullstack',
    title: 'Full-Stack Web Development: React, Node & APIs',
    slug: 'fullstack-web-development',
    description: 'Build production-ready full-stack applications with React, Tailwind CSS, Node.js, Express, and REST/GraphQL APIs.',
    category: 'web-dev',
    level: 'Intermediate',
    durationHours: 35,
    icon: '🌐',
    color: 'from-cyan-500 to-blue-600',
    prerequisites: ['HTML, CSS, and JavaScript fundamentals'],
    totalLessons: 4,
    skillsGained: ['React Hooks', 'State Management', 'REST API Design', 'Express.js', 'JWT Auth', 'MongoDB'],
    instructorName: 'Rachel Green',
    modules: [
      {
        id: 'fs-mod-1',
        title: 'Module 1: Modern React Architecture',
        lessons: [
          {
            id: 'fs-les-1',
            title: '1.1 React Hooks, Component Lifecycle & Batching',
            duration: '25 min',
            language: 'javascript',
            codeSnippet: `import { useState, useEffect } from 'react';

export function SkillCounter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Points: {count}
    </button>
  );
}`,
            content: `React 18 introduces concurrent rendering and automatic batching. Functional updates \`setCount(c => c + 1)\` prevent stale closure values.`,
            quiz: [
              {
                id: 'q-fs-1',
                question: 'What is the purpose of the dependency array in useEffect?',
                options: [
                  'To define CSS classes',
                  'To control when the effect re-runs based on value changes',
                  'To import external npm packages',
                  'To block synchronous execution'
                ],
                correctIndex: 1,
                explanation: 'The dependency array tells React to only re-run the effect function when one of its dependencies changes.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 12. AI & Generative AI
  {
    id: 'course-ai-genai',
    title: 'AI, LLMs, Prompt Engineering & RAG Agents',
    slug: 'artificial-intelligence-genai',
    description: 'From neural networks to Transformer architecture, fine-tuning, LangChain, vector databases, and multi-agent systems.',
    category: 'ai-ml',
    level: 'Advanced',
    durationHours: 40,
    icon: '🧠',
    color: 'from-purple-600 to-pink-600',
    prerequisites: ['Python basics', 'Linear algebra fundamentals'],
    totalLessons: 4,
    skillsGained: ['Transformers', 'LLM Prompting', 'Vector Embeddings', 'RAG Architecture', 'LangChain', 'AI Agents'],
    instructorName: 'Dr. Michael Chen',
    modules: [
      {
        id: 'ai-mod-1',
        title: 'Module 1: The Transformer Architecture & Attention Mechanism',
        lessons: [
          {
            id: 'ai-les-1',
            title: '1.1 Self-Attention, Query-Key-Value & Token Embeddings',
            duration: '30 min',
            language: 'python',
            codeSnippet: `# Scaled Dot-Product Attention:
# Attention(Q, K, V) = softmax( (Q * K^T) / sqrt(d_k) ) * V
import numpy as np

def scaled_attention(Q, K, V):
    d_k = Q.shape[-1]
    scores = np.matmul(Q, K.T) / np.sqrt(d_k)
    weights = np.exp(scores) / np.sum(np.exp(scores), axis=-1, keepdims=True)
    return np.matmul(weights, V)`,
            content: `The Transformer architecture replaces recurrent neural networks with the **Self-Attention mechanism**. This allows models to parallelize training and capture long-range contextual relationships.`,
            quiz: [
              {
                id: 'q-ai-1',
                question: 'Why are attention scores divided by sqrt(d_k) in scaled dot-product attention?',
                options: [
                  'To prevent gradients from vanishing or exploding when dot products grow large',
                  'To convert text into binary numbers',
                  'To reduce token vocabulary size',
                  'To guarantee zero memory usage'
                ],
                correctIndex: 0,
                explanation: 'Scaling prevents the dot products from growing excessively large, which pushes softmax into tiny gradient zones.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 13. Cloud & DevOps
  {
    id: 'course-cloud-devops',
    title: 'Cloud, Docker, Kubernetes & CI/CD Pipelines',
    slug: 'cloud-devops-mastery',
    description: 'Containerization, microservices orchestration with Kubernetes, GitHub Actions CI/CD, and AWS architecture.',
    category: 'cloud-devops',
    level: 'Intermediate',
    durationHours: 30,
    icon: '☁️',
    color: 'from-sky-500 to-indigo-600',
    prerequisites: ['Linux command line basics'],
    totalLessons: 4,
    skillsGained: ['Docker', 'Kubernetes Pods & Services', 'AWS EC2 & S3', 'CI/CD Workflows', 'Infrastructure as Code'],
    instructorName: 'Alex Rivera',
    modules: [
      {
        id: 'cloud-mod-1',
        title: 'Module 1: Docker Containers & Multi-Stage Builds',
        lessons: [
          {
            id: 'cloud-les-1',
            title: '1.1 Writing Optimized Dockerfiles for Node & Python',
            duration: '20 min',
            language: 'dockerfile',
            codeSnippet: `FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/dist ./dist
CMD ["node", "dist/server.js"]`,
            content: `Multi-stage builds keep production container images lean and secure by excluding compiler toolchains from final artifacts.`,
            quiz: [
              {
                id: 'q-cloud-1',
                question: 'What is the primary benefit of multi-stage Docker builds?',
                options: [
                  'Enables multi-cloud deployment',
                  'Drastically shrinks final image size and minimizes attack surfaces',
                  'Increases RAM on host machines',
                  'Disables container networking'
                ],
                correctIndex: 1,
                explanation: 'Multi-stage builds leave behind intermediate cache files and build dependencies in disposable stages.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-2',
        title: 'Module 2: RAII, Rule of 5 & Move Semantics (rvalue references)',
        lessons: [
          {
            id: 'cpp-les-2',
            title: '2.1 Move Constructors, std::move & Zero-Cost Resource Transfer',
            duration: '26 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <utility>

class Buffer {
public:
    int* data;
    size_t size;

    Buffer(size_t s) : size(s), data(new int[s]) {}
    ~Buffer() { delete[] data; }

    // Move constructor (no expensive deep-copy!)
    Buffer(Buffer&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }
};

int main() {
    Buffer b1(1000000);
    Buffer b2 = std::move(b1); // Pointer stolen, zero RAM copy!
    std::cout << "Moved buffer size: " << b2.size << std::endl;
    return 0;
}`,
            content: `The **Rule of Five** dictates that if a class manages resources and requires a custom Destructor, Copy Constructor, or Copy Assignment, it should also implement Move Constructor and Move Assignment. Move semantics (\`std::move\`) transfer ownership of heap buffers in $O(1)$ time without copying.`,
            quiz: [
              {
                id: 'q-cpp-2',
                question: 'What does std::move() actually do under the hood?',
                options: [
                  'It copies memory bytes to another CPU register',
                  'It unconditionally casts an expression to an rvalue reference (T&&)',
                  'It deletes the original object from RAM',
                  'It invokes the garbage collector'
                ],
                correctIndex: 1,
                explanation: 'std::move performs a static_cast to an rvalue reference, enabling the compiler to select move over copy constructors.'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-3',
        title: 'Module 3: C++ Standard Template Library (STL) Mastery',
        lessons: [
          {
            id: 'cpp-les-3',
            title: '3.1 Vectors, Hash Maps, Priority Queues & std::ranges',
            duration: '28 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <queue>
#include <algorithm>

int main() {
    // Max-heap priority queue
    std::priority_queue<int> maxHeap;
    maxHeap.push(10); maxHeap.push(30); maxHeap.push(20);

    std::cout << "Top element: " << maxHeap.top() << std::endl; // 30

    std::unordered_map<std::string, int> freq;
    freq["SkillVerse"] = 100;
    std::cout << "Score: " << freq["SkillVerse"] << std::endl;
    return 0;
}`,
            content: `The Standard Template Library provides industrial containers with guaranteed asymptotic bounds:
- \`std::vector\`: Contiguous dynamic array ($O(1)$ amortized append).
- \`std::unordered_map\`: Hash table with $O(1)$ average lookups.
- \`std::priority_queue\`: Binary heap ($O(\\log n)$ insert and extract-max).`,
            quiz: [
              {
                id: 'q-cpp-3',
                question: 'What is the worst-case lookup time in std::unordered_map due to catastrophic hash collisions?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                correctIndex: 2,
                explanation: 'If all keys hash to the same bucket and form a linked list, worst-case lookup degrades to O(n).'
              }
            ]
          }
        ]
      },
      {
        id: 'cpp-mod-4',
        title: 'Module 4: Generic Programming, Templates & C++20 Concepts',
        lessons: [
          {
            id: 'cpp-les-4',
            title: '4.1 Template Metaprogramming & Compile-Time Concepts',
            duration: '24 min',
            language: 'cpp',
            codeSnippet: `#include <iostream>
#include <concepts>

// C++20 Concept to constrain generic template
template<typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template<Numeric T>
T add_values(T a, T b) {
    return a + b;
}

int main() {
    std::cout << "Integer add: " << add_values(15, 25) << std::endl;
    std::cout << "Float add: " << add_values(3.14, 2.71) << std::endl;
    return 0;
}`,
            content: `Templates enable generic programming with compile-time polymorphism. C++20 **Concepts** provide explicit constraints on template parameters, producing clear, readable compiler error messages instead of long template error traces.`,
            quiz: [
              {
                id: 'q-cpp-4',
                question: 'What is the primary advantage of C++20 Concepts over traditional SFINAE (Substitution Failure Is Not An Error)?',
                options: [
                  'Concepts execute at runtime',
                  'Concepts provide clean, human-readable compile-time type constraints and clearer error messages',
                  'Concepts make code use 50% less RAM',
                  'Concepts remove the need for compilers'
                ],
                correctIndex: 1,
                explanation: 'Concepts formalize requirements for template parameters, drastically improving readability and error diagnostics.'
              }
            ]
          }
        ]
      }
    ]
  },

  // 14. Placement & Aptitude
  {
    id: 'course-placement-apt',
    title: 'Campus & Off-Campus Placement Accelerator',
    slug: 'campus-placement-aptitude',
    description: 'Crack company aptitude tests, logical puzzles, verbal ability, coding rounds, and technical HR interviews.',
    category: 'placement',
    level: 'Beginner',
    durationHours: 20,
    icon: '🎯',
    color: 'from-emerald-500 to-teal-700',
    prerequisites: [],
    totalLessons: 4,
    skillsGained: ['Speed Math', 'Quantitative Aptitude', 'Logical Syllogisms', 'Data Interpretation', 'Group Discussion'],
    instructorName: 'Prof. Ananya Sen',
    modules: [
      {
        id: 'place-mod-1',
        title: 'Module 1: Quantitative Aptitude Shortcuts',
        lessons: [
          {
            id: 'place-les-1',
            title: '1.1 Time, Speed & Distance: Relative Speed Formulas',
            duration: '18 min',
            codeSnippet: `// Relative speed shortcut:
// Same direction: S_rel = S1 - S2
// Opposite direction: S_rel = S1 + S2
// Time to cross = Total distance / Relative speed`,
            content: `Mastering relative speed and train crossing problems:
- Same direction: subtract speeds.
- Opposite direction: add speeds.
- Conversion factor: km/hr to m/s = Multiply by 5/18.`,
            quiz: [
              {
                id: 'q-place-1',
                question: 'A train 120m long travels at 54 km/hr. How long will it take to cross a standing pole?',
                options: ['6 seconds', '8 seconds', '10 seconds', '12 seconds'],
                correctIndex: 1,
                explanation: '54 km/hr = 54 * (5/18) = 15 m/s. Time = Distance / Speed = 120 / 15 = 8 seconds.'
              }
            ]
          }
        ]
      }
    ]
  }
];

export const INITIAL_PROBLEMS: CodingProblem[] = [
  {
    id: 'prob-1',
    title: 'Two Sum',
    slug: 'two-sum',
    difficulty: 'Easy',
    category: 'Arrays & Hashing',
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.`,
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      }
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      'Only one valid answer exists.'
    ],
    starterCode: {
      python: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []`,
      javascript: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) return [map.get(diff), i];
    map.set(nums[i], i);
  }
  return [];
}`,
      java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int diff = target - nums[i];
            if (map.containsKey(diff)) return new int[] { map.get(diff), i };
            map.put(nums[i], i);
        }
        return new int[0];
    }
}`,
      cpp: `#include <vector>
#include <unordered_map>

class Solution {
public:
    std::vector<int> twoSum(std::vector<int>& nums, int target) {
        std::unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); i++) {
            int diff = target - nums[i];
            if (seen.find(diff) != seen.end()) return {seen[diff], i};
            seen[nums[i]] = i;
        }
        return {};
    }
};`
    },
    testCases: [
      { input: '[2,7,11,15], 9', expectedOutput: '[0, 1]' },
      { input: '[3,2,4], 6', expectedOutput: '[1, 2]' }
    ],
    hints: ['Store each number and its index in a hash map.'],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    acceptedCount: 8420,
    totalSubmissions: 12150
  },
  {
    id: 'prob-2',
    title: 'Valid Palindrome',
    slug: 'valid-palindrome',
    difficulty: 'Easy',
    category: 'Strings',
    description: `A phrase is a palindrome if, after converting all uppercase letters into lowercase and removing non-alphanumeric characters, it reads the same forward and backward.`,
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true' },
      { input: 's = "race a car"', output: 'false' }
    ],
    constraints: ['1 <= s.length <= 2 * 10^5'],
    starterCode: {
      python: `def is_palindrome(s: str) -> bool:
    clean = [c.lower() for c in s if c.isalnum()]
    return clean == clean[::-1]`,
      javascript: `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}`,
      java: `class Solution {
    public boolean isPalindrome(String s) {
        String clean = s.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
        return clean.equals(new StringBuilder(clean).reverse().toString());
    }
}`,
      cpp: `#include <string>
#include <cctype>

class Solution {
public:
    bool isPalindrome(std::string s) {
        int left = 0, right = s.size() - 1;
        while (left < right) {
            while (left < right && !isalnum(s[left])) left++;
            while (left < right && !isalnum(s[right])) right--;
            if (tolower(s[left]) != tolower(s[right])) return false;
            left++; right--;
        }
        return true;
    }
};`
    },
    testCases: [
      { input: '"A man, a plan, a canal: Panama"', expectedOutput: 'true' },
      { input: '"race a car"', expectedOutput: 'false' }
    ],
    hints: ['Use two pointers moving inward from both ends.'],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    acceptedCount: 7120,
    totalSubmissions: 9800
  },
  {
    id: 'prob-3',
    title: 'Longest Substring Without Repeating Characters',
    slug: 'longest-substring-without-repeating',
    difficulty: 'Medium',
    category: 'Sliding Window',
    description: `Given a string \`s\`, find the length of the longest substring without repeating characters.`,
    examples: [
      { input: 's = "abcabcbb"', output: '3' },
      { input: 's = "bbbbb"', output: '1' }
    ],
    constraints: ['0 <= s.length <= 5 * 10^4'],
    starterCode: {
      python: `def length_of_longest_substring(s: str) -> int:
    char_map = {}
    left = 0
    max_len = 0
    for right, char in enumerate(s):
        if char in char_map and char_map[char] >= left:
            left = char_map[char] + 1
        char_map[char] = right
        max_len = max(max_len, right - left + 1)
    return max_len`,
      javascript: `function lengthOfLongestSubstring(s) {
  const map = new Map();
  let left = 0, maxLen = 0;
  for (let right = 0; right < s.length; right++) {
    if (map.has(s[right]) && map.get(s[right]) >= left) {
      left = map.get(s[right]) + 1;
    }
    map.set(s[right], right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
      java: `import java.util.*;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> map = new HashMap<>();
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (map.containsKey(c) && map.get(c) >= left) {
                left = map.get(c) + 1;
            }
            map.put(c, right);
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
      cpp: `#include <string>
#include <unordered_map>
#include <algorithm>

class Solution {
public:
    int lengthOfLongestSubstring(std::string s) {
        std::unordered_map<char, int> map;
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.size(); right++) {
            if (map.find(s[right]) != map.end() && map[s[right]] >= left) {
                left = map[s[right]] + 1;
            }
            map[s[right]] = right;
            maxLen = std::max(maxLen, right - left + 1);
        }
        return maxLen;
    }
};`
    },
    testCases: [
      { input: '"abcabcbb"', expectedOutput: '3' },
      { input: '"bbbbb"', expectedOutput: '1' }
    ],
    hints: ['Maintain a sliding window [left...right] and record the last seen index.'],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(min(n, m))',
    acceptedCount: 4320,
    totalSubmissions: 8900
  },
  {
    id: 'prob-4',
    title: 'Trapping Rain Water',
    slug: 'trapping-rain-water',
    difficulty: 'Hard',
    category: 'Two Pointers & Stack',
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.`,
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6' }
    ],
    constraints: ['1 <= n <= 2 * 10^4'],
    starterCode: {
      python: `def trap(height: list[int]) -> int:
    if not height: return 0
    left, right = 0, len(height) - 1
    left_max, right_max = height[left], height[right]
    water = 0
    while left < right:
        if left_max < right_max:
            left += 1
            left_max = max(left_max, height[left])
            water += left_max - height[left]
        else:
            right -= 1
            right_max = max(right_max, height[right])
            water += right_max - height[right]
    return water`,
      javascript: `function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = height[left], rightMax = height[right];
  let water = 0;
  while (left < right) {
    if (leftMax < rightMax) {
      left++;
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];
    } else {
      right--;
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
    }
  }
  return water;
}`,
      java: `class Solution {
    public int trap(int[] height) {
        int left = 0, right = height.length - 1;
        int leftMax = 0, rightMax = 0, water = 0;
        while (left < right) {
            if (height[left] < height[right]) {
                if (height[left] >= leftMax) leftMax = height[left];
                else water += leftMax - height[left];
                left++;
            } else {
                if (height[right] >= rightMax) rightMax = height[right];
                else water += rightMax - height[right];
                right--;
            }
        }
        return water;
    }
}`,
      cpp: `#include <vector>
#include <algorithm>

class Solution {
public:
    int trap(std::vector<int>& height) {
        int left = 0, right = height.size() - 1;
        int leftMax = 0, rightMax = 0, water = 0;
        while (left < right) {
            if (height[left] < height[right]) {
                if (height[left] >= leftMax) leftMax = height[left];
                else water += leftMax - height[left];
                left++;
            } else {
                if (height[right] >= rightMax) rightMax = height[right];
                else water += rightMax - height[right];
                right--;
            }
        }
        return water;
    }
};`
    },
    testCases: [
      { input: '[0,1,0,2,1,0,1,3,2,1,2,1]', expectedOutput: '6' }
    ],
    hints: ['Amount of water trapped at index i is min(left_max, right_max) - height[i].'],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    acceptedCount: 2150,
    totalSubmissions: 6700
  }
];

export const TECHNICAL_GAMES: GameChallenge[] = [
  {
    id: 'game-1',
    gameType: 'py-output',
    title: 'Python Output Prediction',
    question: 'What does this tricky Python snippet print?',
    codeSnippet: `x = [1, 2, 3]
y = x
y.append(4)
print(len(x))`,
    options: ['3', '4', 'Throws AttributeError', 'Undefined'],
    correctAnswer: '4',
    explanation: 'Lists are mutable. y = x copies the object reference, not the list. Modifying y alters x.',
    xpReward: 35,
    timeLimitSec: 25
  },
  {
    id: 'game-2',
    gameType: 'java-debug',
    title: 'Java Debugging Challenge',
    question: 'Identify the bug in this snippet:',
    codeSnippet: `String s1 = "SkillVerse";
String s2 = new String("SkillVerse");
if (s1 == s2) {
    System.out.println("Equal");
}`,
    options: [
      's1 == s2 compares memory addresses, not string content (should use .equals())',
      'String cannot be instantiated with new keyword',
      'System.out.println requires double parentheses',
      'No bug; prints Equal'
    ],
    correctAnswer: 's1 == s2 compares memory addresses, not string content (should use .equals())',
    explanation: 'In Java, the == operator checks reference equality. To compare character contents, always use .equals().',
    xpReward: 40,
    timeLimitSec: 30
  },
  {
    id: 'game-3',
    gameType: 'find-error',
    title: 'Find the Coding Error',
    question: 'Where is the off-by-one bug in this C++ loop that reverses an array?',
    codeSnippet: `int arr[5] = {1, 2, 3, 4, 5};
for (int i = 0; i <= 5; i++) {
    std::cout << arr[i] << " ";
}`,
    options: [
      'i <= 5 accesses index 5, which is out of bounds for an array of size 5',
      'Arrays in C++ start at index 1',
      'std::cout requires std::endl',
      'The loop condition must be i > 0'
    ],
    correctAnswer: 'i <= 5 accesses index 5, which is out of bounds for an array of size 5',
    explanation: 'Valid indices for size 5 are 0 through 4. i <= 5 causes an out-of-bounds memory access.',
    xpReward: 30,
    timeLimitSec: 25
  },
  {
    id: 'game-4',
    gameType: 'sql-challenge',
    title: 'SQL Query Challenge',
    question: 'Which query retrieves the 2nd highest salary from the Employee table?',
    options: [
      'SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);',
      'SELECT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 2;',
      'SELECT DISTINCT salary FROM Employee GROUP BY salary HAVING COUNT(*) = 2;',
      'SELECT SECOND_MAX(salary) FROM Employee;'
    ],
    correctAnswer: 'SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);',
    explanation: 'Subquery finding the maximum salary strictly smaller than the overall maximum correctly retrieves the 2nd highest salary.',
    xpReward: 45,
    timeLimitSec: 35
  },
  {
    id: 'game-5',
    gameType: 'dsa-puzzle',
    title: 'DSA Puzzle: Cycle Detection',
    question: 'In Floyd’s Cycle Finding Algorithm (Tortoise & Hare), if a cycle exists, why are fast (2 steps) and slow (1 step) guaranteed to meet?',
    options: [
      'The distance between them inside the cycle decreases by 1 in every iteration',
      'Both pointers have the same memory address from start',
      'Fast pointer reverses direction upon reaching cycle end',
      'Linked lists are always circular'
    ],
    correctAnswer: 'The distance between them inside the cycle decreases by 1 in every iteration',
    explanation: 'Relative speed is 1 step per loop iteration, so the gap closes by 1 each step modulo cycle length.',
    xpReward: 50,
    timeLimitSec: 40
  },
  {
    id: 'game-6',
    gameType: 'ds-matching',
    title: 'Data Structure Matching',
    question: 'Match the best data structure for implementing an Undo/Redo operation in a text editor:',
    options: ['Two Stacks', 'Queue', 'Binary Heap', 'Adjacency Matrix'],
    correctAnswer: 'Two Stacks',
    explanation: 'One stack tracks action history (Undo), and the second stack tracks popped actions (Redo).',
    xpReward: 30,
    timeLimitSec: 20
  },
  {
    id: 'game-7',
    gameType: 'net-sim',
    title: 'Networking Simulation: 3-Way Handshake',
    question: 'What is the correct sequence of TCP flag packets in a 3-way connection handshake?',
    options: ['SYN -> SYN-ACK -> ACK', 'ACK -> SYN -> FIN', 'SYN -> ACK -> RST', 'DATA -> ACK -> PUSH'],
    correctAnswer: 'SYN -> SYN-ACK -> ACK',
    explanation: 'Client sends SYN, server responds with SYN-ACK, and client acknowledges with ACK.',
    xpReward: 35,
    timeLimitSec: 25
  },
  {
    id: 'game-8',
    gameType: 'os-challenge',
    title: 'OS Challenge: Deadlock Conditions',
    question: 'Which of the following is NOT one of the 4 Coffman conditions for Deadlock?',
    options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption allowed by default', 'Circular Wait'],
    correctAnswer: 'Preemption allowed by default',
    explanation: 'The condition is No Preemption. If preemption is allowed, deadlocks can be broken!',
    xpReward: 40,
    timeLimitSec: 30
  },
  {
    id: 'game-9',
    gameType: 'cyber-puzzle',
    title: 'Cybersecurity: SQL Injection Defense',
    question: 'What is the most effective defense against SQL Injection attacks?',
    options: [
      'Parameterized Queries (Prepared Statements)',
      'Hiding the database error messages',
      'Encoding user input into Base64',
      'Increasing database RAM'
    ],
    correctAnswer: 'Parameterized Queries (Prepared Statements)',
    explanation: 'Prepared statements treat user input strictly as parameters/data, never as executable SQL code.',
    xpReward: 40,
    timeLimitSec: 30
  },
  {
    id: 'game-10',
    gameType: 'aptitude-speed',
    title: 'Aptitude Speed Test: Work & Time',
    question: 'Pipe A can fill a tank in 6 hours, and Pipe B in 12 hours. If both open together, how long will it take to fill the tank?',
    options: ['4 hours', '3 hours', '5 hours', '4.5 hours'],
    correctAnswer: '4 hours',
    explanation: 'Combined rate = 1/6 + 1/12 = 3/12 = 1/4 tank per hour. Total time = 4 hours.',
    xpReward: 30,
    timeLimitSec: 30
  }
];

export const COMPANY_PREPARATION_HUBS: CompanyPrep[] = [
  {
    id: 'comp-tcs',
    name: 'Tata Consultancy Services (TCS)',
    tagline: 'TCS NQT (National Qualifier Test) & Digital / Prime Hiring',
    logo: '🏢',
    tier: 'Service',
    eligibilityCriteria: '60% or 6.0 CGPA throughout 10th, 12th, and UG/PG. Up to 1 active backlog permitted in select rounds.',
    hiringProcess: [
      { roundName: 'Round 1: TCS NQT Cognitive + Technical', description: 'Numerical, Verbal, Reasoning Ability + Advanced Coding.', duration: '165 mins' },
      { roundName: 'Round 2: Technical Interview', description: 'OOP, DBMS, Project Deep-dive, DSA fundamentals.', duration: '35 mins' },
      { roundName: 'Round 3: Managerial & HR Round', description: 'Cultural fit, relocation flexibility, scenario questions.', duration: '20 mins' }
    ],
    assessmentPattern: [
      { section: 'Numerical Ability', questionCount: 20, durationMins: 25 },
      { section: 'Reasoning Ability', questionCount: 20, durationMins: 25 },
      { section: 'Verbal Ability', questionCount: 25, durationMins: 25 },
      { section: 'Advanced Technical / Coding', questionCount: 2, durationMins: 90 }
    ],
    aptitudeTopics: ['Time & Work', 'Percentages & Profit/Loss', 'Blood Relations', 'Syllogisms', 'Reading Comprehension'],
    technicalTopics: ['C / Java OOP', 'SQL Queries', 'Array Reversals', 'Recursion', 'Normalization'],
    sampleQuestions: [
      {
        id: 'tcs-q-1',
        round: 'Technical MCQs',
        question: 'What is the return type of the hashCode() method in Java Object class?',
        options: ['int', 'long', 'void', 'String'],
        answer: 'int',
        explanation: 'public int hashCode() returns a 32-bit signed integer hash value.',
        isVerifiedPreviousYear: true,
        yearSource: 'TCS NQT 2024 Actual Paper'
      },
      {
        id: 'tcs-q-2',
        round: 'Aptitude',
        question: 'A shopkeeper marks an item 20% above cost price and allows a 10% discount. What is the net profit percentage?',
        options: ['8%', '10%', '12%', '5%'],
        answer: '8%',
        explanation: 'Let CP = 100. MP = 120. SP = 120 * 0.9 = 108. Profit = 8%.',
        isVerifiedPreviousYear: true,
        yearSource: 'TCS NQT 2023 Cognitive'
      }
    ],
    codingRoundQuestions: [
      {
        id: 'tcs-code-1',
        title: 'Move Zeroes to End',
        difficulty: 'Easy',
        description: 'Given an integer array, move all zeroes to the end while maintaining the relative order of non-zero elements.',
        tags: ['Arrays', 'Two Pointers']
      }
    ],
    hrQuestions: [
      {
        question: 'Why do you want to join TCS over other IT service providers?',
        tips: 'Highlight TCS research labs, scale, client stability, and continuous upskilling programs.',
        bestAnswerApproach: 'Structure answer around Tata ethics, global career opportunities, and specific client domains like BFSI or healthcare.'
      }
    ]
  },
  {
    id: 'comp-infosys',
    name: 'Infosys',
    tagline: 'InfyTQ, HackWithInfy & Specialist Programmer (SP / DSE)',
    logo: '🔷',
    tier: 'Service',
    eligibilityCriteria: '65% or 6.5 CGPA in graduation. No current backlogs.',
    hiringProcess: [
      { roundName: 'Round 1: Online Assessment', description: 'Mathematical, Analytical, Verbal, Pseudocode, and Puzzle Solving.', duration: '100 mins' },
      { roundName: 'Round 2: Technical & HR Combined Interview', description: 'Core CS subjects, live coding snippet explanation, behavioral questions.', duration: '40 mins' }
    ],
    assessmentPattern: [
      { section: 'Reasoning Ability', questionCount: 15, durationMins: 25 },
      { section: 'Technical Ability (Pseudocode)', questionCount: 10, durationMins: 35 },
      { section: 'Verbal Ability', questionCount: 20, durationMins: 20 }
    ],
    aptitudeTopics: ['Seating Arrangement', 'Data Sufficiency', 'Cryptarithmetic Puzzles', 'Probability'],
    technicalTopics: ['Data Structures', 'DBMS Joins', 'Software Engineering Life Cycles', 'Java Collections'],
    sampleQuestions: [
      {
        id: 'infy-q-1',
        round: 'Pseudocode',
        question: 'What is the output of the following pseudocode?\nInteger a, b, c\nSet a = 4, b = 6, c = 2\na = (a + b) ^ c\nPrint a',
        options: ['8', '12', '10', '14'],
        answer: '8',
        explanation: 'a + b = 10. In binary: 10 is 1010, c is 2 (0010). 1010 XOR 0010 = 1000 (8 in decimal).',
        isVerifiedPreviousYear: true,
        yearSource: 'Infosys DSE Campus 2024'
      }
    ],
    codingRoundQuestions: [
      {
        id: 'infy-code-1',
        title: 'Grid Path Weight Minimization',
        difficulty: 'Medium',
        description: 'Find minimum path sum in an M x N grid from top-left to bottom-right moving only right or down.',
        tags: ['Dynamic Programming', 'Matrix']
      }
    ],
    hrQuestions: [
      {
        question: 'Are you comfortable working in different technical stacks or shifting from Dev to Cloud Support?',
        tips: 'Demonstrate adaptability and passion for learning new technologies.',
        bestAnswerApproach: 'Affirm enthusiasm for full-lifecycle exposure and cross-skilling across modern frameworks.'
      }
    ]
  },
  {
    id: 'comp-amazon',
    name: 'Amazon',
    tagline: 'Amazon SDE I Hiring (FEE & SDE Roles)',
    logo: '📦',
    tier: 'FAANG+',
    eligibilityCriteria: 'Bachelor’s or Master’s in CS/IT or related field. Strong foundational problem-solving.',
    hiringProcess: [
      { roundName: 'Round 1: Online Assessment (OA)', description: '2 DSA problems (Medium/Hard) + Work Style Assessment (Leadership Principles).', duration: '90 mins' },
      { roundName: 'Round 2: Technical Phone Screen / Live Code', description: 'DSA, problem decomposition, code cleanliness.', duration: '60 mins' },
      { roundName: 'Round 3: Virtual Loop (3-4 Rounds)', description: 'DSA, System Design (Object-Oriented), Leadership Principles (STAR method).', duration: '4 x 60 mins' }
    ],
    assessmentPattern: [
      { section: 'Coding Problem 1 (Arrays / Trees / Graphs)', questionCount: 1, durationMins: 40 },
      { section: 'Coding Problem 2 (DP / Greedy / Strings)', questionCount: 1, durationMins: 30 }
    ],
    aptitudeTopics: ['Amazon Leadership Principles', 'Scenario Decision Making'],
    technicalTopics: ['Binary Trees', 'Graph BFS/DFS', 'Heap / PriorityQueue', 'LRU Cache', 'Concurrency'],
    sampleQuestions: [
      {
        id: 'amz-q-1',
        round: 'Technical MCQs / System',
        question: 'Which Amazon Leadership Principle emphasizes looking around corners and being right a lot?',
        options: ['Are Right, A Lot', 'Customer Obsession', 'Bias for Action', 'Frugality'],
        answer: 'Are Right, A Lot',
        explanation: 'Leaders are right a lot. They have strong judgment and good instincts, seeking diverse perspectives.',
        isVerifiedPreviousYear: true,
        yearSource: 'Amazon SDE I OA Guide'
      }
    ],
    codingRoundQuestions: [
      {
        id: 'amz-code-1',
        title: 'Number of Islands',
        difficulty: 'Medium',
        description: 'Given an m x n 2D binary grid representing a map of 1s (land) and 0s (water), return the number of islands.',
        tags: ['BFS', 'DFS', 'Matrix']
      }
    ],
    hrQuestions: [
      {
        question: 'Tell me about a time you had to deliver a critical project under a tight deadline and incomplete specifications.',
        tips: 'Use the STAR method: Situation, Task, Action, Result. Highlight Bias for Action and Deliver Results.',
        bestAnswerApproach: 'Focus on how you prioritized high-impact deliverables, communicated trade-offs, and hit milestones.'
      }
    ]
  },
  {
    id: 'comp-google',
    name: 'Google',
    tagline: 'Google Software Engineer (SWE) & Campus Specialist',
    logo: '🔍',
    tier: 'FAANG+',
    eligibilityCriteria: 'BS/MS/PhD in Computer Science. Demonstrated algorithmic excellence and clean code architecture.',
    hiringProcess: [
      { roundName: 'Round 1: Google Online Challenge (GOC)', description: '2 highly complex algorithmic questions (Graph, DP, Range Queries).', duration: '60 mins' },
      { roundName: 'Round 2: Technical Phone Screening', description: 'Live coding on Google Docs / CoderPad without syntax autocompletion.', duration: '45 mins' }
    ],
    assessmentPattern: [
      { section: 'Algorithmic Problem 1', questionCount: 1, durationMins: 30 },
      { section: 'Algorithmic Problem 2', questionCount: 1, durationMins: 30 }
    ],
    aptitudeTopics: ['Algorithmic Logic', 'Mathematical Proofs', 'Combinatorics'],
    technicalTopics: ['Segment Trees', 'Trie', 'Topological Sort', 'Dijkstra', 'Dynamic Programming on Trees'],
    sampleQuestions: [
      {
        id: 'goog-q-1',
        round: 'CS Fundamentals',
        question: 'What is the time complexity to find the Shortest Path in a Directed Acyclic Graph (DAG) with negative edge weights?',
        options: ['O(V + E) using Topological Sort', 'O(V^3) using Floyd-Warshall', 'Cannot be solved because of negative edges', 'O(E log V) Dijkstra'],
        answer: 'O(V + E) using Topological Sort',
        explanation: 'Since the graph is acyclic, relaxing edges in topological order guarantees O(V + E) even with negative weights.',
        isVerifiedPreviousYear: true,
        yearSource: 'Google SWE Campus Assessment'
      }
    ],
    codingRoundQuestions: [
      {
        id: 'goog-code-1',
        title: 'Word Ladder II',
        difficulty: 'Hard',
        description: 'Find all shortest transformation sequences from beginWord to endWord using words in wordList.',
        tags: ['BFS', 'Backtracking', 'Hash Map']
      }
    ],
    hrQuestions: [
      {
        question: 'How do you handle ambiguity when project requirements shift radically mid-sprint?',
        tips: 'Demonstrate Googleyness, open communication, intellectual curiosity, and data-driven prioritization.',
        bestAnswerApproach: 'Explain how you ask probing questions, prototype rapidly, and validate hypotheses with user data.'
      }
    ]
  }
];

export const INITIAL_PROJECTS: ProjectTrack[] = [
  {
    id: 'proj-1',
    title: 'Autonomous AI Agent Support Desk',
    category: 'AI / ML',
    level: 'Advanced',
    description: 'Build an autonomous multi-tool AI agent using LangChain, vector search (Chroma/Pinecone), and OpenAI/Gemini API that autonomously resolves customer IT tickets.',
    techStack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'React'],
    estimatedHours: 35,
    milestones: [
      { id: 'm1', title: 'Milestone 1: Knowledge Ingestion & Chunking', description: 'Ingest PDF IT manuals and compute vector embeddings.', deliverable: 'Script generating embeddings into vector database', isCompleted: true },
      { id: 'm2', title: 'Milestone 2: Agent Tool Calling & Routing', description: 'Configure tool calling for ticket database lookups and email triggers.', deliverable: 'FastAPI agent endpoints returning structured JSON', isCompleted: false },
      { id: 'm3', title: 'Milestone 3: Interactive Web Chatbot Frontend', description: 'Build responsive React interface with message history and citations.', deliverable: 'Fully functional UI connecting to agent backend', isCompleted: false }
    ],
    aiReviewScore: 92,
    aiFeedback: 'Exceptional tool design. Ensure you implement fallback retry logic when vector search cosine similarity drops below 0.65.'
  },
  {
    id: 'proj-2',
    title: 'Cloud-Native Distributed Task Queue',
    category: 'Cloud / DevOps',
    level: 'Intermediate',
    description: 'Engineer a scalable asynchronous job worker system with Redis Pub/Sub, Node.js worker pools, and Docker Swarm deployment.',
    techStack: ['Node.js', 'Redis', 'Docker', 'PostgreSQL', 'Tailwind CSS'],
    estimatedHours: 25,
    milestones: [
      { id: 'm1', title: 'Milestone 1: Redis BullMQ Queue Setup', description: 'Design producer and consumer jobs with exponential backoff retries.', deliverable: 'Producer and consumer scripts running concurrently', isCompleted: true },
      { id: 'm2', title: 'Milestone 2: Real-time WebSocket Monitoring Dashboard', description: 'Broadcast active, waiting, and failed job metrics via Socket.IO.', deliverable: 'Live React monitoring dashboard with metrics chart', isCompleted: true },
      { id: 'm3', title: 'Milestone 3: Docker Compose & Health Checks', description: 'Containerize backend, workers, and Redis instance.', deliverable: 'docker-compose.yml running cleanly with zero errors', isCompleted: false }
    ],
    aiReviewScore: 88,
    aiFeedback: 'Clean separation of concerns. Add graceful shutdown handling for SIGTERM signals in your worker nodes.'
  }
];

export const CAREER_PATHS: CareerPath[] = [
  {
    id: 'path-fullstack',
    title: 'Full Stack Software Engineer',
    demandLevel: 'Very High',
    avgSalaryRange: '$85,000 - $145,000 / ₹8 - ₹24 LPA',
    description: 'Architect, develop, and deploy scalable web applications spanning reactive frontends, resilient microservices, and databases.',
    coreSkills: ['React.js', 'Node.js / Express', 'TypeScript', 'SQL & NoSQL', 'System Design', 'Git & CI/CD'],
    recommendedCourses: ['course-js-ts', 'course-fullstack', 'course-dsa'],
    recommendedProjects: ['proj-2'],
    topHiringCompanies: ['Google', 'Amazon', 'Microsoft', 'TCS', 'Infosys'],
    certificationsTarget: ['AWS Certified Developer', 'NexCode Full-Stack Professional']
  },
  {
    id: 'path-ai-engineer',
    title: 'AI / Machine Learning Engineer',
    demandLevel: 'Very High',
    avgSalaryRange: '$110,000 - $180,000 / ₹12 - ₹35 LPA',
    description: 'Design neural networks, integrate Large Language Models (LLMs), build Retrieval-Augmented Generation (RAG) pipelines, and deploy production AI agents.',
    coreSkills: ['Python', 'PyTorch', 'Transformers', 'Vector Databases', 'Prompt Engineering', 'LangChain'],
    recommendedCourses: ['course-python', 'course-ai-genai', 'course-dsa'],
    recommendedProjects: ['proj-1'],
    topHiringCompanies: ['Google DeepMind', 'Amazon AWS', 'Microsoft AI', 'Deloitte'],
    certificationsTarget: ['TensorFlow Developer Certificate', 'NexCode Specialist']
  }
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    authorName: 'Aarav Patel',
    authorRole: 'Student (Level 4)',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    category: 'Doubt',
    title: 'Why does my React state not update immediately after calling setState in a loop?',
    content: `Hey folks! I'm struggling with batching in React 18. When I do setCount(count + 1) three times inside an onClick handler, the state only increases by 1 instead of 3. Can someone explain why?`,
    codeSnippet: `const handleClick = () => {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
};`,
    tags: ['React', 'JavaScript', 'State Management'],
    upvotes: 14,
    hasUserUpvoted: false,
    timestamp: '2 hours ago',
    comments: [
      {
        id: 'c1',
        authorName: 'Dr. Sarah Jenkins',
        authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
        authorRole: 'Instructor',
        content: `Because setState is queued and count refers to the current closure value in that render! To fix it, use the updater function: setCount(prev => prev + 1)!`,
        timestamp: '1 hour ago',
        isSolution: true
      }
    ]
  }
];

export const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: 'SKV-2026-9812A',
    userId: 'user-student',
    studentName: 'Alex Mercer',
    title: 'Python for Software Engineering & Automation',
    category: 'Platform',
    issuer: 'NexCode Academic Board',
    issuedDate: '2026-10-15',
    skills: ['Python 3', 'OOP', 'Data Structures', 'Unit Testing', 'Algorithmic Problem Solving'],
    grade: 'Distinction',
    qrCodeVerificationUrl: 'https://nexcode.ai/verify/SKV-2026-9812A',
    status: 'Valid'
  },
  {
    id: 'SKV-2026-4431B',
    userId: 'user-student',
    studentName: 'Alex Mercer',
    title: 'Data Structures & Algorithms Industry Readiness',
    category: 'Platform',
    issuer: 'NexCode Engineering Council',
    issuedDate: '2026-11-02',
    skills: ['Binary Search', 'Sliding Window', 'Dynamic Programming', 'Graph Algorithms', 'Big-O Optimization'],
    grade: 'Merit',
    qrCodeVerificationUrl: 'https://nexcode.ai/verify/SKV-2026-4431B',
    status: 'Valid'
  }
];

export const DEFAULT_SKILL_PASSPORT: SkillPassport = {
  userId: 'user-student',
  studentName: 'Alex Mercer',
  headline: 'Aspiring Full-Stack & AI Engineer | Level 5 Learner',
  bio: 'Computer Science enthusiast dedicated to mastering scalable algorithms, generative AI agents, and resilient cloud architectures. 14-day learning streak on NexCode.',
  isPublicToRecruiters: true,
  shareableToken: 'passport_alex_mercer_2026',
  verifiedSkills: [
    { skill: 'Python', proficiency: 'Advanced', score: 92, evidenceCount: 18 },
    { skill: 'Data Structures (DSA)', proficiency: 'Proficient', score: 84, evidenceCount: 24 },
    { skill: 'JavaScript / TypeScript', proficiency: 'Proficient', score: 80, evidenceCount: 12 },
    { skill: 'React & Frontend', proficiency: 'Proficient', score: 86, evidenceCount: 8 },
    { skill: 'System Design', proficiency: 'Beginner', score: 65, evidenceCount: 4 },
    { skill: 'SQL & Databases', proficiency: 'Proficient', score: 78, evidenceCount: 10 }
  ],
  radarData: [
    { attribute: 'Problem Solving', score: 88 },
    { attribute: 'Code Quality', score: 82 },
    { attribute: 'System Thinking', score: 70 },
    { attribute: 'Placement Readiness', score: 85 },
    { attribute: 'Consistency', score: 95 },
    { attribute: 'Interview Communication', score: 78 }
  ],
  projectsCount: 2,
  certificatesCount: 2,
  problemsSolved: 34,
  githubUrl: 'https://github.com/alex-mercer-dev',
  linkedinUrl: 'https://linkedin.com/in/alexmercer-engineer'
};


// ---- Full curricula (replaces the placeholder / copy-pasted modules) ----
const FULL: Record<string, import('../types').CourseModule[]> = {
  'course-python': PYTHON_MODULES, 'course-java': JAVA_MODULES, 'course-c-lang': C_MODULES,
  'course-cpp': CPP_MODULES, 'course-js-ts': JS_MODULES, 'course-go': GO_MODULES, 'course-sql': SQL_MODULES,
};
const COPIED = [/RAII, Rule of 5/, /C\+\+ Standard Template Library \(STL\) Mastery/, /Generic Programming, Templates & C\+\+20 Concepts/];
export const INITIAL_COURSES: Course[] = BASE_COURSES.map(c => {
  const modules = FULL[c.id] ?? c.modules.filter(m => !COPIED.some(rx => rx.test(m.title)));
  const totalLessons = modules.reduce((n, m) => n + m.lessons.length, 0);
  return { ...c, modules, totalLessons, durationHours: FULL[c.id] ? Math.max(c.durationHours, Math.round(totalLessons * 1.5)) : c.durationHours };
});
