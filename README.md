# Beecrowd Algorithmic Solutions in TypeScript

A structured collection of algorithmic, mathematical, and data structure problem solutions from **[Beecrowd](https://judge.beecrowd.com/)**, implemented in **TypeScript** with strict type-checking (`noUncheckedIndexedAccess`) and clean functional patterns.

## Tech Stack

* **Language:** TypeScript (Strict Mode)
* **Runtime & Runner:** Node.js & [`tsx`](https://github.com/privatenumber/tsx)
* **Input Handling:** Standard input (`fs.readFileSync(0, 'utf-8')`) for cross-platform compatibility across Linux, macOS, Windows, and Beecrowd's online judge.

## Project Structure

```text
beecrowd-typescript/
├── samples/            # Official input test cases grouped by category
│   ├── 01-beginner/
│   ├── 03-strings/
│   └── 04-data-structures-and-libraries/
├── src/                # TypeScript solutions grouped by Beecrowd category
│   ├── 01-beginner/
│   ├── 03-strings/
│   └── 04-data-structures-and-libraries/
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/JulioReyes/beecrowd-typescript.git
   cd beecrowd-typescript
   npm install
   ```

2. **Run a solution using an official sample input:**

   * **Linux / macOS / Git Bash:**
     ```bash
     npx tsx src/01-beginner/1009-salary-with-bonus.ts < samples/01-beginner/1009-salary-with-bonus.txt
     ```

   * **Windows PowerShell:**
     ```powershell
     Get-Content samples/01-beginner/1009-salary-with-bonus.txt | npx tsx src/01-beginner/1009-salary-with-bonus.ts
     ```

3. **Run strict TypeScript type-checking:**
   ```bash
   npm run typecheck
   ```

## Solved Problems (22)

### 01 - Beginner

| # | Problem | Time Complexity | Space Complexity | Solution | Sample Input |
| :-: | :--- | :-: | :-: | :-: | :-: |
| 1009 | [Salary with Bonus](https://judge.beecrowd.com/en/problems/view/1009) | $O(1)$ | $O(1)$ | [Code](./src/01-beginner/1009-salary-with-bonus.ts) | [Input](./samples/01-beginner/1009-salary-with-bonus.txt) |
| 1015 | [Distance Between Two Points](https://judge.beecrowd.com/en/problems/view/1015) | $O(1)$ | $O(1)$ | [Code](./src/01-beginner/1015-distance-between-two-points.ts) | [Input](./samples/01-beginner/1015-distance-between-two-points.txt) |
| 1018 | [Banknotes](https://judge.beecrowd.com/en/problems/view/1018) | $O(1)$ | $O(1)$ | [Code](./src/01-beginner/1018-banknotes.ts) | [Input](./samples/01-beginner/1018-banknotes.txt) |
| 1021 | [Banknotes and Coins](https://judge.beecrowd.com/en/problems/view/1021) | $O(1)$ | $O(1)$ | [Code](./src/01-beginner/1021-banknotes-and-coins.ts) | [Input](./samples/01-beginner/1021-banknotes-and-coins.txt) |
| 1036 | [Bhaskara's Formula](https://judge.beecrowd.com/en/problems/view/1036) | $O(1)$ | $O(1)$ | [Code](./src/01-beginner/1036-bhaskaras-formula.ts) | [Input](./samples/01-beginner/1036-bhaskaras-formula.txt) |
| 1042 | [Simple Sort](https://judge.beecrowd.com/en/problems/view/1042) | $O(n \log n)$ | $O(n)$ | [Code](./src/01-beginner/1042-simple-sort.ts) | [Input](./samples/01-beginner/1042-simple-sort.txt) |
| 1045 | [Triangle Types](https://judge.beecrowd.com/en/problems/view/1045) | $O(1)$ | $O(1)$ | [Code](./src/01-beginner/1045-triangle-types.ts) | [Input](./samples/01-beginner/1045-triangle-types.txt) |
| 1071 | [Sum of Consecutive Odd Numbers I](https://judge.beecrowd.com/en/problems/view/1071) | $O(\|X - Y\|)$ | $O(1)$ | [Code](./src/01-beginner/1071-sum-of-consecutive-odd-numbers-i.ts) | [Input](./samples/01-beginner/1071-sum-of-consecutive-odd-numbers-i.txt) |
| 1080 | [Highest and Position](https://judge.beecrowd.com/en/problems/view/1080) | $O(N)$ | $O(N)$ | [Code](./src/01-beginner/1080-highest-and-position.ts) | [Input](./samples/01-beginner/1080-highest-and-position.txt) |
| 1114 | [Fixed Password](https://judge.beecrowd.com/en/problems/view/1114) | $O(N)$ | $O(N)$ | [Code](./src/01-beginner/1114-fixed-password.ts) | [Input](./samples/01-beginner/1114-fixed-password.txt) |
| 1151 | [Easy Fibonacci](https://judge.beecrowd.com/en/problems/view/1151) | $O(N)$ | $O(N)$ | [Code](./src/01-beginner/1151-easy-fibonacci.ts) | [Input](./samples/01-beginner/1151-easy-fibonacci.txt) |
| 1179 | [Array Fill IV](https://judge.beecrowd.com/en/problems/view/1179) | $O(n)$ | $O(1)$ | [Code](./src/01-beginner/1179-array-fill-iv.ts) | [Input](./samples/01-beginner/1179-array-fill-iv.txt) |
| 1180 | [Lowest Number and Position](https://judge.beecrowd.com/en/problems/view/1180) | $O(n)$ | $O(n)$ | [Code](./src/01-beginner/1180-lowest-number-and-position.ts) | [Input](./samples/01-beginner/1180-lowest-number-and-position.txt) |
| 1478 | [Square Matrix II](https://judge.beecrowd.com/en/problems/view/1478) | $O(n^2)$ | $O(n)$ | [Code](./src/01-beginner/1478-square-matrix-ii.ts) | [Input](./samples/01-beginner/1478-square-matrix-ii.txt) |
| 2006 | [Identifying Tea](https://judge.beecrowd.com/en/problems/view/2006) | $O(n)$ | $O(n)$ | [Code](./src/01-beginner/2006-identifying-tea.ts) | [Input](./samples/01-beginner/2006-identifying-tea.txt) |
| 2552 | [PãodeQuejoSweeper](https://judge.beecrowd.com/en/problems/view/2552) | $O(N \cdot M)$ | $O(N \cdot M)$ | [Code](./src/01-beginner/2552-cheesebreadsweeper.ts) | [Input](./samples/01-beginner/2552-cheesebreadsweeper.txt) |
| 3162 | [Space Communication](https://judge.beecrowd.com/en/problems/view/3162) | $O(N^2)$ | $O(N)$ | [Code](./src/01-beginner/3162-space-communication.ts) | [Input](./samples/01-beginner/3162-space-communication.txt) |

### 03 - Strings

| # | Problem | Time Complexity | Space Complexity | Solution | Sample Input |
| :-: | :--- | :-: | :-: | :-: | :-: |
| 1168 | [LED](https://judge.beecrowd.com/en/problems/view/1168) | $O(N \cdot L)$ | $O(L)$ | [Code](./src/03-strings/1168-led.ts) | [Input](./samples/03-strings/1168-led.txt) |
| 1253 | [Caesar Cipher](https://judge.beecrowd.com/en/problems/view/1253) | $O(N \cdot L)$ | $O(L)$ | [Code](./src/03-strings/1253-caesar-cipher.ts) | [Input](./samples/03-strings/1253-caesar-cipher.txt) |
| 1255 | [Letter Frequency](https://judge.beecrowd.com/en/problems/view/1255) | $O(N \cdot L)$ | $O(1)$ | [Code](./src/03-strings/1255-letter-frequency.ts) | [Input](./samples/03-strings/1255-letter-frequency.txt) |
| 1120 | [Contract Revision](https://judge.beecrowd.com/en/problems/view/1120) | $O(T \cdot L)$ | $O(L)$ | [Code](./src/03-strings/1120-contract-revision.ts) | [Input](./samples/03-strings/1120-contract-revision.txt) |

### 04 - Data Structures and Libraries

| # | Problem | Time Complexity | Space Complexity | Solution | Sample Input |
| :-: | :--- | :-: | :-: | :-: | :-: |
| 1281 | [Going to the Market](https://judge.beecrowd.com/en/problems/view/1281) | $O(N \cdot (M + P))$ | $O(M)$ | [Code](./src/04-data-structures-and-libraries/1281-going-to-the-market.ts) | [Input](./samples/04-data-structures-and-libraries/1281-going-to-the-market.txt) |

## Roadmap

* [x] **Beginner:** Basic I/O, array manipulation, 2D grids, and Euclidean geometry.
* [ ] **Strings:** Frequency maps, cipher algorithms, and character code manipulation.
* [ ] **Ad-Hoc & Data Structures:** `Map`, `Set`, and hash-based lookups.