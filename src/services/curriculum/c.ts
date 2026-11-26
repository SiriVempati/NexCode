import { buildModules, M } from './helpers';
const mods: M[] = [
['C Fundamentals',[
['Program Structure, Types & printf/scanf','C is compiled and statically typed. Know sizes of int/long/char/double; format specifiers must match types.',String.raw`#include <stdio.h>
int main(void) {
    int n; double d = 3.5;
    scanf("%d", &n);
    printf("%d %.2f %zu\n", n, d, sizeof(int));
    return 0;
}`,['What does scanf need for an int?',['The value','The address (&n)','A string','A pointer to pointer'],1,'scanf writes through a pointer, so pass &n.']],
['Control Flow, Functions & Recursion','Functions are pass-by-value. Each call gets a stack frame; unbounded recursion overflows the stack.',String.raw`long fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }
int main(void) { for (int i = 0; i < 5; i++) printf("%ld ", fact(i)); }`,['C passes arguments by?',['Reference','Value','Name','Pointer always'],1,'Arguments are copied; use pointers to modify the caller.']]]],
['Arrays, Strings & Pointers',[
['Arrays and C Strings','Arrays decay to pointers. Strings are char arrays ending in a NUL byte.',String.raw`char s[] = "hello";
int len = 0; while (s[len]) len++;
printf("%d %zu\n", len, strlen(s));   // 5 5`,['A C string ends with?',['\\n','\\0','EOF','space'],1,'The NUL terminator marks the end.']],
['Pointers & Pointer Arithmetic','A pointer stores an address. p + 1 advances by sizeof(*p). Array indexing a[i] is *(a + i).',String.raw`int a[] = {10, 20, 30};
int *p = a;
printf("%d %d\n", *(p + 1), p[2]);   // 20 30`,['If int *p, what does p + 1 add in bytes?',['1','sizeof(int)','8','0'],1,'Pointer arithmetic scales by the pointee size.']]]],
['Dynamic Memory',[
['malloc, calloc, realloc, free','Heap memory must be freed exactly once. Check for NULL; set pointers to NULL after free.',String.raw`int *a = malloc(5 * sizeof *a);
if (!a) return 1;
for (int i = 0; i < 5; i++) a[i] = i;
a = realloc(a, 10 * sizeof *a);
free(a); a = NULL;`,['What causes a memory leak?',['Using free twice','Losing the pointer without free','Using calloc','Stack growth'],1,'Allocated memory with no remaining reference is leaked.']],
['Common Memory Bugs','Use-after-free, double free, buffer overflow and uninitialized reads cause undefined behavior. Use AddressSanitizer and Valgrind.',String.raw`// gcc -fsanitize=address -g main.c
int *p = malloc(sizeof(int));
free(p);
// *p = 1;   // use-after-free: ASan reports it`,['Which tool detects heap errors at runtime?',['gdb only','AddressSanitizer/Valgrind','make','ar'],1,'They instrument memory accesses.']]]],
['Structs, Unions & Enums',[
['Structs and Padding','Structs group fields; the compiler adds padding for alignment, so field order affects size.',String.raw`struct A { char c; int i; };      // usually 8 bytes
struct B { int i; char c; };      // usually 8 bytes
struct P { int x, y; } p = {1, 2};
printf("%zu %d\n", sizeof(struct A), p.x);`,['Why do structs have padding?',['Security','Alignment of fields','Debugging','Endianness'],1,'Aligned access is faster or required on some CPUs.']],
['Unions, Enums & typedef','A union shares one memory region among members; enums name integer constants; typedef creates aliases.',String.raw`typedef enum { RED, GREEN } Color;
typedef union { int i; float f; } Num;
Num n; n.f = 1.0f;
printf("%d\n", GREEN);`,['Union members share?',['Names','The same memory','Types','Functions'],1,'Only one member is meaningfully active at a time.']]]],
['Bitwise Operations',[
['Bit Masks and Shifts','Use & to test, | to set, & ~ to clear, ^ to toggle. Shift only unsigned values for portability.',String.raw`unsigned x = 0b1010;
x |= 1u << 0;        // set bit 0
x &= ~(1u << 3);     // clear bit 3
int on = (x >> 1) & 1;
printf("%u %d\n", x, on);`,['Which clears bit k?',['x |= 1<<k','x &= ~(1<<k)','x ^= k','x >>= k'],1,'AND with the inverted mask clears the bit.']],
['Bit Tricks','n & (n - 1) clears the lowest set bit; n & -n isolates it; XOR swaps and finds the lone element.',String.raw`int pop(unsigned n) { int c = 0; while (n) { n &= n - 1; c++; } return c; }
int pow2(unsigned n) { return n && !(n & (n - 1)); }`,['n & (n-1) does what?',['Doubles n','Clears the lowest set bit','Negates n','Sets all bits'],1,'It removes the rightmost 1 bit.']]]],
['Files, Preprocessor & Multi-file Projects',[
['File I/O','fopen/fgets/fprintf/fclose. Always check fopen result and use fgets instead of gets.',String.raw`FILE *f = fopen("a.txt", "r");
if (!f) { perror("open"); return 1; }
char line[256];
while (fgets(line, sizeof line, f)) fputs(line, stdout);
fclose(f);`,['Which is unsafe and removed from C11?',['fgets','gets','fopen','puts'],1,'gets cannot limit input length.']],
['Headers, Macros & Makefiles','Header guards prevent double inclusion; macros need parentheses; separate compilation links object files.',String.raw`#ifndef MATH_UTIL_H
#define MATH_UTIL_H
#define SQ(x) ((x) * (x))
int add(int, int);
#endif
/* gcc -c a.c b.c && gcc a.o b.o -o app */`,['Purpose of header guards?',['Speed','Prevent multiple inclusion','Encrypt code','Declare main'],1,'#ifndef avoids redefinition errors.']]]],
['Data Structures in C',[
['Linked Lists and Stacks','Nodes are heap-allocated structs linked by pointers. Free every node you allocate.',String.raw`typedef struct Node { int v; struct Node *next; } Node;
Node *push(Node *h, int v) { Node *n = malloc(sizeof *n); n->v = v; n->next = h; return n; }
void freeAll(Node *h) { while (h) { Node *t = h->next; free(h); h = t; } }`,['Insert at head of a singly linked list is?',['O(n)','O(1)','O(log n)','O(n^2)'],1,'Only the head pointer changes.']],
['Function Pointers & qsort','Function pointers enable callbacks and generic code such as qsort.',String.raw`int cmp(const void *a, const void *b) { return *(int*)a - *(int*)b; }
int arr[] = {5, 2, 9};
qsort(arr, 3, sizeof(int), cmp);`,['qsort takes a comparison?',['Macro','Function pointer','Lambda','Struct'],1,'It calls your function through a pointer.']]]],
];
export const C_MODULES = buildModules('c', 'c', mods);
