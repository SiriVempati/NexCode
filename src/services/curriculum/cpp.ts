import { buildModules, M } from './helpers';
const mods: M[] = [
['C++ Basics',[
['Types, References & I/O','C++ adds references, bool, auto and iostream. A reference is an alias that cannot be reseated.',String.raw`#include <iostream>
int main() {
    int x = 5; int& r = x; r = 9;
    auto y = 3.5;
    std::cout << x << " " << y << "\n";
}`,['A reference differs from a pointer because it?',['Can be null','Must be bound at init and cannot be reseated','Has no type','Is always const'],1,'References alias one object for life.']],
['Functions, Overloading & const','Functions can be overloaded and take parameters by value, reference or const reference. const-correctness documents intent.',String.raw`int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }
void show(const std::string& s) { std::cout << s; }`,['Why pass large objects by const&?',['To copy them','To avoid copies while preventing modification','To allow null','To enable overload'],1,'No copy and no mutation.']]]],
['Classes & OOP',[
['Classes, Constructors, Destructors','Constructors initialize via member-initializer lists; the destructor runs at scope exit (RAII).',String.raw`class Buf {
    int* d; size_t n;
public:
    explicit Buf(size_t n) : d(new int[n]), n(n) {}
    ~Buf() { delete[] d; }
};`,['What does RAII mean?',['Resource acquisition is initialization','Random access in iteration','Reference after init','Runtime allocation'],0,'Resources are tied to object lifetime.']],
['Inheritance & Virtual Functions','Mark base destructors virtual. Use override and final; virtual dispatch uses a vtable.',String.raw`struct Shape { virtual double area() const = 0; virtual ~Shape() = default; };
struct Sq : Shape {
    double s; explicit Sq(double s) : s(s) {}
    double area() const override { return s * s; }
};`,['Why make a base destructor virtual?',['Speed','Correct cleanup via base pointers','Enable templates','Avoid inheritance'],1,'Otherwise deleting via base is undefined behavior.']]]],
['Memory, Smart Pointers & Move Semantics',[
['unique_ptr, shared_ptr, weak_ptr','Prefer make_unique/make_shared. unique_ptr owns exclusively; shared_ptr counts references; weak_ptr breaks cycles.',String.raw`auto a = std::make_unique<int>(5);
auto b = std::make_shared<int>(7);
std::weak_ptr<int> w = b;
if (auto s = w.lock()) std::cout << *s;`,['Which expresses exclusive ownership?',['shared_ptr','unique_ptr','raw pointer','weak_ptr'],1,'unique_ptr cannot be copied, only moved.']],
['Rule of 0/3/5 and Move Semantics','Moves transfer resources instead of copying. Prefer the Rule of Zero by using RAII members.',String.raw`std::vector<int> a(1000000, 1);
std::vector<int> b = std::move(a);   // steals buffer, O(1)
// a is valid but unspecified afterwards`,['std::move does what?',['Moves memory physically','Casts to an rvalue reference','Deletes object','Copies deeply'],1,'It only enables move construction/assignment.']]]],
['STL Containers & Algorithms',[
['vector, map, unordered_map, set, deque','vector is contiguous with O(1) amortized push_back; map is ordered O(log n); unordered_map is average O(1).',String.raw`std::vector<int> v = {3, 1, 2};
std::sort(v.begin(), v.end());
std::unordered_map<std::string,int> m; m["a"]++;
std::priority_queue<int> pq; pq.push(5);`,['Which is ordered by key?',['unordered_map','map','vector','array'],1,'std::map is a balanced tree.']],
['Algorithms, Iterators, Lambdas & Ranges','<algorithm> works on iterator ranges; lambdas customize behavior; C++20 ranges compose views.',String.raw`std::vector<int> v = {5, 2, 8, 1};
std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
auto it = std::lower_bound(v.rbegin(), v.rend(), 4);
int s = std::accumulate(v.begin(), v.end(), 0);`,['lower_bound requires the range to be?',['Sorted','Unique','Non-empty','Reversed'],0,'Binary search needs sorted data.']]]],
['Templates & Generic Programming',[
['Function and Class Templates','Templates are instantiated at compile time per type, giving zero-cost generics.',String.raw`template <typename T>
T maxOf(T a, T b) { return a > b ? a : b; }
template <typename T> struct Box { T v; };
std::cout << maxOf(3, 7) << maxOf(2.5, 1.5);`,['Templates are resolved at?',['Runtime','Compile time','Link-time only','Load time'],1,'The compiler generates code for each type used.']],
['Concepts and constexpr (C++20)','Concepts constrain template parameters; constexpr evaluates at compile time.',String.raw`template <std::integral T> T twice(T x) { return x * 2; }
constexpr int fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }
static_assert(fact(5) == 120);`,['What do concepts provide?',['Faster loops','Named constraints on template args','Garbage collection','Reflection'],1,'They give clear requirements and error messages.']]]],
['Exceptions, Files & Strings',[
['Exceptions and noexcept','Throw by value, catch by const reference. Destructors must not throw.',String.raw`try { throw std::runtime_error("bad"); }
catch (const std::exception& e) { std::cerr << e.what(); }
void safe() noexcept {}`,['Catch exceptions by?',['Value','const reference','Raw pointer','Void'],1,'Avoids slicing and copies.']],
['std::string, string_view & fstream','string_view is a non-owning view; fstream handles files with RAII.',String.raw`std::ifstream in("a.txt");
std::string line;
while (std::getline(in, line)) std::cout << line << "\n";
std::string_view sv = "hello"; sv.remove_prefix(1);`,['string_view owns its characters?',['Yes','No','Only if const','Only on heap'],1,'It references storage owned elsewhere.']]]],
['Concurrency',[
['thread, mutex, atomic','Protect shared data with mutex and lock_guard; atomic gives lock-free single-variable operations.',String.raw`std::mutex m; int c = 0;
auto f = [&] { for (int i = 0; i < 1000; i++) { std::lock_guard<std::mutex> g(m); ++c; } };
std::thread a(f), b(f); a.join(); b.join();`,['A data race occurs when?',['Two threads read','Unsynchronized conflicting access with a write','Mutex is used','Threads join'],1,'It is undefined behavior.']],
['async, future & jthread','std::async returns a future; C++20 jthread joins automatically and supports stop tokens.',String.raw`auto f = std::async(std::launch::async, [] { return 42; });
std::cout << f.get();
std::jthread t([] { /* work */ });`,['future.get() does what?',['Cancels task','Waits for and returns the result','Starts thread','Locks mutex'],1,'It blocks until the value is ready.']]]],
];
export const CPP_MODULES = buildModules('cpp', 'cpp', mods);
