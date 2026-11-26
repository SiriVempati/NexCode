import { buildModules, M } from './helpers';
const mods: M[] = [
['Go Fundamentals',[
['Packages, Variables & Types','Every file belongs to a package; := declares and infers; zero values replace uninitialized state.',String.raw`package main
import "fmt"
func main() {
    x := 42
    var s string
    fmt.Println(x, s == "", 7/2, 7.0/2)
}`,['Zero value of a string?',['nil','Empty string','"0"','undefined'],1,'Go initializes variables to their zero value.']],
['Control Flow, Functions & Multiple Returns','for is the only loop; functions can return multiple values; defer runs at function exit.',String.raw`func div(a, b int) (int, error) {
    if b == 0 { return 0, fmt.Errorf("div by zero") }
    return a / b, nil
}
func main() { defer fmt.Println("bye"); q, _ := div(7, 2); fmt.Println(q) }`,['defer runs?',['Immediately','When the surrounding function returns','On panic only','Never'],1,'Deferred calls execute in LIFO order at return.']]]],
['Collections & Structs',[
['Arrays, Slices & Maps','Slices are views over arrays with length and capacity; append may reallocate. Maps are unordered hash tables.',String.raw`s := []int{1, 2, 3}
s = append(s, 4)
m := map[string]int{"a": 1}
if v, ok := m["z"]; !ok { fmt.Println("missing", v) }
fmt.Println(len(s), cap(s), s[1:3])`,['append may?',['Mutate nothing','Reallocate the backing array','Sort the slice','Fail silently'],1,'When capacity is exceeded a new array is allocated.']],
['Structs, Methods & Interfaces','Methods attach to types; interfaces are satisfied implicitly.',String.raw`type Shape interface { Area() float64 }
type Rect struct{ W, H float64 }
func (r Rect) Area() float64 { return r.W * r.H }
func main() { var s Shape = Rect{2, 3}; fmt.Println(s.Area()) }`,['How does a type implement an interface?',['implements keyword','Having the methods','Inheritance','Annotation'],1,'Satisfaction is implicit and structural.']]]],
['Pointers, Errors & Generics',[
['Pointers and Error Handling','Use pointer receivers to mutate; errors are values wrapped with %w and checked with errors.Is/As.',String.raw`type C struct{ n int }
func (c *C) Inc() { c.n++ }
var ErrNF = errors.New("not found")
func find() error { return fmt.Errorf("find: %w", ErrNF) }
func main() { fmt.Println(errors.Is(find(), ErrNF)) }`,['Pointer receiver is needed to?',['Read fields','Mutate the original value','Call methods','Embed types'],1,'A value receiver works on a copy.']],
['Generics (Go 1.18+)','Type parameters with constraints enable reusable functions and containers.',String.raw`type Number interface{ ~int | ~float64 }
func Sum[T Number](xs []T) T { var s T; for _, x := range xs { s += x }; return s }
func main() { fmt.Println(Sum([]int{1, 2, 3})) }`,['Generics use?',['Templates','Type parameters','Macros','Reflection only'],1,'Declared in square brackets.']]]],
['Concurrency',[
['Goroutines and Channels','Goroutines are lightweight threads; channels communicate between them; sync.WaitGroup waits for completion.',String.raw`ch := make(chan int)
var wg sync.WaitGroup
for i := 0; i < 3; i++ { wg.Add(1); go func(n int) { defer wg.Done(); ch <- n * n }(i) }
go func() { wg.Wait(); close(ch) }()
for v := range ch { fmt.Println(v) }`,['An unbuffered send blocks until?',['Never','A receiver is ready','Channel closes','Timer fires'],1,'It synchronizes sender and receiver.']],
['select, Context & Mutex','select waits on several channels; context carries cancellation and deadlines; sync.Mutex guards shared data.',String.raw`ctx, cancel := context.WithTimeout(context.Background(), time.Second)
defer cancel()
select {
case <-time.After(2 * time.Second): fmt.Println("slow")
case <-ctx.Done(): fmt.Println(ctx.Err())
}`,['ctx.Done() signals?',['Success','Cancellation or deadline','Panic','EOF'],1,'The channel closes when the context ends.']]]],
['Standard Library & Web',[
['net/http, JSON & io','Build servers with net/http; encode/decode with encoding/json and struct tags.',String.raw`type User struct { ID int $BQjson:"id"$BQ }
http.HandleFunc("/u", func(w http.ResponseWriter, r *http.Request) {
    json.NewEncoder(w).Encode(User{ID: 1})
})
http.ListenAndServe(":8080", nil)`.replace(/\$BQ/g, String.fromCharCode(96)),['JSON field names are set by?',['Comments','Struct tags','Reflection flags','Package name'],1,'e.g. json:"id" tags.']],
['Testing, Modules & Tooling','go mod manages dependencies; go test runs table-driven tests; go vet and gofmt keep code clean.',String.raw`func TestAdd(t *testing.T) {
    cases := []struct{ a, b, want int }{{1, 2, 3}, {0, 0, 0}}
    for _, c := range cases {
        if got := c.a + c.b; got != c.want { t.Errorf("got %d want %d", got, c.want) }
    }
}`,['Test files end with?',['_spec.go','_test.go','.test','Test.go'],1,'go test discovers *_test.go files.']]]],
];
export const GO_MODULES = buildModules('go', 'go', mods);
