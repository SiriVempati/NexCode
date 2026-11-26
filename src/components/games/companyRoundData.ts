/** Question banks for the company-selection-process games (aptitude, reasoning, pseudocode, verbal). */
export interface RoundQ { question: string; code?: string; answer: string; wrong: [string, string, string]; explanation: string }
const r = (question: string, answer: string, wrong: [string, string, string], explanation: string, code?: string): RoundQ => ({ question, code, answer, wrong, explanation });

export const APTITUDE_BANK: RoundQ[] = [
  r('What is 25% of 480?', '120', ['100', '125', '150'], '480 x 25 / 100 = 120.'),
  r('A car travels at 60 km/h. How long does it take to cover 150 km?', '2.5 hours', ['2 hours', '3 hours', '2.25 hours'], 'Time = distance / speed = 150 / 60 = 2.5 hours.'),
  r('An item bought for 500 is sold for 600. What is the profit percentage?', '20%', ['10%', '15%', '25%'], 'Profit 100 on cost 500 is 20%.'),
  r('A can finish a job in 10 days and B in 15 days. Working together, how many days do they need?', '6', ['5', '7', '8'], 'Rate = 1/10 + 1/15 = 1/6 per day, so 6 days.'),
  r('What is the average of 12, 18, 24, 30 and 36?', '24', ['22', '25', '26'], 'Sum is 120, and 120 / 5 = 24.'),
  r('Find the simple interest on 2000 at 5% per year for 3 years.', '300', ['250', '315', '350'], 'SI = 2000 x 5 x 3 / 100 = 300.'),
  r('Two numbers are in the ratio 3:5 and sum to 160. What is the larger number?', '100', ['60', '80', '96'], 'Each part is 160 / 8 = 20, so the larger is 5 x 20 = 100.'),
  r('What is the LCM of 12 and 18?', '36', ['24', '48', '72'], '12 = 2^2 x 3 and 18 = 2 x 3^2, so LCM = 2^2 x 3^2 = 36.'),
  r('A price of 1000 is cut by 20% and then by 10%. What is the final price?', '720', ['700', '750', '800'], '1000 x 0.8 x 0.9 = 720.'),
  r('A 200 m long train moves at 20 m/s. How long does it take to pass a pole?', '10 seconds', ['5 seconds', '20 seconds', '40 seconds'], 'Time = length / speed = 200 / 20 = 10 s.'),
  r('Two fair dice are rolled. What is the probability that the sum is 7?', '1/6', ['1/12', '1/9', '7/36'], 'Six of the 36 outcomes sum to 7, so the probability is 6/36 = 1/6.'),
  r('What is the value of 2^10?', '1024', ['512', '2048', '1000'], '2^10 = 1024.'),
  r('If 15% of a number is 45, what is the number?', '300', ['250', '325', '350'], '45 / 0.15 = 300.'),
  r('Pipe A fills a tank in 12 hours and pipe B empties it in 24 hours. How long to fill it with both open?', '24 hours', ['12 hours', '18 hours', '36 hours'], 'Net rate = 1/12 - 1/24 = 1/24 per hour.'),
];

export const REASONING_BANK: RoundQ[] = [
  r('Find the next number: 2, 6, 12, 20, 30, ?', '42', ['40', '44', '36'], 'Differences are 4, 6, 8, 10, so the next is 12 and 30 + 12 = 42.'),
  r('Find the next number: 1, 4, 9, 16, 25, ?', '36', ['30', '34', '49'], 'These are square numbers; the next is 6^2 = 36.'),
  r('If each letter is shifted forward by 2 (A becomes C), how is DOG written?', 'FQI', ['EPH', 'FPI', 'GQJ'], 'D to F, O to Q, G to I.'),
  r('A is the brother of B. B is the sister of C. C is the son of D. How is D related to A?', 'Father', ['Uncle', 'Brother', 'Grandfather'], 'A, B and C are siblings and D is the father of C, so D is also the father of A.'),
  r('A man walks 5 km north, 5 km east and 5 km south. How far is he from the start and in which direction?', '5 km east', ['5 km west', '10 km east', 'At the start'], 'North and south cancel, leaving 5 km east.'),
  r('Find the odd one out: 2, 3, 5, 9, 11', '9', ['2', '3', '11'], 'All others are prime; 9 = 3 x 3.'),
  r('Find the next number: 1, 1, 2, 3, 5, 8, ?', '13', ['11', '12', '14'], 'Each term is the sum of the two before it, so 5 + 8 = 13.'),
  r('What is the angle between the hands of a clock at 3:00?', '90 degrees', ['60 degrees', '75 degrees', '120 degrees'], 'The hour hand is on 3 and the minute hand on 12, a quarter of the dial: 90 degrees.'),
  r('Find the next number: 5, 10, 20, 40, ?', '80', ['60', '70', '100'], 'Each term doubles.'),
  r('All cats are animals. All animals are living things. Which conclusion is valid?', 'All cats are living things', ['All living things are cats', 'Some animals are not living', 'No cat is a living thing'], 'The two statements chain together, so every cat is a living thing.'),
  r('Find the next number: 100, 95, 85, 70, 50, ?', '25', ['20', '30', '35'], 'The subtracted amounts are 5, 10, 15, 20, 25, so 50 - 25 = 25.'),
  r('Today is Wednesday. What day will it be after 10 days?', 'Saturday', ['Friday', 'Sunday', 'Monday'], '10 mod 7 = 3, and Wednesday + 3 = Saturday.'),
  r('Find the next letter: A, C, F, J, O, ?', 'U', ['T', 'S', 'V'], 'Gaps grow by one: +2, +3, +4, +5, +6, so O + 6 = U.'),
  r('In a row, Ravi is 7th from the left and 10th from the right. How many people are in the row?', '16', ['15', '17', '18'], '7 + 10 - 1 = 16.'),
];

export const PSEUDOCODE_BANK: RoundQ[] = [
  r('What is printed?', '3', ['2', '4', '0'], 'The loop increments i until it is no longer below 3, so it ends at 3.', 'i = 0\nwhile (i < 3):\n    i = i + 1\nprint(i)'),
  r('What is printed?', '10', ['4', '6', '15'], '1 + 2 + 3 + 4 = 10.', 's = 0\nfor i = 1 to 4:\n    s = s + i\nprint(s)'),
  r('What is printed (C-style post-decrement)?', '9 10', ['10 9', '9 9', '10 10'], 'b receives the old value 10, then a is decremented to 9.', 'a = 10\nb = a--\nprint(a, b)'),
  r('What is printed?', 'A', ['B', 'AB', 'Nothing'], '7 is greater than 5 and less than 10, so the first branch runs.', 'x = 7\nif (x > 5 and x < 10)\n    print("A")\nelse\n    print("B")'),
  r('What is the final value of count?', '6', ['5', '3', '2'], 'The inner loop runs 2 times for each of the 3 outer iterations.', 'count = 0\nfor i = 0 to 2:\n    for j = 0 to 1:\n        count = count + 1'),
  r('What is printed?', '120', ['24', '60', '5'], 'It computes 5 x 4 x 3 x 2 = 120.', 'n = 5\nf = 1\nwhile (n > 1):\n    f = f * n\n    n = n - 1\nprint(f)'),
  r('What is printed (integer division)?', '2', ['2.5', '3', '1'], 'With integer division, 10 / 4 truncates to 2.', 'print(10 / 4)'),
  r('What is printed?', '-2', ['1', '0', '-1'], 'i goes 10, 7, 4, 1, -2; the loop stops once i is not above 0.', 'i = 10\ndo:\n    i = i - 3\nwhile (i > 0)\nprint(i)'),
  r('What does f(4) return?', '10', ['4', '6', '24'], 'f(4) = 4 + 3 + 2 + 1 = 10.', 'f(n):\n    if (n <= 1) return 1\n    return n + f(n - 1)'),
  r('What is printed (index starts at 0)?', 'b', ['a', 'c', 'abc'], 'Index 1 is the second character.', 's = "abc"\nprint(s[1])'),
  r('What is printed?', '7', ['4', '2', '9'], 'The loop keeps the largest value seen so far.', 'arr = [4, 2, 7]\nm = arr[0]\nfor v in arr:\n    if (v > m) m = v\nprint(m)'),
  r('What is printed?', '5', ['4', '3', '6'], 'Only multiples of 2 are skipped; the loop counts 1, 3, 5, 7, 9.', 'c = 0\nfor i = 1 to 10:\n    if (i % 2 == 0) continue\n    c = c + 1\nprint(c)'),
  r('What is printed?', '15', ['5', '10', '12'], 'The loop adds 5 three times.', 'x = 0\nfor i = 1 to 3:\n    x = x + 5\nprint(x)'),
  r('What is printed?', '4', ['3', '5', '2'], 'The string "code" has 4 characters.', 's = "code"\nprint(length(s))'),
];

export const VERBAL_BANK: RoundQ[] = [
  r('Choose the synonym of BENEVOLENT.', 'Kind', ['Cruel', 'Lazy', 'Angry'], 'Benevolent means well-meaning and kind.'),
  r('Choose the antonym of SCARCE.', 'Abundant', ['Rare', 'Limited', 'Meagre'], 'Scarce means in short supply; abundant is the opposite.'),
  r('Pick the grammatically correct sentence.', 'She doesn\'t like coffee.', ['She don\'t like coffee.', 'She not like coffee.', 'She doesn\'t likes coffee.'], 'A third-person singular subject takes "doesn\'t" followed by the base verb.'),
  r('Fill in the blank: Neither of the boys ___ present.', 'was', ['were', 'are', 'have been'], '"Neither" is treated as singular, so it takes "was".'),
  r('One word for "a person who speaks many languages".', 'Polyglot', ['Linguist', 'Orator', 'Pedant'], 'A polyglot speaks several languages.'),
  r('What does the idiom "a piece of cake" mean?', 'Very easy', ['Very sweet', 'A small portion', 'Very costly'], 'It describes something that takes little effort.'),
  r('Choose the synonym of CANDID.', 'Frank', ['Secretive', 'Shy', 'Clumsy'], 'Candid means open and honest.'),
  r('Fill in the blank: He is good ___ mathematics.', 'at', ['in', 'on', 'with'], 'The standard collocation is "good at".'),
  r('Which spelling is correct?', 'Accommodation', ['Acommodation', 'Accomodation', 'Acomodation'], 'It has double c and double m.'),
  r('Choose the antonym of TRANSPARENT.', 'Opaque', ['Clear', 'Thin', 'Bright'], 'Opaque means not allowing light through.'),
  r('Fill in the blank: If I ___ you, I would apply.', 'were', ['was', 'am', 'will be'], 'Hypothetical conditions use the subjunctive "were".'),
  r('What does "break the ice" mean?', 'Start a conversation', ['End a meeting', 'Cause damage', 'Feel cold'], 'It means to ease the initial awkwardness between people.'),
  r('Choose the word that best completes: The manager was known for his ___ decisions, always weighing every option.', 'prudent', ['rash', 'hasty', 'careless'], 'Prudent means careful and sensible.'),
  r('Identify the correct sentence.', 'The team has finished its work.', ['The team have finished it\'s work.', 'The team has finished it\'s work.', 'The team have finished their works.'], 'A collective noun takes a singular verb here, and "its" (no apostrophe) is the possessive.'),
];
