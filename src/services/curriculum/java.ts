import { buildModules, M } from './helpers';
const mods: M[] = [
['Java Basics',[
['Program Structure, Types & Operators','Java is statically typed and compiled to bytecode. Primitives (int, long, double, boolean, char) live on the stack; int overflow wraps silently.',String.raw`public class Main {
    public static void main(String[] args) {
        int a = Integer.MAX_VALUE;
        System.out.println(a + 1);      // -2147483648
        System.out.println(7 / 2 + " " + 7 / 2.0);
    }
}`,['What does Integer.MAX_VALUE + 1 give?',['Exception','2147483648','-2147483648','0'],2,'int arithmetic overflows and wraps around.']],
['Control Flow, Arrays & Strings','Strings are immutable; use StringBuilder in loops. Arrays are fixed-size and zero-indexed.',String.raw`int[] a = {5, 3, 8};
java.util.Arrays.sort(a);
StringBuilder sb = new StringBuilder();
for (int x : a) sb.append(x).append(' ');
System.out.println(sb.toString().trim());`,['Why prefer StringBuilder in loops?',['Strings are mutable','Avoids creating many intermediate Strings','It is thread-safe only','It compiles faster'],1,'Concatenating Strings in a loop creates a new object each time.']]]],
['Object-Oriented Java',[
['Classes, Constructors & Encapsulation','Fields are private by default practice; expose behavior through methods. Constructors initialize state; this refers to the instance.',String.raw`class Account {
    private double balance;
    Account(double b) { this.balance = b; }
    void deposit(double d) { if (d <= 0) throw new IllegalArgumentException(); balance += d; }
    double getBalance() { return balance; }
}`,['What is encapsulation?',['Using many classes','Hiding state behind methods','Inheriting fields','Overloading'],1,'Private state is accessed through controlled methods.']],
['Inheritance, Polymorphism, Interfaces & Records','Subclasses override methods; dynamic dispatch picks the runtime type. Interfaces define contracts; records are concise immutable data carriers.',String.raw`interface Shape { double area(); }
record Circle(double r) implements Shape { public double area() { return Math.PI * r * r; } }
record Rect(double w, double h) implements Shape { public double area() { return w * h; } }
Shape s = new Circle(2); System.out.println(s.area());`,['Which call is chosen with Shape s = new Circle(2)?',['Compile-time type method','Runtime type method','Random','Static method'],1,'Overridden instance methods use dynamic dispatch.']]]],
['Memory, JVM & Garbage Collection',[
['Stack vs Heap & the JVM','Local variables and frames live on the thread stack; objects live on the heap. The JVM runs bytecode via interpreter plus JIT compilation.',String.raw`void f() {
    int x = 5;                 // stack
    Object o = new Object();   // reference on stack, object on heap
}`,['Where are Java objects allocated?',['Stack','Heap','Registers','Disk'],1,'Objects live on the heap; references live on the stack.']],
['Garbage Collection & References','GC reclaims unreachable objects (G1 is the default). Weak/soft references allow caches; avoid finalizers.',String.raw`import java.lang.ref.WeakReference;
Object o = new Object();
WeakReference<Object> w = new WeakReference<>(o);
o = null;
System.gc();   // hint only
System.out.println(w.get());`,['When can an object be collected?',['After scope ends always','When it is unreachable','Never','Only at exit'],1,'Reachability, not scope, decides collectability.']]]],
['Collections Framework & Generics',[
['List, Set, Map & Queue','ArrayList is a resizable array; LinkedList a doubly linked list; HashMap gives average O(1); TreeMap keeps keys sorted; PriorityQueue is a heap.',String.raw`Map<String, Integer> m = new HashMap<>();
for (String w : "a b a c a".split(" ")) m.merge(w, 1, Integer::sum);
Deque<Integer> dq = new ArrayDeque<>();
dq.push(1); dq.addLast(2);
System.out.println(m);`,['Which keeps keys sorted?',['HashMap','TreeMap','ArrayList','HashSet'],1,'TreeMap is a red-black tree ordered by key.']],
['Generics, equals/hashCode & Comparators','Generics add compile-time type safety (erased at runtime). Objects used as HashMap keys must override equals and hashCode consistently.',String.raw`record P(String n, int age) {}
List<P> ps = new ArrayList<>(List.of(new P("a", 30), new P("b", 20)));
ps.sort(Comparator.comparingInt(P::age).thenComparing(P::n));
System.out.println(ps);`,['If equals() is overridden, you should also override?',['toString','hashCode','finalize','clone'],1,'Equal objects must have equal hash codes.']]]],
['Exceptions & I/O',[
['Checked vs Unchecked Exceptions','Checked exceptions must be declared or handled; RuntimeException subclasses need not be. try-with-resources closes AutoCloseable automatically.',String.raw`try (var br = new java.io.BufferedReader(new java.io.FileReader("a.txt"))) {
    System.out.println(br.readLine());
} catch (java.io.IOException e) {
    System.err.println("I/O failed: " + e.getMessage());
}`,['IOException is a?',['Unchecked exception','Checked exception','Error','Runtime exception'],1,'It extends Exception, not RuntimeException.']],
['NIO.2 Files & Serialization','Files and Path make file work concise; use JSON libraries (Jackson) rather than Java serialization.',String.raw`import java.nio.file.*;
Path p = Path.of("notes.txt");
Files.writeString(p, "hello\nworld");
System.out.println(Files.readAllLines(p));`,['Preferred modern file API?',['java.io.File only','java.nio.file.Files/Path','System.in','Runtime.exec'],1,'NIO.2 offers a cleaner, richer API.']]]],
['Streams, Lambdas & Optional',[
['Functional Interfaces & Lambdas','A functional interface has one abstract method; lambdas and method references implement it.',String.raw`Function<Integer,Integer> sq = x -> x * x;
BiFunction<Integer,Integer,Integer> add = Integer::sum;
Predicate<String> empty = String::isEmpty;
System.out.println(sq.apply(5) + " " + add.apply(1, 2));`,['Which is a functional interface?',['Comparable<T> only','Runnable','Object','List'],1,'Runnable has a single abstract method run().']],
['Stream Pipelines & Optional','Streams are lazy: intermediate ops (filter, map) run only when a terminal op (collect, sum) is invoked.',String.raw`var r = java.util.stream.IntStream.rangeClosed(1, 10)
    .filter(n -> n % 2 == 0).map(n -> n * n).boxed().toList();
System.out.println(r);
Optional<String> o = Optional.of("x");
System.out.println(o.map(String::toUpperCase).orElse("none"));`,['When does a stream pipeline execute?',['At filter()','At the terminal operation','At creation','Never'],1,'Intermediate operations are lazy.']]]],
['Concurrency & Virtual Threads',[
['Threads, synchronized & Executors','Shared mutable state needs synchronization. Prefer ExecutorService and concurrent collections over raw threads.',String.raw`ExecutorService ex = Executors.newFixedThreadPool(4);
Future<Integer> f = ex.submit(() -> 21 * 2);
System.out.println(f.get());
ex.shutdown();
AtomicInteger c = new AtomicInteger(); c.incrementAndGet();`,['Atomic classes provide?',['Lock-free thread-safe updates','Faster loops','Garbage collection','Serialization'],0,'They use CAS operations for atomic updates.']],
['Java 21 Virtual Threads & CompletableFuture','Virtual threads are lightweight and ideal for blocking I/O; CompletableFuture composes async work.',String.raw`try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {
    for (int i = 0; i < 1000; i++) ex.submit(() -> { Thread.sleep(100); return 1; });
}
CompletableFuture.supplyAsync(() -> 5).thenApply(x -> x * 2).thenAccept(System.out::println);`,['Virtual threads are best for?',['CPU-heavy loops','Many blocking I/O tasks','Native code','GUI painting'],1,'They make blocking code scale cheaply.']]]],
['Modern Java Features',[
['var, Switch Expressions, Records & Sealed Types','Java 17-21 adds pattern matching for switch, records, sealed interfaces and text blocks.',String.raw`sealed interface Expr permits Num, Add {}
record Num(int v) implements Expr {}
record Add(Expr l, Expr r) implements Expr {}
static int eval(Expr e) {
    return switch (e) { case Num n -> n.v(); case Add a -> eval(a.l()) + eval(a.r()); };
}`,['Why seal an interface?',['Speed','Restrict permitted implementations (exhaustive switches)','Hide methods','Enable GC'],1,'The compiler can check switches over a closed hierarchy.']],
['Build Tools & Testing: Maven, Gradle, JUnit 5','Maven/Gradle manage dependencies and builds. JUnit 5 tests use @Test and assertions.',String.raw`import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class MathTest {
    @Test void adds() { assertEquals(4, 2 + 2); }
}`,['Which annotation marks a JUnit 5 test?',['@Run','@Test','@Check','@Case'],1,'@Test from org.junit.jupiter.api.']]]],
['Spring Boot & Databases',[
['REST APIs with Spring Boot','Controllers map HTTP routes; Spring Boot auto-configures an embedded server and dependency injection.',String.raw`@RestController
@RequestMapping("/api/users")
class UserController {
    @GetMapping("/{id}")
    Map<String,Object> get(@PathVariable long id) { return Map.of("id", id); }
}`,['What does @RestController combine?',['@Controller + @ResponseBody','@Service + @Repository','@Bean + @Scope','@Entity + @Table'],0,'It returns response bodies directly (JSON).']],
['JPA/Hibernate & JDBC','JPA maps classes to tables via @Entity; Spring Data repositories remove CRUD boilerplate. Always use parameterized queries.',String.raw`@Entity class User { @Id @GeneratedValue Long id; String email; }
interface UserRepo extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}`,['Why parameterized queries?',['Speed only','Prevent SQL injection','Shorter SQL','Needed for joins'],1,'Parameters are never parsed as SQL.']]]],
];
export const JAVA_MODULES = buildModules('java', 'java', mods);
