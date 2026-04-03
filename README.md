 Decision Making & Recursion — Interactive Learning Tool

A beautifully designed, browser-based interactive tool for exploring core programming concepts through hands-on experimentation and visual feedback.

This project demonstrates:

Decision Making (if–else logic)
Recursion (with optimization techniques)

Built with pure HTML, CSS, and Vanilla JavaScript, it combines algorithmic thinking + elegant UI design to make learning intuitive and engaging.

 Live Concept

Learn by doing — enter inputs, trigger logic, and watch how decisions and recursion unfold step by step.

 Features
 Decision Making Modules

Explore real-world conditional logic:

Leap Year Checker
Applies full leap year rules (400 / 100 / 4)
Displays step-by-step decision trace
Movie Ticket Pricing
Categorizes users:
Child
Teenager
Adult
Shows logic path + assigned price
Weather Clothing Adviser
Suggests outfits based on:
Temperature
Rain condition (toggle)
Demonstrates nested conditional logic
 Recursion Modules

Understand recursion visually with execution traces:

Fibonacci Sequence
Uses memoized recursion (O(n))
Displays:
nth value
Full sequence
Palindrome Checker
Recursive string comparison
Includes:
Input sanitization
Recursive trace breakdown
Power Function
Implements fast exponentiation
Optimized to O(log n)
Shows recursive call flow
 Concepts Covered
Conditional Statements:
if, else if, nested logic
Recursion:
Base case vs recursive case
Stack-like behavior
Optimization Techniques:
Memoization
Divide & Conquer
Input validation
DOM manipulation
State handling
 UI / UX Highlights
Editorial-style layout inspired by print design
Custom typography:
DM Serif Display
DM Mono
Structured card-based interface
Subtle animations and transitions
Visual feedback:
Color-coded results (success, error, info)
Execution traces for transparency
How to Run
Clone or download the project:
git clone https://github.com/AleleChi/Decision_recursion-.git
Open the app:
index.html
Start interacting:
Enter values in any module
Click action buttons
View:
Results
Explanations
Execution traces

 Tip: Press Enter inside any input field to trigger execution.

 Project Structure
project/
│
├── index.html   # Complete application (HTML + CSS + JS)
└── README.md    # Documentation
 Implementation Highlights
 Leap Year Logic
if (year % 400 === 0) return true;
else if (year % 100 === 0) return false;
else return year % 4 === 0;
 Fibonacci (Memoized Recursion)
const fibMemo = {};

function fib(n) {
  if (n <= 1) return n;
  if (fibMemo[n]) return fibMemo[n];
  return fibMemo[n] = fib(n - 1) + fib(n - 2);
}
 Fast Exponentiation
xⁿ = (x²)ⁿ/²   (for even n)

Reduces complexity from:

O(n) → O(log n)
 Complexity Overview
Feature	Approach	Time Complexity
Fibonacci	Memoized recursion	O(n)
Palindrome Check	Recursive	O(n)
Power Function	Fast exponentiation	O(log n)
Decision Tasks	Conditional logic	O(1)
 Ideal For
Beginners learning JavaScript
Understanding algorithm design
Visualizing recursion
Interview preparation
Teaching programming concepts interactively
 Future Improvements
 Recursion tree visualization
 Iterative vs recursive comparisons
 Improved mobile responsiveness
 Export results / logs
  Additional algorithm modules
 License

This project is open-source and free to use for educational purposes.

 Author

Designed as a low-level design + algorithm visualization project to bridge the gap between theory and real-world understanding.