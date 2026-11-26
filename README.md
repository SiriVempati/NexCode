# NexCode — From Zero Knowledge to Industry Ready

> **Tagline:** Learn. Practice. Build. Compete. Get Certified. Get Hired.

NexCode is an enterprise-grade, full-stack, AI-powered learning and career development platform engineered to transition complete beginners to industry readiness without switching between disconnected websites.

---

## 🔑 Login Accounts for All 5 User Roles

Nobody is signed in by default. Every visitor (student, recruiter, admin, instructor, mentor) lands on the **login page first** and must sign in or register before any screen opens. The demo-account chips on that page only fill in the form; you still press Sign in.

| Role | Name | Email | Password | Primary Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Student** | Alex Mercer | `student@nexcode.ai` | `password123` | Roadmaps, Courses, Coding Arena, Mock Interviews, Skill Passport |
| **Recruiter** | Elena Vance | `recruiter@nexcode.ai` | `password123` | Talent search, verify Skill Passports, shortlist candidates |
| **Admin** | Marcus Vance | `admin@nexcode.ai` | `password123` | System telemetry, user management, audit logs, sandbox health |
| **Instructor** | Dr. Sarah Jenkins | `instructor@nexcode.ai` | `password123` | Publish courses, author modules, review assessments |
| **Mentor** | Vikram Mehta | `mentor@nexcode.ai` | `password123` | Guide students, evaluate projects, host mock interview coaching |

*Use **Sign out** in the sidebar footer or the header dropdown to switch accounts. Role switching without a password was removed.*

---

## 🌓 Light & Dark Mode Toggle

- Accessible directly from the **Sun / Moon toggle icon** in the top navigation bar.
- Automatically persists your theme preference in `localStorage`.
- Designed with high-contrast accessibility: crisp slate/white for Light Mode and dark navy/electric blue accents for Dark Mode.

---

## 🎙️ Real-Time Proctored Mock Interview Studio

Renamed and reimagined from the ground up as a **real-time AI-proctored interview chamber**:

- **Candidate Webcam Video Feed:** Live camera preview using browser `getUserMedia` with face-tracking bounding box.
- **AI Video Proctoring Status:**
  - 👁️ **Eye-Tracking Monitor:** Live status (`Focused on Screen` vs `Looking Away`).
  - 👤 **Face Detection Telemetry:** Active face count tracking (confidence > 99%).
  - 🖥️ **Tab-Switch & Focus Detector:** Records zero-violation integrity scores when candidates leave the interview window.
  - 🎙️ **Ambient Noise Meter:** Decibel frequency visualizer.
- **AI Interviewer Video Tile:** Features Dr. Ava Reynolds with live speech synthesis (`window.speechSynthesis`) speaking interview questions aloud!
- **Voice Response:** Voice speech input button and transcript synchronization.
- **Embedded AI Interview Chatbot:** In-session copilot drawer allowing candidates to ask for hints, question clarifications, or STAR format guidelines without leaving the video stream.
- **Proctoring Audit & Performance Report:** Generates a full rubric scorecard evaluating technical accuracy, communication clarity, missing concepts, and proctoring integrity with PDF export.

---

## 📚 Smart Learning Academy Curriculum

Expanded curricula with full chapters, lessons, code snippets, notes, and topic-wise assessment MCQs:

1. **Python: From Zero to Industry Pro** (OOP, Dunder methods, dynamic typing, comprehensions)
2. **C Programming: Low-Level Foundations** (Pointers, heap allocation, `malloc` / `free`, structs)
3. **C++ Systems Programming & STL** (Smart pointers, `std::unique_ptr`, memory safety)
4. **Java 21 Enterprise & Spring Boot** (JVM internals, Heap vs Stack, String Constant Pool)
5. **JavaScript & TypeScript Mastery** (Event Loop, Microtasks vs Macrotasks, Closures, Generics)
6. **C# & Modern .NET Core Web APIs** (LINQ, deferred execution, lambdas, Entity Framework)
7. **Go (Golang) Microservices** (Goroutines, CSP channels, concurrency scheduler)
8. **SQL & Database Engineering** (Window functions, `DENSE_RANK()`, joins, B-Tree indexes)
9. **Data Structures & Algorithms: Zero to FAANG** (Big-O analysis, Two Pointers, Sliding Window)
10. **Operating Systems Architecture & Concurrency** (Virtual memory, paging, TLB, deadlocks)
11. **Full-Stack Web Development: React & Node** (React 18 concurrent hooks, state batching)
12. **AI, LLMs, Transformers & RAG Agents** (Scaled dot-product attention, query-key-value, vector search)
13. **Cloud, Docker, Kubernetes & CI/CD** (Multi-stage builds, Alpine containers)
14. **Campus Placement & Aptitude Accelerator** (Relative speed formulas, quantitative shortcuts)

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run Vite React development server
npm run dev

# 3. In another terminal, run Express API backend
npm run server
```

Open [http://localhost:5173](http://localhost:5173) in your browser.


---

## What changed in this update

- **Coding Arena:** 137 real problems per language (Python, Java, C++, JavaScript, C, Go) from LeetCode, HackerRank and CodeChef, plus 7 Code Mantra-style practice problems, and 30 SQL problems. Test cases come from reference solutions (`tools/gen.mjs`, `tools/sqlgen.mjs`).
- **Code execution:** JavaScript and SQL run for real in the browser. Python runs through `/api/run` (start `npm run server`, needs `python3`). Java, C++, C and Go need a compiler-backed runner, which is not built yet.
- **Learning Hub:** full module lists for Python, Java, C, C++, JavaScript/TypeScript, Go and SQL, each lesson with explanation, code and a quiz. The copy-pasted C++ modules were removed from the other courses.
- **Certifications:** Associate and Professional tracks per language, requiring lessons completed, problems solved in that language, and a passing final exam.


---

## What changed in the latest update

- **Login first:** a full-page login/registration screen gates the whole app. Pick your portal (Student, Recruiter, Admin, Instructor, Mentor), then sign in. A correct password on the wrong portal is rejected. Sessions persist until you sign out. Self-registration covers student, recruiter, instructor and mentor; admin accounts cannot be self-created. Duplicate emails are rejected.
- **Role access:** each role lands on its own home (admin -> Admin Master Panel, recruiter -> Recruiter Portal, others -> Dashboard) and the sidebar only shows what that role may open. A role guard in `src/App.tsx` (rules in `src/services/access.ts`) also redirects direct navigation to screens the role cannot use.
- **Hard problems:** 36 new Hard problems per language (44 Hard in total, 173 problems per language) from LeetCode, HackerRank and Code Mantra, such as Regular Expression Matching, Burst Balloons, The Skyline Problem, Cherry Pickup, Minimum Cost to Merge Stones and Count of Range Sum. Plus 8 new hard SQL problems (12 Hard SQL in total). Hard problems pay 150 XP (Medium 75, Easy 40), have a dedicated hint, and the Hard filter shows a count. Expected outputs come from reference solutions in `tools/spec3.mjs`, cross-checked against known LeetCode answers and brute force. Regenerate with `cd tools && node gen.mjs` (JS/other languages) and, from the project root with `npm install` done, `node tools/sqlgen.mjs` (SQL).
- **Game Zone rebuilt:** an animated hub with seven modes: Daily Challenge, Quiz Rush (70 questions, 11 topics, lives, countdown bar, streaks), Bug Hunter (12 snippets), Code Order (7 puzzles), Memory Match (4 flip-card decks), Binary Blitz (60 s conversion sprint) and Code Typer (WPM and accuracy). Every round pays XP into the profile, saves best scores per user, and feeds a leaderboard (rival players are sample data). Content lives in `src/components/games/gameData.ts`.

> After pulling these changes run `npm install` and `npm run build`. The old `dist/` folder was removed because it contained the previous build without the login screen.
