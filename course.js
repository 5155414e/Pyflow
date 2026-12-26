const course=[
 {
  "name": "Foundations",
  "icon": "layers",
  "level": "Beginner",
  "items": [
   {
    "title": "Variables & assignment",
    "slug": "variables-assignment",
    "refs": [
     "3",
     "a"
    ],
    "kind": "",
    "desc": "A variable is a name for a value. Use it to store a number and reuse it in a calculation.",
    "why": "In algebra, an equation states a relationship. In Python, `=` gives an instruction. Work out the right side first, then give the result the name on the left. A later assignment can change what the name refers to.",
    "steps": [
     [
      "x = 5",
      "Assign a value",
      "Python reads your instructions from top to bottom. The first line makes the name `x` refer to the number 5."
     ],
     [
      "y = x + 3",
      "Calculate",
      "Python looks up `x`, adds 3 to 5, then names the result `y`. It remembers 8, not a formula to recalculate."
     ],
     [
      "print(y)",
      "Show the result",
      "The built-in function `print` displays the value inside the parentheses. Here you see 8."
     ]
    ],
    "code": "x = 5\ny = x + 3\nprint(y)",
    "stdin": "",
    "mistakes": [
     [
      "Reversing the assignment",
      "Writing `5 = x` gives a syntax error. Put the name on the left, as in `x = 5`."
     ],
     [
      "Confusing = with ==",
      "Use `x = 5` to assign. Use `x == 5` to ask whether x equals 5."
     ],
     [
      "Changing the spelling",
      "Python treats `X` and `x` as different names. Define the exact name before you use it."
     ]
    ],
    "quiz": [
     "If you add x = 10 just before print(y), what appears?",
     "8",
     "13",
     "10",
     "The second line already calculated 8. To get 13, run the calculation again after changing x."
    ],
    "task": "Make y equal twice x plus 3. Keep x at 5 and print y.",
    "hint": "Python needs a multiplication sign. Write `2 * x` for 2x.",
    "solution": "x = 5\ny = 2 * x + 3\nprint(y)",
    "output": "8",
    "goal": "13"
   },
   {
    "title": "Numbers & arithmetic",
    "slug": "numbers-arithmetic",
    "refs": [
     "3",
     "a"
    ],
    "kind": "",
    "desc": "Turn a formula into Python using numbers, brackets and arithmetic signs.",
    "why": "Use a maths expression to calculate the area of a square. Python uses `*` for multiplication, `/` for division and `**` for powers. Brackets let you decide what happens first.",
    "steps": [
     [
      "a = 4",
      "Set the length",
      "An integer is a whole number. A line beginning with `#` is a note for humans, called a comment."
     ],
     [
      "a ** 2",
      "Square it",
      "Raising 4 to the power 2 multiplies 4 by itself."
     ],
     [
      "print(area)",
      "Display area",
      "You can give a result a descriptive name and then print it."
     ]
    ],
    "code": "# Area of a square\na = 4\narea = a ** 2\nprint(area)",
    "stdin": "",
    "mistakes": [
     [
      "Using ^ for powers",
      "In Python `^` compares bits. Write `3 ** 2` for 9."
     ],
     [
      "Omitting a sign",
      "Write `2 * a`. Python cannot read `2a` as multiplication."
     ],
     [
      "Squaring a negative",
      "The expression `-3 ** 2` gives −9. Use `(-3) ** 2` for 9."
     ]
    ],
    "quiz": [
     "What is 2 + 3 * 4?",
     "14",
     "20",
     "24",
     "Multiplication comes first. To get 20 use (2 + 3) * 4."
    ],
    "task": "Calculate the area when the side is 4 + 2. Use the variable a in the formula.",
    "hint": "Put the whole new length in parentheses before squaring.",
    "solution": "# Area of a square\na = 4\narea = (a + 2) ** 2\nprint(area)",
    "output": "16",
    "goal": "36"
   },
   {
    "title": "Data types",
    "slug": "data-types",
    "refs": [
     "3",
     "a"
    ],
    "kind": "",
    "desc": "A type tells Python what a value represents and which operations it supports.",
    "why": "A score of 7 and the text “7” look similar on screen. Python treats them differently. Use `type` to investigate a value before doing arithmetic.",
    "steps": [
     [
      "\"7\"",
      "Start with text",
      "Quotes make a string, called `str`. A string holds characters."
     ],
     [
      "int(\"7\")",
      "Convert to integer",
      "The `int` function reads the text as a whole number. A number with a decimal point such as 7.5 is usually a `float`."
     ],
     [
      "7 + 2",
      "Add numbers",
      "Both operands are integers, so the result is 9. Try `print(type(score))` to inspect the result of the conversion."
     ]
    ],
    "code": "text = \"7\"\nscore = int(text)\nprint(score + 2)",
    "stdin": "",
    "mistakes": [
     [
      "Joining by accident",
      "Adding `\"7\" + \"2\"` gives the text `\"72\"`. Convert both before adding."
     ],
     [
      "Mixing numbers and text",
      "Python raises TypeError for `\"7\" + 2`. Choose numeric addition or text joining."
     ],
     [
      "Losing decimals",
      "Using `int(7.9)` drops the fraction. Use `float(\"7.9\")` to keep it."
     ]
    ],
    "quiz": [
     "Which expression produces the number 12?",
     "int(\"10\") + 2",
     "\"10\" + \"2\"",
     "\"10\" + 2",
     "int converts the text before addition. Quoted digits are still text."
    ],
    "task": "Read the text as a decimal number so the output includes a decimal point.",
    "hint": "Use the number type that can represent 7.5.",
    "solution": "text = \"7\"\nscore = float(text)\nprint(score + 2)",
    "output": "9",
    "goal": "9.0"
   },
   {
    "title": "Division & remainders",
    "slug": "division-remainders",
    "refs": [
     "3",
     "a"
    ],
    "kind": "",
    "desc": "Split a quantity into equal groups and find out how much is left over.",
    "why": "If 17 students form teams of 5, you need both the number of complete teams and the number still waiting. Python has a separate sign for each answer.",
    "steps": [
     [
      "n = 17",
      "Count students",
      "Start with the total number of students. Use `n / 5` for ordinary division, giving 3.4."
     ],
     [
      "n // 5",
      "Count teams",
      "Floor division rounds the quotient down to the nearest integer. Here that gives 3."
     ],
     [
      "n % 5",
      "Find the rest",
      "The remainder is 17 − 3 × 5 = 2. The comma in `print` separates values with a space."
     ]
    ],
    "code": "n = 17\nprint(n // 5, n % 5)",
    "stdin": "",
    "mistakes": [
     [
      "Using / for group counts",
      "Regular division gives 3.4. Use `//` for the number of complete groups."
     ],
     [
      "Rounding towards zero",
      "For negative values the floor matters. `-7 // 3` gives −3."
     ],
     [
      "Dividing by zero",
      "All three division operations fail with a zero divisor. Check the group size first."
     ]
    ],
    "quiz": [
     "What does 20 % 6 give?",
     "2",
     "3",
     "0.2",
     "Three full groups use 18 items and leave 2."
    ],
    "task": "Split 17 into teams of 4. Print complete teams followed by the remainder.",
    "hint": "Both calculations need the same new group size.",
    "solution": "n = 17\nprint(n // 4, n % 4)",
    "output": "3 2",
    "goal": "4 1"
   },
   {
    "title": "Strings & formatting",
    "slug": "strings-formatting",
    "refs": [
     "7",
     "a"
    ],
    "kind": "",
    "desc": "A string stores text. Format it to put a calculated value into a readable sentence.",
    "why": "When reporting a measurement, show its name, sensible precision and units. An f-string lets Python insert a value directly into your label.",
    "steps": [
     [
      "d = 7 / 3",
      "Calculate",
      "Ordinary division produces a decimal approximation of seven thirds."
     ],
     [
      "{d:.2f}",
      "Format",
      "The colon begins the format instructions. The `.2f` means two digits after the decimal point."
     ],
     [
      "2.33 cm",
      "Add units",
      "The `f` before the opening quote tells Python to fill the braces. Only the displayed text has been rounded."
     ]
    ],
    "code": "d = 7 / 3\nprint(f\"{d:.2f} cm\")",
    "stdin": "",
    "mistakes": [
     [
      "Forgetting the prefix",
      "Without `f`, the braces and their contents appear as literal text."
     ],
     [
      "Mixing quotes",
      "End a string with the kind of quote you started with. Use double quotes around a word like `\"it's\"`."
     ],
     [
      "Rounding too soon",
      "Keep the original number for later calculations. Format it when you print."
     ]
    ],
    "quiz": [
     "What does .3f control?",
     "Decimal places",
     "Total significant figures",
     "Size of the original number",
     "Fixed-point formatting counts digits after the decimal point."
    ],
    "task": "Display the same distance with four decimal places.",
    "hint": "Change the digit between the dot and f.",
    "solution": "d = 7 / 3\nprint(f\"{d:.4f} cm\")",
    "output": "2.33 cm",
    "goal": "2.3333 cm"
   },
   {
    "title": "Input & output",
    "slug": "input-output",
    "refs": [
     "2",
     "7",
     "a"
    ],
    "kind": "",
    "desc": "Use input to collect a value from a person and print to show your answer.",
    "why": "Write one area calculator for many side lengths. In the browser lab, put one answer per line in the input box before you run your program.",
    "steps": [
     [
      "input()",
      "Read one line",
      "The lab supplies the text 6. On a computer, an interpreter runs your code and can wait for you to type a line."
     ],
     [
      "float(raw)",
      "Convert",
      "Use `float` to allow fractional side lengths such as 2.5."
     ],
     [
      "side ** 2",
      "Calculate area",
      "The square of 6.0 is 36.0. Change the input and run again to try a new side length."
     ]
    ],
    "code": "raw = input()\nside = float(raw)\nprint(side ** 2)",
    "stdin": "6",
    "mistakes": [
     [
      "Expecting a number",
      "Even if you type 6, `input()` returns the text `\"6\"`. Convert it to a number."
     ],
     [
      "Entering units",
      "Text like `\"6 cm\"` fails numeric conversion. Supply just the number."
     ],
     [
      "Copying the prompt",
      "A tutorial may show `>>>` to mark an interactive prompt. Leave it out of your script."
     ]
    ],
    "quiz": [
     "What does input() return when you enter 4.5?",
     "A string",
     "A float",
     "An integer",
     "Conversion must happen after reading the line."
    ],
    "task": "Use the supplied side length to print a square’s perimeter instead.",
    "hint": "The boundary contains four equal sides.",
    "solution": "raw = input()\nside = float(raw)\nprint(4 * side)",
    "output": "36.0",
    "goal": "24.0"
   },
   {
    "title": "Comparisons & logic",
    "slug": "comparisons-logic",
    "refs": [
     "4",
     "a"
    ],
    "kind": "",
    "desc": "Compare numbers to get a yes-or-no answer. Python calls these two answers True and False.",
    "why": "Check whether a score lies in a valid interval. These truth values, called Booleans, let the next part of a program decide what to do.",
    "steps": [
     [
      "x = 7",
      "Take a score",
      "This score should be at least 0 and no greater than 10."
     ],
     [
      "0 <= x <= 10",
      "Check the bounds",
      "A chained comparison checks both inequalities. This is the same test as `0 <= x and x <= 10`."
     ],
     [
      "True",
      "Read the answer",
      "Both checks pass. With `or`, one true comparison would be enough. Using `not` reverses a truth value."
     ]
    ],
    "code": "x = 7\nvalid = 0 <= x <= 10\nprint(valid)",
    "stdin": "",
    "mistakes": [
     [
      "Wrong boundary",
      "Use `<=` if an endpoint is allowed. A strict `<` rejects equality."
     ],
     [
      "Using or for an interval",
      "The test `x >= 0 or x <= 10` accepts every real number. Use `and` or chain the bounds."
     ],
     [
      "Lowercase truth values",
      "Use `True` and `False` with capital letters. Quoted versions are text."
     ]
    ],
    "quiz": [
     "Which test includes 0 but excludes 10?",
     "0 <= x < 10",
     "0 < x <= 10",
     "0 < x < 10",
     "Read the comparison signs at each endpoint separately."
    ],
    "task": "Check whether x lies strictly between 7 and 10.",
    "hint": "Do not include either endpoint.",
    "solution": "x = 7\nvalid = 7 < x < 10\nprint(valid)",
    "output": "True",
    "goal": "False"
   },
   {
    "title": "Decimal precision",
    "slug": "decimal-precision",
    "refs": [
     "15",
     "11"
    ],
    "kind": "",
    "desc": "Computers store many decimals as nearby values. Choose how close is close enough.",
    "why": "A finite binary fraction cannot represent 0.1 exactly, just as a finite decimal cannot represent one third. Allow a small difference when comparing approximate results.",
    "steps": [
     [
      "0.1 + 0.2",
      "Add decimals",
      "Try printing the sum on its own. You will see 0.30000000000000004."
     ],
     [
      "abs(a − b)",
      "Compare the gap",
      "The `math` module is a collection of functions. Its `isclose` function compares a gap with a tolerance."
     ],
     [
      "True",
      "Accept a near match",
      "The gap is smaller than the default relative tolerance. Near zero, choose an absolute tolerance in the units of your measurement."
     ]
    ],
    "code": "import math\na = 0.1 + 0.2\nprint(math.isclose(a, 0.3))",
    "stdin": "",
    "mistakes": [
     [
      "Exact float checks",
      "A tiny gap can make `a == 0.3` false even when the maths works out."
     ],
     [
      "Ignoring the scale",
      "Comparing with zero usually needs `abs_tol`. Choose it from the precision you need."
     ],
     [
      "Starting with a float",
      "When exact decimal steps matter, build `Decimal(\"0.1\")` from text to avoid importing a binary approximation."
     ]
    ],
    "quiz": [
     "Which number can be stored exactly as a finite binary fraction?",
     "0.5",
     "0.1",
     "0.3",
     "One half is exactly one power of two in the denominator."
    ],
    "task": "Print the result of an exact comparison with 0.3 instead.",
    "hint": "Use the double equals sign and observe the precision issue.",
    "solution": "import math\na = 0.1 + 0.2\nprint(a == 0.3)",
    "output": "True",
    "goal": "False"
   }
  ]
 },
 {
  "name": "Control flow",
  "icon": "git-branch",
  "level": "Beginner",
  "items": [
   {
    "title": "Decisions with if",
    "slug": "decisions-with-if",
    "refs": [
     "4",
     "a"
    ],
    "kind": "yes",
    "desc": "Use an if statement to run an instruction only when a condition is true.",
    "why": "A square root over real numbers needs a non-negative input. Check the sign before trying the calculation. Indenting a line by four spaces puts it inside a branch.",
    "steps": [
     [
      "x >= 0",
      "Is x non-negative?",
      "Python tests the condition once. A colon opens each block of instructions."
     ],
     [
      "x ** 0.5",
      "Take the root",
      "For 9 this branch prints 3.0, the principal square root."
     ],
     [
      "\"No real root\"",
      "Explain the limit",
      "The `else` block runs only if the condition failed. Try a negative x."
     ]
    ],
    "code": "x = 9\nif x >= 0:\n    print(x ** 0.5)\nelse:\n    print(\"No real root\")",
    "stdin": "",
    "mistakes": [
     [
      "Missing a colon",
      "End both the `if` condition and `else` with a colon."
     ],
     [
      "Uneven indentation",
      "Align `else` with `if` and indent the body of each by four spaces."
     ],
     [
      "Forgetting zero",
      "The square root of zero exists. Include equality in the condition."
     ]
    ],
    "quiz": [
     "Which branch runs for x = 0?",
     "The if branch",
     "The else branch",
     "Both",
     "Zero satisfies the non-negative test."
    ],
    "task": "Test the negative branch with x equal to −4.",
    "hint": "Keep the minus sign in the assignment.",
    "solution": "x = -4\nif x >= 0:\n    print(x ** 0.5)\nelse:\n    print(\"No real root\")",
    "output": "3.0",
    "goal": "No real root"
   },
   {
    "title": "Multiple cases",
    "slug": "multiple-cases",
    "refs": [
     "4",
     "a"
    ],
    "kind": "",
    "desc": "Use elif to test another condition when earlier tests fail.",
    "why": "A quadratic discriminant tells you the number of distinct real roots. Check positive, zero and negative values in order. Assume the leading coefficient is nonzero.",
    "steps": [
     [
      "b² − 4ac",
      "Calculate",
      "For the coefficients 1, −2 and 1, the discriminant is zero."
     ],
     [
      "d > 0",
      "Check for two",
      "A positive discriminant gives two distinct real roots. Python skips later cases if this one matches."
     ],
     [
      "d == 0",
      "Check for one",
      "Zero gives one repeated root. The remaining negative case gives zero real roots."
     ]
    ],
    "code": "a, b, c = 1, -2, 1\nd = b**2 - 4*a*c\nif d > 0:\n    print(2)\nelif d == 0:\n    print(1)\nelse:\n    print(0)",
    "stdin": "",
    "mistakes": [
     [
      "Writing else if",
      "Python uses the single keyword `elif`."
     ],
     [
      "Overlapping cases",
      "Only the first matching branch runs. Test narrow cases before broad ones."
     ],
     [
      "Missing factors",
      "Multiply explicitly in `4*a*c`. The name `ac` would be one variable."
     ]
    ],
    "quiz": [
     "Which value of d gives no real roots?",
     "−1",
     "0",
     "4",
     "The square root of a negative number is outside the reals."
    ],
    "task": "Count the distinct real roots of x² − 2x − 3.",
    "hint": "Change the constant coefficient c.",
    "solution": "a, b, c = 1, -2, -3\nd = b**2 - 4*a*c\nif d > 0:\n    print(2)\nelif d == 0:\n    print(1)\nelse:\n    print(0)",
    "output": "1",
    "goal": "2"
   },
   {
    "title": "For loops & range",
    "slug": "for-loops-range",
    "refs": [
     "4",
     "a"
    ],
    "kind": "loop",
    "desc": "A for loop repeats a block once for each item in a sequence.",
    "why": "To sum the first four positive integers, start with zero and keep a running total. Each trip through the loop is called an iteration.",
    "steps": [
     [
      "range(1, 5)",
      "Generate 1 to 4",
      "The first number is included. The stopping number is excluded."
     ],
     [
      "total += i",
      "Add each term",
      "This is short for `total = total + i`. The successive totals are 1, 3, 6 and 10."
     ],
     [
      "print(total)",
      "Finish",
      "Placing print outside the loop displays only the final sum."
     ]
    ],
    "code": "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
    "stdin": "",
    "mistakes": [
     [
      "Off by one",
      "To include 5 use `range(1, 6)`."
     ],
     [
      "Resetting the sum",
      "Initialise total before the loop. Inside the loop it would reset every time."
     ],
     [
      "Repeating the output",
      "Move print back to the left margin to run it once at the end."
     ]
    ],
    "quiz": [
     "How many items are in range(2, 8, 2)?",
     "3",
     "4",
     "6",
     "A step of 2 produces 2, 4 and 6. The stop value 8 is excluded."
    ],
    "task": "Calculate the sum of the squares from 1² to 4².",
    "hint": "Square each term before adding it.",
    "solution": "total = 0\nfor i in range(1, 5):\n    total += i ** 2\nprint(total)",
    "output": "10",
    "goal": "30"
   },
   {
    "title": "While loops",
    "slug": "while-loops",
    "refs": [
     "4",
     "a"
    ],
    "kind": "loop",
    "desc": "Use a while loop when a condition tells you when to stop.",
    "why": "How many doublings take you past a threshold? A while loop checks the condition before each step, even the first.",
    "steps": [
     [
      "x < 20",
      "Check the limit",
      "Start at 1. Keep going as long as the current number is below 20."
     ],
     [
      "x *= 2",
      "Double x",
      "The values become 2, 4, 8, 16 and 32. Each step moves towards stopping."
     ],
     [
      "print(x)",
      "Exit the loop",
      "At 32 the condition is false, so Python moves past the indented block."
     ]
    ],
    "code": "x = 1\nwhile x < 20:\n    x *= 2\nprint(x)",
    "stdin": "",
    "mistakes": [
     [
      "No update",
      "If x stays 1, the loop never finishes. Change the quantity being tested."
     ],
     [
      "Wrong direction",
      "Dividing by 2 here moves away from 20."
     ],
     [
      "Assuming one pass",
      "If the condition starts false, the body runs zero times."
     ]
    ],
    "quiz": [
     "What is printed if x starts at 20?",
     "20",
     "40",
     "Nothing",
     "The body is skipped but the print after the loop still runs."
    ],
    "task": "Find the first power of two strictly greater than 32.",
    "hint": "Continue while x is less than or equal to the boundary.",
    "solution": "x = 1\nwhile x <= 32:\n    x *= 2\nprint(x)",
    "output": "32",
    "goal": "64"
   },
   {
    "title": "Break & continue",
    "slug": "break-continue",
    "refs": [
     "4",
     "a"
    ],
    "kind": "loop",
    "desc": "Skip one unsuitable value with continue or stop the whole loop with break.",
    "why": "Search for the first even number above 2. Skipping unwanted candidates keeps the rest of the loop simple.",
    "steps": [
     [
      "range(3, 9)",
      "Try candidates",
      "The first candidate is 3. The last possible candidate is 8."
     ],
     [
      "i % 2",
      "Skip odd values",
      "A nonzero remainder counts as true, so `continue` goes straight to the next candidate."
     ],
     [
      "break",
      "Stop on a match",
      "The first even candidate is 4. Print it and leave the loop."
     ]
    ],
    "code": "for i in range(3, 9):\n    if i % 2:\n        continue\n    print(i)\n    break",
    "stdin": "",
    "mistakes": [
     [
      "Swapping keywords",
      "Use `continue` to skip one round and `break` to end the nearest loop."
     ],
     [
      "Unreachable code",
      "A statement after an unconditional break in the same block never runs."
     ],
     [
      "Expecting loop else on break",
      "A loop’s `else` runs on normal completion, including an empty loop. A break skips it."
     ]
    ],
    "quiz": [
     "What appears if break is removed?",
     "4, 6 and 8",
     "4 only",
     "3, 5 and 7",
     "Every even candidate now reaches print."
    ],
    "task": "Find the first multiple of 5 in the same range.",
    "hint": "Skip any candidate with a nonzero remainder after division by 5.",
    "solution": "for i in range(3, 9):\n    if i % 5:\n        continue\n    print(i)\n    break",
    "output": "4",
    "goal": "5"
   },
   {
    "title": "Pattern matching",
    "slug": "pattern-matching",
    "refs": [
     "4",
     "a"
    ],
    "kind": "",
    "desc": "Use match to select a block by the shape or value of some data.",
    "why": "A small calculator can dispatch a command to the matching operation. Python checks cases from top to bottom. This syntax requires Python 3.10 or later.",
    "steps": [
     [
      "op = \"+\"",
      "Read the command",
      "A short string selects an operation."
     ],
     [
      "case \"+\"",
      "Match a value",
      "Python runs the first matching case and then leaves the match statement."
     ],
     [
      "print(2+3)",
      "Run the operation",
      "The result is 5. An underscore is a catch-all for commands you have not listed."
     ]
    ],
    "code": "op = \"+\"\nmatch op:\n    case \"+\":\n        print(2 + 3)\n    case \"*\":\n        print(2 * 3)\n    case _:\n        print(\"Unknown\")",
    "stdin": "",
    "mistakes": [
     [
      "Bare names",
      "A bare name can capture a value. Use quotes for a literal command."
     ],
     [
      "Catch-all first",
      "Put an unconditional `case _:` last so later cases remain reachable."
     ],
     [
      "Extra breaks",
      "Cases finish automatically. A break is for a surrounding loop."
     ]
    ],
    "quiz": [
     "What happens for the command / here?",
     "It prints Unknown",
     "It divides",
     "A syntax error",
     "The catch-all handles any unmatched string."
    ],
    "task": "Choose multiplication instead of addition.",
    "hint": "Change only the command on line one.",
    "solution": "op = \"*\"\nmatch op:\n    case \"+\":\n        print(2 + 3)\n    case \"*\":\n        print(2 * 3)\n    case _:\n        print(\"Unknown\")",
    "output": "5",
    "goal": "6"
   }
  ]
 },
 {
  "name": "Data structures",
  "icon": "boxes",
  "level": "Beginner",
  "items": [
   {
    "title": "Lists & indexing",
    "slug": "lists-indexing",
    "refs": [
     "5",
     "b"
    ],
    "kind": "",
    "desc": "A list keeps values in order. Use an index to read or change a particular position.",
    "why": "A row of measurements can be one list. Its first position is numbered zero. For three items the valid non-negative indices are 0, 1 and 2.",
    "steps": [
     [
      "[3, 5, 8]",
      "Build a list",
      "Square brackets enclose items separated by commas."
     ],
     [
      "v[1] = 7",
      "Update the middle",
      "Lists are mutable. You can replace a single item without rebuilding the list."
     ],
     [
      "v[-1]",
      "Read the last",
      "The index −1 counts one place from the end. Here it still gives 8."
     ]
    ],
    "code": "v = [3, 5, 8]\nv[1] = 7\nprint(v[-1])",
    "stdin": "",
    "mistakes": [
     [
      "Starting at one",
      "Use `v[0]` to read the first value."
     ],
     [
      "Past the end",
      "The last positive index is one less than `len(v)` for a nonempty list."
     ],
     [
      "Assigning append",
      "Use `v.append(9)` on its own. Assigning its return value would replace v with None."
     ]
    ],
    "quiz": [
     "After the update, what is v[1]?",
     "7",
     "5",
     "3",
     "The assignment replaced the second item."
    ],
    "task": "Print the sum of the first and last items.",
    "hint": "Use one index from each end.",
    "solution": "v = [3, 5, 8]\nv[1] = 7\nprint(v[0] + v[-1])",
    "output": "8",
    "goal": "11"
   },
   {
    "title": "Slices & copies",
    "slug": "slices-copies",
    "refs": [
     "5",
     "b"
    ],
    "kind": "",
    "desc": "A slice extracts part of a sequence. Slice a list to make a separate outer list.",
    "why": "A slice works like a half-open interval in maths. The start belongs to the interval and the end stays outside it.",
    "steps": [
     [
      "a = [1,2,3,4]",
      "Start with data",
      "The four positions run from 0 through 3."
     ],
     [
      "a[1:3]",
      "Copy two items",
      "Indices 1 and 2 produce a new list containing 2 and 3."
     ],
     [
      "b[0] = 9",
      "Edit the copy",
      "The original list keeps its values. The new one becomes [9, 3]."
     ]
    ],
    "code": "a = [1, 2, 3, 4]\nb = a[1:3]\nb[0] = 9\nprint(a, b)",
    "stdin": "",
    "mistakes": [
     [
      "Two names, one list",
      "With `b = a` both names refer to the same list. Use `a[:]` for a shallow copy."
     ],
     [
      "Assuming deep copies",
      "Inner lists still have shared identities. Copy each row separately when needed."
     ],
     [
      "Zero step",
      "Use a nonzero step, for example `a[::-1]` to reverse the order."
     ]
    ],
    "quiz": [
     "How many items does a[:2] copy here?",
     "2",
     "3",
     "1",
     "Indices 0 and 1 come before 2."
    ],
    "task": "Copy the last three items before editing the copy.",
    "hint": "Start three items from the end and omit the stop.",
    "solution": "a = [1, 2, 3, 4]\nb = a[-3:]\nb[0] = 9\nprint(a, b)",
    "output": "[1, 2, 3, 4] [9, 3]",
    "goal": "[1, 2, 3, 4] [9, 3, 4]"
   },
   {
    "title": "Tuples & unpacking",
    "slug": "tuples-unpacking",
    "refs": [
     "5",
     "b"
    ],
    "kind": "",
    "desc": "A tuple groups a fixed sequence of values. Unpacking gives each position a name.",
    "why": "Treat an ordered pair as a point in a plane. A tuple keeps the coordinate slots fixed while you compute a distance.",
    "steps": [
     [
      "(3, 4)",
      "Group coordinates",
      "The comma creates the tuple. Parentheses make its boundaries clear."
     ],
     [
      "x, y = point",
      "Unpack",
      "The first item goes to x and the second goes to y."
     ],
     [
      "x² + y²",
      "Square the length",
      "The sum of squares gives the squared distance from the origin."
     ]
    ],
    "code": "point = (3, 4)\nx, y = point\nprint(x**2 + y**2)",
    "stdin": "",
    "mistakes": [
     [
      "Single-item tuple",
      "Write `(3,)`. Plain `(3)` is just the number 3."
     ],
     [
      "Wrong item count",
      "Two names need exactly two items unless you collect extras with a starred target."
     ],
     [
      "Changing a slot",
      "A tuple does not allow `point[0] = 2`. Build a new tuple."
     ]
    ],
    "quiz": [
     "What does x, y = (8, 6) give y?",
     "6",
     "8",
     "(8, 6)",
     "Unpacking follows position."
    ],
    "task": "Print the actual distance instead of its square.",
    "hint": "Take the square root of the whole sum.",
    "solution": "point = (3, 4)\nx, y = point\nprint((x**2 + y**2) ** 0.5)",
    "output": "25",
    "goal": "5.0"
   },
   {
    "title": "Sets & membership",
    "slug": "sets-membership",
    "refs": [
     "5",
     "b"
    ],
    "kind": "",
    "desc": "A set keeps distinct elements. Use it to remove repeats or compare groups.",
    "why": "Find scores that occur in both classes. Intersection is the same operation as the ∩ symbol in set theory.",
    "steps": [
     [
      "{1, 2, 2, 4}",
      "Remove repeats",
      "Repeated entries count once, leaving three distinct numbers."
     ],
     [
      "a & b",
      "Intersect",
      "Keep values present on both sides. Here only 2 appears in both."
     ],
     [
      "len(shared)",
      "Count",
      "The number of elements in a set is its cardinality."
     ]
    ],
    "code": "a = {1, 2, 2, 4}\nb = {2, 3}\nshared = a & b\nprint(len(shared))",
    "stdin": "",
    "mistakes": [
     [
      "Empty braces",
      "Use `set()` for an empty set. Empty braces make a dictionary."
     ],
     [
      "Depending on order",
      "Sets offer no positional indexing. Use `sorted(a)` for a predictable numeric order."
     ],
     [
      "Losing frequencies",
      "A set forgets duplicates. Keep a list if repeated measurements matter."
     ]
    ],
    "quiz": [
     "Which test checks if 4 belongs to a?",
     "4 in a",
     "a[4]",
     "a == 4",
     "Membership asks whether a value is present."
    ],
    "task": "Count all distinct values that appear in either group.",
    "hint": "Use the union method to combine groups without duplicates.",
    "solution": "a = {1, 2, 2, 4}\nb = {2, 3}\nshared = a.union(b)\nprint(len(shared))",
    "output": "1",
    "goal": "4"
   },
   {
    "title": "Dictionaries",
    "slug": "dictionaries",
    "refs": [
     "5",
     "b"
    ],
    "kind": "",
    "desc": "A dictionary connects each unique key with a value, like a lookup table.",
    "why": "Store coefficients under their names. You can look up the slope by its label without remembering a position.",
    "steps": [
     [
      "m = 2, b = 1",
      "Build a mapping",
      "Each pair uses a colon between its key and value. Keys here are strings."
     ],
     [
      "line[\"m\"]",
      "Look up slope",
      "Square brackets select the value associated with a key."
     ],
     [
      "2 × 3 + 1",
      "Evaluate the line",
      "Use the stored slope and intercept in y = mx + b at x = 3."
     ]
    ],
    "code": "line = {\"m\": 2, \"b\": 1}\nx = 3\nprint(line[\"m\"] * x + line[\"b\"])",
    "stdin": "",
    "mistakes": [
     [
      "Missing keys",
      "An unknown key raises KeyError. Use `line.get(\"b\", 0)` if zero is a sensible default."
     ],
     [
      "Duplicate keys",
      "A later value for the same key replaces the earlier one."
     ],
     [
      "Looping over keys",
      "Use `line.items()` if your loop needs both names and values."
     ]
    ],
    "quiz": [
     "What does len(line) count?",
     "Key–value pairs",
     "The sum of the values",
     "Characters in the keys",
     "Each distinct key contributes one entry."
    ],
    "task": "Evaluate the line at x = −2.",
    "hint": "Change the input and keep both coefficients.",
    "solution": "line = {\"m\": 2, \"b\": 1}\nx = -2\nprint(line[\"m\"] * x + line[\"b\"])",
    "output": "7",
    "goal": "-3"
   },
   {
    "title": "Comprehensions",
    "slug": "comprehensions",
    "refs": [
     "5",
     "b"
    ],
    "kind": "",
    "desc": "A comprehension builds a new collection by applying a rule to selected items.",
    "why": "Translate set-builder notation into a list. Read the expression as “square x for each x from 1 to 5 when x is odd”.",
    "steps": [
     [
      "range(1, 6)",
      "Choose a domain",
      "The available values are 1, 2, 3, 4 and 5."
     ],
     [
      "x % 2 == 1",
      "Filter items",
      "Only 1, 3 and 5 meet the odd-number test."
     ],
     [
      "x ** 2",
      "Collect results",
      "The expression at the start supplies each new value. The result keeps the order."
     ]
    ],
    "code": "squares = [x**2 for x in range(1, 6) if x % 2 == 1]\nprint(squares)",
    "stdin": "",
    "mistakes": [
     [
      "Reading left to right",
      "Read the for part first, then the filter, then the leading expression."
     ],
     [
      "Losing order",
      "Curly braces make a set comprehension. Square brackets make a list."
     ],
     [
      "Overloading one line",
      "Use ordinary loops for several decisions or for printing each step."
     ]
    ],
    "quiz": [
     "Which item is last in squares?",
     "25",
     "36",
     "5",
     "The final retained input is 5. The rule squares it."
    ],
    "task": "Build a list of even squares over the same domain.",
    "hint": "Even inputs leave remainder zero.",
    "solution": "squares = [x**2 for x in range(1, 6) if x % 2 == 0]\nprint(squares)",
    "output": "[1, 9, 25]",
    "goal": "[4, 16]"
   },
   {
    "title": "Zip & enumerate",
    "slug": "zip-enumerate",
    "refs": [
     "5",
     "b"
    ],
    "kind": "repeat",
    "desc": "Pair related lists with zip. Use enumerate when you also need a position number.",
    "why": "Match each coefficient with its corresponding measurement. The running sum of paired products is a dot product.",
    "steps": [
     [
      "zip(a, b)",
      "Pair items",
      "The pairs are (2, 4) and (3, 5)."
     ],
     [
      "enumerate",
      "Number pairs",
      "By default the counter starts at zero. The nested parentheses unpack both members."
     ],
     [
      "total += x*y",
      "Add products",
      "Compute 2 × 4 + 3 × 5. The loop prints each index alongside its running total."
     ]
    ],
    "code": "a, b = [2, 3], [4, 5]\ntotal = 0\nfor i, (x, y) in enumerate(zip(a, b, strict=True)):\n    total += x * y\n    print(i, total)",
    "stdin": "",
    "mistakes": [
     [
      "Unequal lengths",
      "By default zip stops at the shorter input. Use `strict=True` when lengths must agree."
     ],
     [
      "Expecting index one",
      "Use `enumerate(data, start=1)` for human-readable row numbers."
     ],
     [
      "Wrong unpacking",
      "Enumerating zipped pairs gives an index and a pair. Use `i, (x, y)`."
     ]
    ],
    "quiz": [
     "What is the last total?",
     "23",
     "14",
     "45",
     "The products are 8 and 15."
    ],
    "task": "Keep the dot product but number the rows starting at one.",
    "hint": "Pass start to enumerate, outside the zip call.",
    "solution": "a, b = [2, 3], [4, 5]\ntotal = 0\nfor i, (x, y) in enumerate(zip(a, b, strict=True), start=1):\n    total += x * y\n    print(i, total)",
    "output": "0 8\n1 23",
    "goal": "1 8\n2 23"
   },
   {
    "title": "Stacks & queues",
    "slug": "stacks-queues",
    "refs": [
     "5",
     "b"
    ],
    "kind": "",
    "desc": "Choose which item leaves first. A stack takes the newest item and a queue takes the oldest.",
    "why": "Undo history behaves like a stack. A queue models a line of people waiting their turn. Python’s deque supports efficient removal from either end.",
    "steps": [
     [
      "deque([2, 5])",
      "Start a queue",
      "The collections module provides a double-ended queue, pronounced “deck”."
     ],
     [
      "append(8)",
      "Join the back",
      "The items are now 2, 5 and 8 in that order."
     ],
     [
      "popleft()",
      "Serve the front",
      "Remove and return 2. Calling `pop()` instead would take 8 from the back."
     ]
    ],
    "code": "from collections import deque\nq = deque([2, 5])\nq.append(8)\nprint(q.popleft())",
    "stdin": "",
    "mistakes": [
     [
      "Removing from empty",
      "Check `if q:` before popping when the queue could be empty."
     ],
     [
      "Wrong end",
      "Use `popleft()` to serve in arrival order."
     ],
     [
      "Slow front removal",
      "Repeated `list.pop(0)` shifts the remaining entries. Use a deque for a long queue."
     ]
    ],
    "quiz": [
     "Which structure suits undoing the last edit?",
     "Stack",
     "Queue",
     "Set",
     "Undo needs the most recent change first."
    ],
    "task": "Remove the most recently added item instead.",
    "hint": "Treat the right end as the top of a stack.",
    "solution": "from collections import deque\nq = deque([2, 5])\nq.append(8)\nprint(q.pop())",
    "output": "2",
    "goal": "8"
   }
  ]
 },
 {
  "name": "Functions & modules",
  "icon": "braces",
  "level": "Beginner",
  "items": [
   {
    "title": "Defining functions",
    "slug": "defining-functions",
    "refs": [
     "4",
     "b"
    ],
    "kind": "",
    "desc": "A function gives a calculation a name so you can run it with different inputs.",
    "why": "Turn f(x) = x² + 1 into a reusable rule. A definition stores the instructions. A call runs them with a particular input.",
    "steps": [
     [
      "def f(x)",
      "Name the input",
      "The word `def` starts a definition. The parameter x stands for a value the caller will supply."
     ],
     [
      "f(3)",
      "Call the rule",
      "The argument 3 becomes the local value of x for this call."
     ],
     [
      "return 10",
      "Send a result",
      "The return statement ends the call. The outer print displays the returned value."
     ]
    ],
    "code": "def f(x):\n    return x**2 + 1\n\nprint(f(3))",
    "stdin": "",
    "mistakes": [
     [
      "Printing instead of returning",
      "A function that only prints returns None. Return the number so later calculations can use it."
     ],
     [
      "Missing parentheses",
      "The name `f` refers to the function itself. Use `f(3)` to run it."
     ],
     [
      "Indenting the call",
      "Keep the final print outside the definition so it runs when the script starts."
     ]
    ],
    "quiz": [
     "What is f(2) + f(1)?",
     "7",
     "6",
     "10",
     "The two calls return 5 and 2."
    ],
    "task": "Evaluate the function twice in succession, starting at 2.",
    "hint": "Use the first result as the next argument.",
    "solution": "def f(x):\n    return x**2 + 1\n\nprint(f(f(2)))",
    "output": "10",
    "goal": "26"
   },
   {
    "title": "Arguments & defaults",
    "slug": "arguments-defaults",
    "refs": [
     "4",
     "b"
    ],
    "kind": "",
    "desc": "Set default values for optional inputs. Name an argument at the call site to show its role.",
    "why": "For a linear function use a default slope of 1 and intercept of 0. This keeps the common case short and lets you override one coefficient.",
    "steps": [
     [
      "line(4, b=3)",
      "Read arguments",
      "The first positional argument fills x. The keyword argument explicitly fills b."
     ],
     [
      "m = 1",
      "Use a default",
      "No value was passed for m, so the definition supplies 1."
     ],
     [
      "1 × 4 + 3",
      "Calculate",
      "The result is 7. Try changing m while leaving b unchanged."
     ]
    ],
    "code": "def line(x, m=1, b=0):\n    return m*x + b\n\nprint(line(4, b=3))",
    "stdin": "",
    "mistakes": [
     [
      "Mixing positions",
      "Write ordinary positional arguments before keyword arguments."
     ],
     [
      "Supplying a value twice",
      "The call `line(4, 2, m=3)` assigns m twice and fails."
     ],
     [
      "Sharing a default list",
      "Defaults are evaluated once at definition time. Use None and make a fresh list inside the function."
     ]
    ],
    "quiz": [
     "Which call gives 11?",
     "line(4, 2, 3)",
     "line(4, b=2)",
     "line(4, 3)",
     "With slope 2 and intercept 3 the result is 8 + 3."
    ],
    "task": "Use a slope of −2 and keep the intercept 3.",
    "hint": "Give m a keyword argument.",
    "solution": "def line(x, m=1, b=0):\n    return m*x + b\n\nprint(line(4, m=-2, b=3))",
    "output": "7",
    "goal": "-5"
   },
   {
    "title": "Scope & local names",
    "slug": "scope-local-names",
    "refs": [
     "9",
     "b"
    ],
    "kind": "",
    "desc": "Scope determines where a name is visible. Keep temporary calculations inside a function.",
    "why": "You can use x in two separate calculations without mixing their values. A function call gets its own set of local names.",
    "steps": [
     [
      "x = 10",
      "Outside",
      "The module has a name x referring to 10."
     ],
     [
      "shift(3)",
      "Inside",
      "The parameter x is local to this call. Updating it changes the local value to 4."
     ],
     [
      "4, 10",
      "Compare",
      "The function returns 4 and the outer x still refers to 10."
     ]
    ],
    "code": "x = 10\ndef shift(x):\n    x += 1\n    return x\n\nprint(shift(3), x)",
    "stdin": "",
    "mistakes": [
     [
      "Expecting a global update",
      "Assign the returned result to an outer name if you need to keep it."
     ],
     [
      "Reading before assignment",
      "An assignment inside a function usually makes that name local throughout the function."
     ],
     [
      "Confusing name and object",
      "Changing an item in a passed list can affect the caller even if the parameter is local."
     ]
    ],
    "quiz": [
     "What is x after calling shift(20)?",
     "10 outside the function",
     "21 everywhere",
     "20 outside the function",
     "The parameter belongs to the call. The outer name keeps its old value."
    ],
    "task": "Call shift using the outer x as the input and display both values.",
    "hint": "Replace the numeric argument with the name.",
    "solution": "x = 10\ndef shift(x):\n    x += 1\n    return x\n\nprint(shift(x), x)",
    "output": "4 10",
    "goal": "11 10"
   },
   {
    "title": "Functions as inputs",
    "slug": "functions-as-inputs",
    "refs": [
     "4",
     "b"
    ],
    "kind": "",
    "desc": "Pass a function into another function to change the rule it uses.",
    "why": "Sorting points by their distance from zero requires a rule for comparing them. The key argument accepts a function that produces one comparison value per item.",
    "steps": [
     [
      "[3, -1, 2]",
      "Take numbers",
      "In ordinary ascending order −1 would come first and 3 last."
     ],
     [
      "key=abs",
      "Compare magnitudes",
      "Python calls the absolute value function for each number. Its comparison keys are 3, 1 and 2."
     ],
     [
      "[-1, 2, 3]",
      "Keep originals",
      "The sorted list contains the original signed values, placed in order by magnitude."
     ]
    ],
    "code": "values = [3, -1, 2]\nprint(sorted(values, key=abs))",
    "stdin": "",
    "mistakes": [
     [
      "Calling too early",
      "Pass `abs` as the rule. Writing `abs()` calls it without a number."
     ],
     [
      "Losing the result",
      "The function sorted returns a new list. Keep it or print it."
     ],
     [
      "Confusing keys with output",
      "A key only controls order. It does not replace each item."
     ]
    ],
    "quiz": [
     "What would key=lambda x: -x do here?",
     "Sort in descending numeric order",
     "Negate every output",
     "Remove negatives",
     "A lambda is a small unnamed function. Increasing negative keys correspond to decreasing original numbers."
    ],
    "task": "Sort the same values from greatest magnitude to least.",
    "hint": "Reverse the order while keeping the same key.",
    "solution": "values = [3, -1, 2]\nprint(sorted(values, key=abs, reverse=True))",
    "output": "[-1, 2, 3]",
    "goal": "[3, 2, -1]"
   },
   {
    "title": "Modules & imports",
    "slug": "modules-imports",
    "refs": [
     "6",
     "10",
     "a"
    ],
    "kind": "",
    "desc": "A module groups related Python tools. Import one to reuse calculations other people have tested.",
    "why": "Use standard trigonometric functions to calculate the vertical component of a unit vector. The math module uses radians.",
    "steps": [
     [
      "import math",
      "Load tools",
      "Import makes the module available under the name math. A dot selects a tool from it."
     ],
     [
      "radians(30)",
      "Convert units",
      "Thirty degrees equals π divided by six radians."
     ],
     [
      "sin(angle)",
      "Compute",
      "The sine is approximately one half. Round the displayed result to avoid distracting binary rounding noise."
     ]
    ],
    "code": "import math\nangle = math.radians(30)\nprint(round(math.sin(angle), 4))",
    "stdin": "",
    "mistakes": [
     [
      "Degrees as radians",
      "The call `math.sin(30)` treats 30 as radians. Convert degrees first."
     ],
     [
      "Missing the prefix",
      "After `import math` write `math.sin` to access the function."
     ],
     [
      "Shadowing a module",
      "Do not name your own local file math.py. It can hide the standard module."
     ]
    ],
    "quiz": [
     "Which constant supplies π?",
     "math.pi",
     "math.pi()",
     "math.PI",
     "The lowercase attribute is a number, so no call is needed."
    ],
    "task": "Calculate the horizontal component with cosine.",
    "hint": "Use cos on the same converted angle.",
    "solution": "import math\nangle = math.radians(30)\nprint(round(math.cos(angle), 4))",
    "output": "0.5",
    "goal": "0.866"
   },
   {
    "title": "Environments & packages",
    "slug": "environments-packages",
    "refs": [
     "12",
     "a"
    ],
    "kind": "",
    "desc": "A virtual environment keeps one project’s installed packages separate from another project’s packages.",
    "why": "On your own computer, run `python -m venv .venv` in a terminal. On macOS or Linux use `.venv/bin/python -m pip install requests`. On Windows use `.venv\\\\Scripts\\\\python.exe -m pip install requests`. This browser lab already has an interpreter and a selection of built-in tools.",
    "steps": [
     [
      "sys",
      "Identify Python",
      "The sys module describes the interpreter running your code. The lab uses Python 3.12."
     ],
     [
      "version_info",
      "Read version",
      "The major and minor fields identify the language version."
     ],
     [
      "find_spec",
      "Check a module",
      "A module specification tells Python how to load a module. This checks availability without installing anything."
     ]
    ],
    "code": "import sys, importlib.util\nprint(sys.version_info.major)\nprint(importlib.util.find_spec(\"math\") is not None)",
    "stdin": "",
    "mistakes": [
     [
      "Terminal commands in Python",
      "Run venv and pip commands in a system terminal. They are not Python statements."
     ],
     [
      "Wrong interpreter",
      "Run pip through the Python executable that will actually run the project."
     ],
     [
      "Assuming every package works here",
      "The browser runs a WebAssembly build of Python. Use a local environment for packages such as PyTorch."
     ]
    ],
    "quiz": [
     "What does a virtual environment isolate?",
     "A project’s installed packages",
     "All traffic on a network",
     "Names inside a single function",
     "Each environment has its own installed package location."
    ],
    "task": "Check for a made-up module named imaginary_lab_xyz instead of math.",
    "hint": "Change only the text passed to find_spec.",
    "solution": "import sys, importlib.util\nprint(sys.version_info.major)\nprint(importlib.util.find_spec(\"imaginary_lab_xyz\") is not None)",
    "output": "3\nTrue",
    "goal": "3\nFalse"
   }
  ]
 },
 {
  "name": "Files & debugging",
  "icon": "file-code-2",
  "level": "Intermediate",
  "items": [
   {
    "title": "Text files",
    "slug": "text-files",
    "refs": [
     "7",
     "b"
    ],
    "kind": "",
    "desc": "Save a result as text, then open the file again to read it.",
    "why": "A file is useful when the next calculation needs an earlier result. Here files live in the browser’s temporary Python session. Save important work separately.",
    "steps": [
     [
      "open(..., \"w\")",
      "Open for writing",
      "The mode w creates or replaces the file. A with block closes the file when the block finishes."
     ],
     [
      "write(\"42\")",
      "Write text",
      "The file handle f has a write method that takes text in this mode."
     ],
     [
      "read()",
      "Read it back",
      "A new handle starts at the beginning. The text can be converted to a number again."
     ]
    ],
    "code": "with open(\"score.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"42\")\nwith open(\"score.txt\", encoding=\"utf-8\") as f:\n    print(int(f.read()) + 1)",
    "stdin": "",
    "mistakes": [
     [
      "Erasing old data",
      "Mode w replaces old contents. Use a for appending when you want to keep them."
     ],
     [
      "Writing an integer",
      "Text files need a string. Use `str(42)` to convert an integer."
     ],
     [
      "Reading a closed handle",
      "Read within the with block before the file closes."
     ]
    ],
    "quiz": [
     "What is the default mode for open?",
     "Read text",
     "Append text",
     "Overwrite binary",
     "Opening a file without a mode uses r."
    ],
    "task": "Write 99 to the file and keep the final addition.",
    "hint": "The stored value must still be a string.",
    "solution": "with open(\"score.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"99\")\nwith open(\"score.txt\", encoding=\"utf-8\") as f:\n    print(int(f.read()) + 1)",
    "output": "43",
    "goal": "100"
   },
   {
    "title": "CSV data",
    "slug": "csv-data",
    "refs": [
     "7",
     "b"
    ],
    "kind": "",
    "desc": "CSV stores a table in text. Read each row and convert the columns you need for maths.",
    "why": "Calculate the total number of items in a tiny inventory. A dictionary reader uses the column headings as keys for each row.",
    "steps": [
     [
      "name,qty",
      "Read headings",
      "The first row defines two field names. The example supplies separate lines in a list."
     ],
     [
      "int(row[\"qty\"])",
      "Convert cells",
      "CSV fields normally arrive as text. Convert each quantity before addition."
     ],
     [
      "sum",
      "Total the column",
      "The sum function adds the converted values 3 and 5."
     ]
    ],
    "code": "import csv\nlines = [\"name,qty\", \"A,3\", \"B,5\"]\nrows = csv.DictReader(lines)\nprint(sum(int(r[\"qty\"]) for r in rows))",
    "stdin": "",
    "mistakes": [
     [
      "Counting the header",
      "DictReader uses the first row for names. Do not add it again as data."
     ],
     [
      "Splitting on every comma",
      "Quoted fields may contain commas. Let the csv module handle them."
     ],
     [
      "Reading twice",
      "A reader is consumed as you iterate. Build a list first if you need two passes."
     ]
    ],
    "quiz": [
     "What type is the first qty field before conversion?",
     "str",
     "int",
     "float",
     "CSV stores text and does not infer the numeric column type here."
    ],
    "task": "Include another row for C with quantity 7.",
    "hint": "Add the new line as another string in the list.",
    "solution": "import csv\nlines = [\"name,qty\", \"A,3\", \"B,5\", \"C,7\"]\nrows = csv.DictReader(lines)\nprint(sum(int(r[\"qty\"]) for r in rows))",
    "output": "8",
    "goal": "15"
   },
   {
    "title": "JSON & APIs",
    "slug": "json-apis",
    "refs": [
     "7",
     "a"
    ],
    "kind": "",
    "desc": "JSON is text that represents structured data. Use it to exchange values between programs.",
    "why": "An API is a set of ways for one program to communicate with another. Practise with a saved response so the result does not depend on a live service.",
    "steps": [
     [
      "JSON text",
      "Receive",
      "The sample describes a list of sensor readings inside an object."
     ],
     [
      "json.loads",
      "Decode",
      "Convert a string into Python objects. The JSON object becomes a dictionary."
     ],
     [
      "max(values)",
      "Analyse",
      "Look up the list and find the largest reading. To go the other way, use `json.dumps`."
     ]
    ],
    "code": "import json\nraw = '{\"values\": [3, 7, 5]}'\ndata = json.loads(raw)\nprint(max(data[\"values\"]))",
    "stdin": "",
    "mistakes": [
     [
      "Invalid quotes",
      "JSON keys and strings require double quotes inside the JSON text."
     ],
     [
      "File versus string",
      "Use `json.load` for a file handle and `json.loads` for text."
     ],
     [
      "Assuming a fixed response",
      "Check for the expected keys and a nonempty list before taking a maximum in real data."
     ]
    ],
    "quiz": [
     "What does json.dumps return here when given data?",
     "A string",
     "A file handle",
     "An integer",
     "Dumps encodes the object into JSON text."
    ],
    "task": "Find the lowest reading instead of the highest.",
    "hint": "Use Python’s minimum function.",
    "solution": "import json\nraw = '{\"values\": [3, 7, 5]}'\ndata = json.loads(raw)\nprint(min(data[\"values\"]))",
    "output": "7",
    "goal": "3"
   },
   {
    "title": "Reading errors",
    "slug": "reading-errors",
    "refs": [
     "8",
     "a"
    ],
    "kind": "",
    "desc": "Read an error message from the bottom up to find the kind of problem and the line that caused it.",
    "why": "A syntax error means Python could not read the program. A runtime exception means an instruction failed while running. A logic error can quietly give a wrong number.",
    "steps": [
     [
      "\"2\" + 3",
      "Spot the conflict",
      "Try changing the second line to `print(x + 3)` and running the example."
     ],
     [
      "TypeError",
      "Read the last line",
      "The traceback shows the calls that led to the problem. The last line explains the incompatible types."
     ],
     [
      "int(x) + 3",
      "Fix and rerun",
      "The working example converts the string before addition. Compare its result with the maths."
     ]
    ],
    "code": "x = \"2\"\nprint(int(x) + 3)",
    "stdin": "",
    "mistakes": [
     [
      "Editing unrelated lines",
      "Read the exception type and the line number before making a change."
     ],
     [
      "Ignoring earlier punctuation",
      "A missing bracket can make Python complain on a later line. Check above the marker too."
     ],
     [
      "Trusting a clean run",
      "A program can run successfully and still be wrong. Check a known answer."
     ]
    ],
    "quiz": [
     "Which error usually means Python cannot find a variable name?",
     "NameError",
     "TypeError",
     "ZeroDivisionError",
     "Check the spelling, scope and order of assignment."
    ],
    "task": "Make the program join the digits as text to display 23.",
    "hint": "Both values should be strings.",
    "solution": "x = \"2\"\nprint(x + \"3\")",
    "output": "5",
    "goal": "23"
   },
   {
    "title": "Handling exceptions",
    "slug": "handling-exceptions",
    "refs": [
     "8",
     "b"
    ],
    "kind": "no",
    "desc": "Catch a specific exception when an operation can fail in a way you expect.",
    "why": "Input can contain things other than numbers. Give useful feedback for invalid data while letting unrelated programming errors surface.",
    "steps": [
     [
      "int(raw)",
      "Valid integer?",
      "The try block attempts a conversion. Here the input contains the letter O."
     ],
     [
      "print(n)",
      "Use the number",
      "If conversion works, the except block is skipped."
     ],
     [
      "ValueError",
      "Handle bad text",
      "The handler catches this conversion failure and prints a helpful message."
     ]
    ],
    "code": "raw = \"1O\"\ntry:\n    n = int(raw)\n    print(n)\nexcept ValueError:\n    print(\"Use digits\")",
    "stdin": "",
    "mistakes": [
     [
      "Catching everything",
      "A bare except can hide unrelated problems. Name the error you expect."
     ],
     [
      "Using an undefined result",
      "If conversion fails, n may never have been assigned. Use it only after a successful conversion."
     ],
     [
      "Ignoring bad data",
      "An empty handler can silently discard evidence. Explain the problem or raise it again."
     ]
    ],
    "quiz": [
     "Which text will pass this conversion?",
     "\"10\"",
     "\"10.0\"",
     "\"ten\"",
     "The int function accepts an integer string, whereas a decimal point requires a different conversion."
    ],
    "task": "Fix the incorrect character so the program reads ten.",
    "hint": "Use a zero in place of the capital O.",
    "solution": "raw = \"10\"\ntry:\n    n = int(raw)\n    print(n)\nexcept ValueError:\n    print(\"Use digits\")",
    "output": "Use digits",
    "goal": "10"
   },
   {
    "title": "Testing edge cases",
    "slug": "testing-edge-cases",
    "refs": [
     "10",
     "b",
     "d"
    ],
    "kind": "",
    "desc": "A test compares what your code actually did with what you expected it to do.",
    "why": "A passing example alone cannot show that a function works at its boundaries. Choose cases just below, on and just above a threshold.",
    "steps": [
     [
      "x >= 50",
      "Define the rule",
      "A score of exactly 50 should pass."
     ],
     [
      "assert",
      "Check examples",
      "An assertion raises AssertionError when its condition is false. Here the two tests cover 49 and 50."
     ],
     [
      "\"Passed\"",
      "Confirm",
      "This line runs only if all checks above succeed in the usual interpreter mode."
     ]
    ],
    "code": "def passed(x):\n    return x >= 50\nassert not passed(49)\nassert passed(50)\nprint(\"Passed\")",
    "stdin": "",
    "mistakes": [
     [
      "Missing equality",
      "Testing only 90 and 20 cannot distinguish greater-than from greater-than-or-equal."
     ],
     [
      "Repeating the implementation",
      "Calculate expected answers independently so tests can catch formula errors."
     ],
     [
      "Validation via assert",
      "Optimised Python can skip assertions. Use explicit checks and raise an exception for required validation."
     ]
    ],
    "quiz": [
     "Which input catches a change from >= 50 to > 50?",
     "50",
     "49",
     "51",
     "Only equality separates the two conditions."
    ],
    "task": "Replace the confirmation with the Boolean result for 51, leaving both assertions in place.",
    "hint": "Call the function from inside print.",
    "solution": "def passed(x):\n    return x >= 50\nassert not passed(49)\nassert passed(50)\nprint(passed(51))",
    "output": "Passed",
    "goal": "True"
   }
  ]
 },
 {
  "name": "Writing programs",
  "icon": "file-terminal",
  "level": "Intermediate",
  "items": [
   {
    "title": "Scripts & interpreters",
    "slug": "scripts-interpreters",
    "refs": [
     "1",
     "2",
     "6"
    ],
    "kind": "",
    "desc": "The interpreter is the program that runs Python instructions. A script is a file of instructions you can run again.",
    "why": "Click Run code in this lab. On your own computer save a Python file such as `area.py` and run `python area.py` in a terminal with Python installed. Some systems use python3 instead.",
    "steps": [
     [
      "def main",
      "Define a starting point",
      "Python reads the file from top to bottom. A function definition creates the function without running its body."
     ],
     [
      "__name__",
      "Check the context",
      "When this file is run as a script its special name is __main__. When another file imports it, it normally gets its module name."
     ],
     [
      "main()",
      "Call it",
      "The guarded call runs the example when launched directly. This lets another file import the function without triggering that example."
     ]
    ],
    "code": "def main():\n    print(3 * 4)\n\nif __name__ == \"__main__\":\n    main()",
    "stdin": "",
    "mistakes": [
     [
      "Pasting a prompt",
      "Characters such as >>> and $ in tutorials mark prompts. Leave them out."
     ],
     [
      "Only defining main",
      "The function body needs a call before it will run."
     ],
     [
      "Wrong file location",
      "Run the terminal command from the folder containing the file or supply its full path."
     ]
    ],
    "quiz": [
     "What normally happens to the guarded call when this file is imported?",
     "It is skipped",
     "It runs twice",
     "It deletes the function",
     "The imported module’s name usually differs from __main__."
    ],
    "task": "Make main display the area of a square with side 4.",
    "hint": "Keep the guard and change only the expression.",
    "solution": "def main():\n    print(4 ** 2)\n\nif __name__ == \"__main__\":\n    main()",
    "output": "12",
    "goal": "16"
   },
   {
    "title": "Flexible arguments",
    "slug": "flexible-arguments",
    "refs": [
     "4",
     "b"
    ],
    "kind": "",
    "desc": "Collect extra positional arguments into a tuple with *args and extra named arguments into a dictionary with **kwargs.",
    "why": "Build a small reporting function that can accept any number of terms and an optional multiplier. The stars describe how arguments are collected.",
    "steps": [
     [
      "2, 3, 4",
      "Collect values",
      "The starred parameter receives a tuple containing three values."
     ],
     [
      "scale=2",
      "Collect options",
      "The double-starred parameter receives a dictionary with a scale key."
     ],
     [
      "sum × scale",
      "Calculate",
      "Look up the scale with a default of 1. Multiply the sum 9 by 2."
     ]
    ],
    "code": "def report(*values, **options):\n    return sum(values) * options.get(\"scale\", 1)\nprint(report(2, 3, 4, scale=2))",
    "stdin": "",
    "mistakes": [
     [
      "One list instead of values",
      "Use `report(*items)` to unpack a list into separate positional arguments."
     ],
     [
      "Misspelled options",
      "A generic options dictionary can hide a typo. Prefer explicit keyword parameters when the options are known."
     ],
     [
      "Misplaced stars",
      "Collect positional extras with one star and keyword extras with two."
     ]
    ],
    "quiz": [
     "What is report(2, 3) without a scale?",
     "5",
     "10",
     "An error",
     "The get call supplies the default multiplier 1."
    ],
    "task": "Add a fourth term of 5 and keep the scale at 2.",
    "hint": "Place the extra positional value before the keyword argument.",
    "solution": "def report(*values, **options):\n    return sum(values) * options.get(\"scale\", 1)\nprint(report(2, 3, 4, 5, scale=2))",
    "output": "18",
    "goal": "28"
   },
   {
    "title": "Type hints & contracts",
    "slug": "type-hints-contracts",
    "refs": [
     "4",
     "e"
    ],
    "kind": "",
    "desc": "Write a type hint to describe an expected input or output. Add a runtime check when a value must satisfy a rule.",
    "why": "A real square root needs more than a numeric input. Its domain excludes negatives. Type hints describe the kinds of values, while the check enforces the domain.",
    "steps": [
     [
      "x: float",
      "Describe input",
      "The parameter annotation describes a real-number input. The annotation after the function name and parameters describes its return type."
     ],
     [
      "x < 0",
      "Check domain",
      "Raise a ValueError with a clear message for a negative input. This stops normal execution of the function."
     ],
     [
      "x ** 0.5",
      "Compute",
      "For an allowed argument return the non-negative square root."
     ]
    ],
    "code": "def root(x: float) -> float:\n    if x < 0:\n        raise ValueError(\"Expected a non-negative value\")\n    return x ** 0.5\nprint(root(16.0))",
    "stdin": "",
    "mistakes": [
     [
      "Expecting conversion",
      "An annotation alone does not convert string input to float."
     ],
     [
      "Confusing raise and return",
      "Raise signals a failure. Returning an exception object makes it an ordinary result."
     ],
     [
      "Vague error messages",
      "State the condition that the caller needs to satisfy."
     ]
    ],
    "quiz": [
     "What does root(-1.0) do?",
     "It raises ValueError",
     "It returns zero",
     "It returns a string",
     "The domain check runs before the power expression."
    ],
    "task": "Evaluate the boundary at zero.",
    "hint": "The domain includes zero.",
    "solution": "def root(x: float) -> float:\n    if x < 0:\n        raise ValueError(\"Expected a non-negative value\")\n    return x ** 0.5\nprint(root(0.0))",
    "output": "4.0",
    "goal": "0.0"
   },
   {
    "title": "Command-line options",
    "slug": "command-line-options",
    "refs": [
     "10",
     "b"
    ],
    "kind": "",
    "desc": "Command-line arguments let someone change a script’s inputs without editing its source.",
    "why": "Use argparse to recognise an option called --side and convert its value to a number. The lab passes an explicit list to simulate terminal input. A normal terminal script can call parse_args() with no list.",
    "steps": [
     [
      "--side 5",
      "Receive tokens",
      "The simulated command includes the option name followed by the text 5."
     ],
     [
      "type=int",
      "Parse",
      "The parser checks the option and converts the string into an integer."
     ],
     [
      "side ** 2",
      "Use the value",
      "The namespace stores side as an attribute. Square its value for the area."
     ]
    ],
    "code": "import argparse\nparser = argparse.ArgumentParser(prog=\"area\")\nparser.add_argument(\"--side\", type=int, required=True)\nargs = parser.parse_args([\"--side\", \"5\"])\nprint(args.side**2)",
    "stdin": "",
    "mistakes": [
     [
      "Missing the type",
      "Without conversion the option value normally arrives as a string."
     ],
     [
      "Passing one combined token",
      "For a simulated list use separate strings for the option name and its value."
     ],
     [
      "Forgetting validation",
      "An integer can be negative. Check the allowed range for physical lengths."
     ]
    ],
    "quiz": [
     "What type does args.side have in this example?",
     "int",
     "str",
     "list",
     "The parser applies the declared conversion."
    ],
    "task": "Simulate a side length of 12.",
    "hint": "Edit the simulated tokens on the parse_args line.",
    "solution": "import argparse\nparser = argparse.ArgumentParser(prog=\"area\")\nparser.add_argument(\"--side\", type=int, required=True)\nargs = parser.parse_args([\"--side\", \"12\"])\nprint(args.side**2)",
    "output": "25",
    "goal": "144"
   },
   {
    "title": "Logging a calculation",
    "slug": "logging-a-calculation",
    "refs": [
     "11",
     "b"
    ],
    "kind": "",
    "desc": "Logging records what a program did and how important each message is.",
    "why": "When a calculation produces many intermediate values, assign a severity level to each message. The threshold controls what you see without removing any instructions.",
    "steps": [
     [
      "INFO",
      "Set a threshold",
      "This example uses a dedicated logger and a stream handler that writes to the lab output."
     ],
     [
      "debug",
      "Filter",
      "A debug event describes a fine detail. Its level is below the chosen threshold."
     ],
     [
      "warning",
      "Display",
      "The warning about a missing reading has a higher level and passes the filter."
     ]
    ],
    "code": "import logging, sys\nlog = logging.Logger(\"sensor\")\nlog.addHandler(logging.StreamHandler(sys.stdout))\nlog.setLevel(logging.INFO)\nlog.debug(\"Read row 1\")\nlog.warning(\"Missing reading\")",
    "stdin": "",
    "mistakes": [
     [
      "No destination",
      "Add a handler if the logger has no configured destination."
     ],
     [
      "Filtering too much",
      "An INFO threshold hides DEBUG messages. Lower the threshold while diagnosing."
     ],
     [
      "Logging private data",
      "Log only the context you need to diagnose the issue."
     ]
    ],
    "quiz": [
     "Which level here has the lower severity?",
     "DEBUG",
     "WARNING",
     "They are equal",
     "DEBUG describes details and WARNING signals an unexpected condition."
    ],
    "task": "Change the threshold to show both messages.",
    "hint": "Set the lowest level you want to see.",
    "solution": "import logging, sys\nlog = logging.Logger(\"sensor\")\nlog.addHandler(logging.StreamHandler(sys.stdout))\nlog.setLevel(logging.DEBUG)\nlog.debug(\"Read row 1\")\nlog.warning(\"Missing reading\")",
    "output": "Missing reading",
    "goal": "Read row 1\nMissing reading"
   },
   {
    "title": "Automated test suites",
    "slug": "automated-test-suites",
    "refs": [
     "10",
     "b"
    ],
    "kind": "",
    "desc": "Group checks into named tests so you can rerun them whenever a program changes.",
    "why": "Python’s unittest module can discover methods beginning with test and collect the results. A small suite makes the exact failing case easier to locate.",
    "steps": [
     [
      "TestCase",
      "Define checks",
      "Each method runs one check on a familiar function. An equality assertion compares actual and expected values."
     ],
     [
      "loadTests",
      "Collect",
      "The loader constructs a suite from this class. This example avoids command-line discovery in the browser."
     ],
     [
      "run",
      "Execute",
      "The result records how many tests ran and whether all succeeded."
     ]
    ],
    "code": "import unittest\nclass Checks(unittest.TestCase):\n    def test_abs(self):\n        self.assertEqual(abs(-4), 4)\n    def test_zero(self):\n        self.assertEqual(abs(0), 0)\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(Checks)\nr = unittest.TestResult()\nsuite.run(r)\nprint(r.testsRun, r.wasSuccessful())",
    "stdin": "",
    "mistakes": [
     [
      "Names not discovered",
      "Start each method name with test so the default loader can find it."
     ],
     [
      "Dependent tests",
      "Each test should work on its own regardless of the order."
     ],
     [
      "Exact equality for noisy data",
      "Use an approximate assertion with a suitable tolerance for floating-point results."
     ]
    ],
    "quiz": [
     "What does r.testsRun count?",
     "Executed test cases",
     "Successful checks only",
     "Lines of code",
     "The total includes failures."
    ],
    "task": "Deliberately break the first expectation so the suite reports failure.",
    "hint": "Keep the expression and replace the expected value.",
    "solution": "import unittest\nclass Checks(unittest.TestCase):\n    def test_abs(self):\n        self.assertEqual(abs(-4), 5)\n    def test_zero(self):\n        self.assertEqual(abs(0), 0)\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(Checks)\nr = unittest.TestResult()\nsuite.run(r)\nprint(r.testsRun, r.wasSuccessful())",
    "output": "2 True",
    "goal": "2 False"
   }
  ]
 },
 {
  "name": "Object-oriented Python",
  "icon": "box",
  "level": "Intermediate",
  "items": [
   {
    "title": "Classes & objects",
    "slug": "classes-objects",
    "refs": [
     "9",
     "b",
     "e"
    ],
    "kind": "",
    "desc": "A class defines how to make a kind of object. Each object can keep its own values.",
    "why": "Represent several points using the same structure. The class describes which coordinates each point has. Each specific point is an instance of the class.",
    "steps": [
     [
      "class Point",
      "Define the type",
      "Inside the class, `__init__` sets up each new instance. The first parameter self refers to that instance."
     ],
     [
      "Point(3, 4)",
      "Create a point",
      "Python supplies self automatically. The two numbers become the x and y attributes of p."
     ],
     [
      "p.x + p.y",
      "Read attributes",
      "Use a dot to retrieve data belonging to this point."
     ]
    ],
    "code": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\np = Point(3, 4)\nprint(p.x + p.y)",
    "stdin": "",
    "mistakes": [
     [
      "Dropping self",
      "Assigning `x = x` leaves no attribute. Use `self.x = x`."
     ],
     [
      "Misspelling the initialiser",
      "The name `__init__` has two underscores on each side."
     ],
     [
      "Passing self manually",
      "Call Point with the coordinates only. Python supplies the new instance."
     ]
    ],
    "quiz": [
     "Which expression reads the second coordinate?",
     "p.y",
     "Point.y",
     "p[1]",
     "The constructor stored y on p."
    ],
    "task": "Print the product of the two coordinates.",
    "hint": "Access each attribute before multiplying.",
    "solution": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\np = Point(3, 4)\nprint(p.x * p.y)",
    "output": "7",
    "goal": "12"
   },
   {
    "title": "Methods & state",
    "slug": "methods-state",
    "refs": [
     "9",
     "b",
     "e"
    ],
    "kind": "",
    "desc": "A method is a function on an object. Use it to change or read the object’s state.",
    "why": "A counter records how many events have occurred. Each call updates the same instance, just like a recurrence that starts at zero.",
    "steps": [
     [
      "Counter()",
      "Start at zero",
      "Each new counter receives its own n attribute."
     ],
     [
      "tick()",
      "Update state",
      "The method adds one to this counter. Calling it twice records two events."
     ],
     [
      "c.n",
      "Inspect",
      "The state survives between method calls as long as you keep the object."
     ]
    ],
    "code": "class Counter:\n    def __init__(self):\n        self.n = 0\n    def tick(self):\n        self.n += 1\nc = Counter()\nc.tick()\nc.tick()\nprint(c.n)",
    "stdin": "",
    "mistakes": [
     [
      "Forgetting the call",
      "The expression `c.tick` refers to a method. Add parentheses to run it."
     ],
     [
      "Recreating the object",
      "Making a fresh Counter every time loses the old count."
     ],
     [
      "Printing a method result",
      "This tick method changes state and returns None. Read c.n afterwards."
     ]
    ],
    "quiz": [
     "What is the starting count of a second new Counter?",
     "0",
     "2",
     "None",
     "Initialisation runs separately for each instance."
    ],
    "task": "Count one more event before displaying the result.",
    "hint": "Call the method on the same instance again.",
    "solution": "class Counter:\n    def __init__(self):\n        self.n = 0\n    def tick(self):\n        self.n += 1\nc = Counter()\nc.tick()\nc.tick()\nc.tick()\nprint(c.n)",
    "output": "2",
    "goal": "3"
   },
   {
    "title": "Inheritance",
    "slug": "inheritance",
    "refs": [
     "9",
     "b",
     "e"
    ],
    "kind": "",
    "desc": "Create a specialised class that can reuse and change another class’s behaviour.",
    "why": "Two kinds of sensor can offer the same reading method. A calibrated sensor adjusts the original reading without repeating the original logic.",
    "steps": [
     [
      "Sensor",
      "Define the base",
      "The base method supplies an uncorrected reading of 10."
     ],
     [
      "super().read()",
      "Reuse behaviour",
      "The subclass overrides read. Calling super delegates to the next implementation in the method order."
     ],
     [
      "10 + 2",
      "Correct",
      "The subclass adds a calibration offset before returning the result."
     ]
    ],
    "code": "class Sensor:\n    def read(self):\n        return 10\nclass Calibrated(Sensor):\n    def read(self):\n        return super().read() + 2\nprint(Calibrated().read())",
    "stdin": "",
    "mistakes": [
     [
      "Calling self.read again",
      "Inside the override this would call itself repeatedly. Use super for the inherited implementation."
     ],
     [
      "Forgetting return",
      "The subclass must return the adjusted value to its caller."
     ],
     [
      "Forcing inheritance",
      "A robot has a sensor. Store it as an attribute unless the new object really is a kind of sensor."
     ]
    ],
    "quiz": [
     "What does Sensor().read() return here?",
     "10",
     "12",
     "2",
     "The override belongs to Calibrated and leaves the original class alone."
    ],
    "task": "Apply a correction of minus three instead.",
    "hint": "Adjust the result of the base call.",
    "solution": "class Sensor:\n    def read(self):\n        return 10\nclass Calibrated(Sensor):\n    def read(self):\n        return super().read() - 3\nprint(Calibrated().read())",
    "output": "12",
    "goal": "7"
   },
   {
    "title": "Data classes",
    "slug": "data-classes",
    "refs": [
     "9",
     "b",
     "e"
    ],
    "kind": "",
    "desc": "A data class generates common methods for objects whose main job is holding data.",
    "why": "Store coordinates as named fields while keeping a compact definition. A generated constructor and comparison make records easy to create and test.",
    "steps": [
     [
      "@dataclass",
      "Decorate",
      "A decorator takes the class and adds behaviour. Here the standard library creates several methods for you."
     ],
     [
      "x, y",
      "Declare fields",
      "The annotations `int` describe expected types. Python does not automatically enforce these hints."
     ],
     [
      "p == q",
      "Compare fields",
      "Generated equality compares corresponding fields of instances of the same class."
     ]
    ],
    "code": "from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int\np = Point(2, 3)\nq = Point(2, 3)\nprint(p == q)",
    "stdin": "",
    "mistakes": [
     [
      "Assuming type checks",
      "Type annotations help readers and tools. Validate inputs separately when needed."
     ],
     [
      "Testing identity",
      "The test `p is q` asks if both names refer to a single object."
     ],
     [
      "Reusing a list default",
      "Use `field(default_factory=list)` to create a separate list for every instance."
     ]
    ],
    "quiz": [
     "What is p is q for these points?",
     "False",
     "True",
     "An error",
     "They were constructed separately, even though their fields match."
    ],
    "task": "Change q so the two points have different second coordinates.",
    "hint": "Leave p unchanged.",
    "solution": "from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int\np = Point(2, 3)\nq = Point(2, 4)\nprint(p == q)",
    "output": "True",
    "goal": "False"
   },
   {
    "title": "Operator methods",
    "slug": "operator-methods",
    "refs": [
     "9",
     "b",
     "e"
    ],
    "kind": "",
    "desc": "Special methods teach Python how familiar operators should work on your own objects.",
    "why": "Define vector addition coordinate by coordinate. When the left operand provides a suitable `__add__`, Python can dispatch the plus operation to it.",
    "steps": [
     [
      "u + v",
      "Request addition",
      "The two operands are vectors, each with two fields."
     ],
     [
      "__add__",
      "Combine",
      "The left vector is self. The right vector is other. Add x to x and y to y."
     ],
     [
      "V(4, 6)",
      "Return a vector",
      "A new vector keeps the original operands intact. Print its coordinates."
     ]
    ],
    "code": "from dataclasses import dataclass\n@dataclass\nclass V:\n    x: int\n    y: int\n    def __add__(self, other):\n        return V(self.x + other.x, self.y + other.y)\nu, v = V(1, 2), V(3, 4)\nw = u + v\nprint(w.x, w.y)",
    "stdin": "",
    "mistakes": [
     [
      "Mutating the left side",
      "Ordinary vector addition should leave u and v unchanged. Create a new result."
     ],
     [
      "Wrong spelling",
      "Python recognises the exact double-underscore method name."
     ],
     [
      "Assuming any operand works",
      "For general use check the other type and return NotImplemented for an unsupported pair."
     ]
    ],
    "quiz": [
     "What is u.x after addition?",
     "1",
     "4",
     "3",
     "The method returns a new object."
    ],
    "task": "Add v to itself.",
    "hint": "Keep the same class definition.",
    "solution": "from dataclasses import dataclass\n@dataclass\nclass V:\n    x: int\n    y: int\n    def __add__(self, other):\n        return V(self.x + other.x, self.y + other.y)\nu, v = V(1, 2), V(3, 4)\nw = v + v\nprint(w.x, w.y)",
    "output": "4 6",
    "goal": "6 8"
   }
  ]
 },
 {
  "name": "Algorithms",
  "icon": "network",
  "level": "Intermediate",
  "items": [
   {
    "title": "Growth & complexity",
    "slug": "growth-complexity",
    "refs": [
     "c"
    ],
    "kind": "repeat",
    "desc": "Estimate how the work grows when you give an algorithm more data.",
    "why": "A square table of side n contains n² cells. If each cell takes one step, doubling n multiplies the work by four. This is quadratic growth, written O(n²).",
    "steps": [
     [
      "n = 4",
      "Set the size",
      "An outer loop visits four rows."
     ],
     [
      "n × n",
      "Visit columns",
      "For every row the inner loop visits all four columns."
     ],
     [
      "16 steps",
      "Count work",
      "Count executions of the inner line to see the growth rule."
     ]
    ],
    "code": "n = 4\nsteps = 0\nfor i in range(n):\n    for j in range(n):\n        steps += 1\nprint(steps)",
    "stdin": "",
    "mistakes": [
     [
      "Adding nested costs",
      "Two full nested loops multiply their counts. Consecutive loops add their counts."
     ],
     [
      "Treating O as seconds",
      "Big O describes growth bounds. Absolute time depends on implementation and hardware."
     ],
     [
      "Ignoring inner work",
      "Check whether an operation itself scans or copies data."
     ]
    ],
    "quiz": [
     "If n triples, how does this count change?",
     "Nine times bigger",
     "Three times bigger",
     "Six times bigger",
     "The new count is (3n)² = 9n²."
    ],
    "task": "Count visits for a grid with 8 rows and 8 columns.",
    "hint": "Change the common side length.",
    "solution": "n = 8\nsteps = 0\nfor i in range(n):\n    for j in range(n):\n        steps += 1\nprint(steps)",
    "output": "16",
    "goal": "64"
   },
   {
    "title": "Binary search",
    "slug": "binary-search",
    "refs": [
     "c"
    ],
    "kind": "repeat",
    "desc": "Search sorted data by ruling out half the remaining positions at every step.",
    "why": "Find the first index where a target could be inserted without disturbing the order. The remaining interval shrinks by about half each time, giving O(log n) comparisons.",
    "steps": [
     [
      "[lo, hi)",
      "Set bounds",
      "Start with every index. The upper limit itself is excluded."
     ],
     [
      "a[mid] < t",
      "Compare",
      "If the middle value is too small, discard it and everything to its left. Otherwise keep mid as a possible answer by making it the upper boundary."
     ],
     [
      "lo == hi",
      "Stop",
      "The boundaries meet at the insertion position. Check the value there if you need an exact match."
     ]
    ],
    "code": "a = [2, 4, 6, 8, 10]\nt = 6\nlo, hi = 0, len(a)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if a[mid] < t:\n        lo = mid + 1\n    else:\n        hi = mid\nprint(lo)",
    "stdin": "",
    "mistakes": [
     [
      "Unsorted input",
      "This version requires ascending data. Test that assumption first."
     ],
     [
      "Stalling",
      "When the midpoint is too small, use mid + 1 so the interval shrinks."
     ],
     [
      "Assuming a match",
      "The insertion point may equal len(a). Check the bound before reading a[lo]."
     ]
    ],
    "quiz": [
     "Where would 5 be inserted?",
     "2",
     "3",
     "1",
     "It comes after 4 and before 6 at zero-based index 2."
    ],
    "task": "Find the insertion position of 11.",
    "hint": "The answer can be one past the last element.",
    "solution": "a = [2, 4, 6, 8, 10]\nt = 11\nlo, hi = 0, len(a)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if a[mid] < t:\n        lo = mid + 1\n    else:\n        hi = mid\nprint(lo)",
    "output": "2",
    "goal": "5"
   },
   {
    "title": "Recursion",
    "slug": "recursion",
    "refs": [
     "c"
    ],
    "kind": "no",
    "desc": "A recursive function solves a smaller version of its own problem until it reaches a known answer.",
    "why": "For a non-negative integer n, n! = n × (n−1)! and 0! = 1. Each call waits for the smaller call to finish.",
    "steps": [
     [
      "n == 0",
      "At the base case?",
      "Every new call has its own value of n. On the first call, n is 4."
     ],
     [
      "return 1",
      "End the descent",
      "The call with n equal to zero needs no further call. It returns 1."
     ],
     [
      "n × fact(n−1)",
      "Reduce and combine",
      "For positive n the smaller call supplies the remaining product. The returns build 1, 2, 6, then 24."
     ]
    ],
    "code": "def fact(n):\n    if n == 0:\n        return 1\n    return n * fact(n - 1)\nprint(fact(4))",
    "stdin": "",
    "mistakes": [
     [
      "No stopping case",
      "Every recursive path should reach a result without another call."
     ],
     [
      "Invalid domain",
      "A negative input moves away from zero here. Validate the domain before calling."
     ],
     [
      "Very deep calls",
      "Python limits recursion depth. Prefer a loop for large factorials."
     ]
    ],
    "quiz": [
     "Why is fact(0) equal to one?",
     "It is the empty product",
     "It has one digit",
     "Python skips multiplication by zero",
     "An empty product equals 1, the multiplicative identity."
    ],
    "task": "Evaluate the factorial of 6.",
    "hint": "Change the argument at the call site.",
    "solution": "def fact(n):\n    if n == 0:\n        return 1\n    return n * fact(n - 1)\nprint(fact(6))",
    "output": "24",
    "goal": "720"
   },
   {
    "title": "Merge sort",
    "slug": "merge-sort",
    "refs": [
     "c"
    ],
    "kind": "",
    "desc": "Split a list into smaller lists, sort both halves and merge them in order.",
    "why": "When two lists are already sorted, their smallest remaining item must be at one of their fronts. Moving each item once per level gives O(n log n) work overall.",
    "steps": [
     [
      "Split",
      "Halve the list",
      "A list of length zero or one is already sorted. For longer lists split at the midpoint."
     ],
     [
      "Sort halves",
      "Recurse",
      "Each call returns a sorted half. Keep one position counter for each half."
     ],
     [
      "Merge",
      "Compare fronts",
      "Append the smaller front and advance its counter. Attach leftovers when one side runs out."
     ]
    ],
    "code": "def sort(a):\n    if len(a) < 2:\n        return a\n    m = len(a) // 2\n    l, r = sort(a[:m]), sort(a[m:])\n    i = j = 0\n    out = []\n    while i < len(l) and j < len(r):\n        if l[i] <= r[j]:\n            out.append(l[i])\n            i += 1\n        else:\n            out.append(r[j])\n            j += 1\n    return out + l[i:] + r[j:]\nprint(sort([5, 1, 4, 2]))",
    "stdin": "",
    "mistakes": [
     [
      "Dropping leftovers",
      "One side can still contain several items when the loop stops."
     ],
     [
      "Losing stable order",
      "On equal keys take the left item first to preserve the original order of ties."
     ],
     [
      "Forgetting empty input",
      "A base case of exactly one item misses an empty list."
     ]
    ],
    "quiz": [
     "What happens for two equal values here?",
     "The left one is taken first",
     "One is deleted",
     "The loop stalls",
     "The <= branch appends the left value and advances its index."
    ],
    "task": "Test the sort with two equal items and a negative number.",
    "hint": "Replace only the list passed to sort.",
    "solution": "def sort(a):\n    if len(a) < 2:\n        return a\n    m = len(a) // 2\n    l, r = sort(a[:m]), sort(a[m:])\n    i = j = 0\n    out = []\n    while i < len(l) and j < len(r):\n        if l[i] <= r[j]:\n            out.append(l[i])\n            i += 1\n        else:\n            out.append(r[j])\n            j += 1\n    return out + l[i:] + r[j:]\nprint(sort([2, -1, 2]))",
    "output": "[1, 2, 4, 5]",
    "goal": "[-1, 2, 2]"
   },
   {
    "title": "Graph search",
    "slug": "graph-search",
    "refs": [
     "c",
     "i"
    ],
    "kind": "repeat",
    "desc": "Breadth-first search visits nearby nodes first. Use it to find the fewest edges to a goal.",
    "why": "Model rooms as nodes and corridors as edges. When all moves cost the same, a queue explores one distance level at a time.",
    "steps": [
     [
      "(A, 0)",
      "Start a queue",
      "Each entry holds a node and the number of moves taken. Mark the start as seen."
     ],
     [
      "popleft",
      "Explore neighbours",
      "Take the oldest entry and enqueue each unseen neighbour with distance increased by one."
     ],
     [
      "D at 2",
      "Reach the goal",
      "A connects to B and C. B connects to D. The first visit to D gives the shortest hop count."
     ]
    ],
    "code": "from collections import deque\ng = {\"A\":[\"B\",\"C\"], \"B\":[\"D\"], \"C\":[], \"D\":[]}\nq = deque([(\"A\", 0)])\nseen = {\"A\"}\nwhile q:\n    node, d = q.popleft()\n    if node == \"D\":\n        print(d)\n        break\n    for v in g[node]:\n        if v not in seen:\n            seen.add(v)\n            q.append((v, d+1))\nelse:\n    print(\"No path\")",
    "stdin": "",
    "mistakes": [
     [
      "Skipping seen",
      "Cycles can keep reintroducing the same node. Mark each node when queued."
     ],
     [
      "Using a stack",
      "Removing the newest item gives depth-first exploration instead."
     ],
     [
      "Mixing edge costs",
      "Fewest moves need not mean cheapest route. Use a weighted search for different costs."
     ]
    ],
    "quiz": [
     "What is the distance from A to itself?",
     "0",
     "1",
     "2",
     "No edges are needed to stay at the starting point."
    ],
    "task": "Search for C instead.",
    "hint": "Change only the target inside the loop.",
    "solution": "from collections import deque\ng = {\"A\":[\"B\",\"C\"], \"B\":[\"D\"], \"C\":[], \"D\":[]}\nq = deque([(\"A\", 0)])\nseen = {\"A\"}\nwhile q:\n    node, d = q.popleft()\n    if node == \"C\":\n        print(d)\n        break\n    for v in g[node]:\n        if v not in seen:\n            seen.add(v)\n            q.append((v, d+1))\nelse:\n    print(\"No path\")",
    "output": "2",
    "goal": "1"
   },
   {
    "title": "Dynamic programming",
    "slug": "dynamic-programming",
    "refs": [
     "c"
    ],
    "kind": "repeat",
    "desc": "Save smaller answers so you can reuse them instead of recalculating them.",
    "why": "The Fibonacci rule F(n) = F(n−1) + F(n−2) only needs the previous two results. Build up from F(0) and F(1).",
    "steps": [
     [
      "0, 1",
      "Set base values",
      "The pair starts as the current term and the term after it."
     ],
     [
      "b, a + b",
      "Shift the pair",
      "Python evaluates both expressions on the right before assigning either name on the left."
     ],
     [
      "F(7)",
      "Read the term",
      "After seven shifts the first slot holds F(7). The second slot holds F(8)."
     ]
    ],
    "code": "a, b = 0, 1\nfor _ in range(7):\n    a, b = b, a + b\nprint(a)",
    "stdin": "",
    "mistakes": [
     [
      "Sequential updates",
      "Setting a to b first and then computing a + b would use the new a twice."
     ],
     [
      "Wrong starting index",
      "This convention labels 0 as F(0). State the convention before counting."
     ],
     [
      "Unneeded table",
      "If only the final value matters, keep just the two terms needed for the next step."
     ]
    ],
    "quiz": [
     "Which pair follows (3, 5)?",
     "(5, 8)",
     "(3, 8)",
     "(5, 10)",
     "Keep the second value and calculate the old sum."
    ],
    "task": "Compute F(10) using the same base cases.",
    "hint": "Each trip through the loop advances one index.",
    "solution": "a, b = 0, 1\nfor _ in range(10):\n    a, b = b, a + b\nprint(a)",
    "output": "13",
    "goal": "55"
   }
  ]
 },
 {
  "name": "Advanced Python",
  "icon": "code-xml",
  "level": "Advanced",
  "items": [
   {
    "title": "Iterators",
    "slug": "iterators",
    "refs": [
     "9",
     "e"
    ],
    "kind": "",
    "desc": "An iterator remembers where it is in a sequence and supplies one item on request.",
    "why": "Read a stream one value at a time. An iterable can supply an iterator. An iterator itself advances whenever you call next.",
    "steps": [
     [
      "iter(data)",
      "Get an iterator",
      "A list can provide a new independent iterator whenever needed."
     ],
     [
      "next(it)",
      "Read one",
      "The first call yields 4 and the next yields 9."
     ],
     [
      "next(it, 0)",
      "Handle the end",
      "An optional default gives a value when the iterator is exhausted. Without one, Python raises StopIteration."
     ]
    ],
    "code": "data = [4, 9]\nit = iter(data)\nprint(next(it), next(it), next(it, 0))",
    "stdin": "",
    "mistakes": [
     [
      "Reusing an empty iterator",
      "Make a new iterator from the original list to start again."
     ],
     [
      "Assuming indexing",
      "An iterator need not support it[0]. Ask for the next item."
     ],
     [
      "Ambiguous defaults",
      "Choose a value that cannot also be a real reading when detecting the end."
     ]
    ],
    "quiz": [
     "How many items are left after the print?",
     "0",
     "1",
     "2",
     "The first two requests consume the actual values."
    ],
    "task": "Add a third value of 16 so the default is not needed.",
    "hint": "Keep the three calls unchanged.",
    "solution": "data = [4, 9, 16]\nit = iter(data)\nprint(next(it), next(it), next(it, 0))",
    "output": "4 9 0",
    "goal": "4 9 16"
   },
   {
    "title": "Generators",
    "slug": "generators",
    "refs": [
     "9",
     "e"
    ],
    "kind": "repeat",
    "desc": "A generator makes values one at a time and pauses at each yield.",
    "why": "Process a long sequence without building a list of all its terms. The consumer controls how many terms the generator calculates.",
    "steps": [
     [
      "squares(4)",
      "Create",
      "Calling this function creates a generator. Its body only begins when asked for a value."
     ],
     [
      "yield n**2",
      "Pause",
      "Each request resumes the loop and gives back the next square."
     ],
     [
      "sum",
      "Consume",
      "Sum requests values until the generator ends. The squares are 0, 1, 4 and 9."
     ]
    ],
    "code": "def squares(limit):\n    for n in range(limit):\n        yield n**2\nprint(sum(squares(4)))",
    "stdin": "",
    "mistakes": [
     [
      "Using return in the loop",
      "A return ends the generator. Yield lets it resume later."
     ],
     [
      "Summing twice",
      "A consumed generator has no values remaining. Make a new one to repeat the sum."
     ],
     [
      "Collecting everything",
      "Converting a huge generator to a list removes much of its memory advantage."
     ]
    ],
    "quiz": [
     "When does this generator body start?",
     "On the first request",
     "At definition",
     "As soon as the file opens",
     "Calling a generator function first returns a generator object."
    ],
    "task": "Sum the first four cubes starting at zero.",
    "hint": "Only change the rule on the yield line.",
    "solution": "def squares(limit):\n    for n in range(limit):\n        yield n**3\nprint(sum(squares(4)))",
    "output": "14",
    "goal": "36"
   },
   {
    "title": "Closures",
    "slug": "closures",
    "refs": [
     "e"
    ],
    "kind": "",
    "desc": "A closure is a function that keeps access to names from the surrounding function call.",
    "why": "Make a family of linear functions, one for each slope. The outer function supplies a slope once and the inner one uses it for each later input.",
    "steps": [
     [
      "scale(3)",
      "Set the slope",
      "The call creates a local name m with value 3."
     ],
     [
      "return f",
      "Keep a function",
      "Returning the function itself lets it keep access to m after scale finishes."
     ],
     [
      "triple(5)",
      "Evaluate",
      "The inner function multiplies the new input 5 by the remembered slope 3."
     ]
    ],
    "code": "def scale(m):\n    def f(x):\n        return m*x\n    return f\ntriple = scale(3)\nprint(triple(5))",
    "stdin": "",
    "mistakes": [
     [
      "Calling instead of returning",
      "Use `return f` to pass the function out. The call f() would need an input."
     ],
     [
      "Expecting a frozen copy",
      "Closures use captured bindings. Functions created in one loop can see the same final loop variable."
     ],
     [
      "Rebinding silently",
      "To assign to an enclosing function’s name from inside, use nonlocal where appropriate."
     ]
    ],
    "quiz": [
     "What does scale(2)(7) produce?",
     "14",
     "9",
     "A function",
     "The first call makes the doubling rule and the second evaluates it."
    ],
    "task": "Make a rule with slope 4 and evaluate it at 5.",
    "hint": "Give the new function a name that matches its slope.",
    "solution": "def scale(m):\n    def f(x):\n        return m*x\n    return f\ntimes_four = scale(4)\nprint(times_four(5))",
    "output": "15",
    "goal": "20"
   },
   {
    "title": "Decorators",
    "slug": "decorators",
    "refs": [
     "e"
    ],
    "kind": "",
    "desc": "A decorator receives a function and returns what should take its place.",
    "why": "Wrap a measurement function so every caller gets a rounded result. The syntax @rounded applies the transformation just after definition.",
    "steps": [
     [
      "@rounded",
      "Wrap the rule",
      "This works like `half = rounded(half)` after the function is defined."
     ],
     [
      "fn(x)",
      "Call the original",
      "The wrapper still has access to the original function and obtains 2.5."
     ],
     [
      "round(..., 1)",
      "Adjust the result",
      "The wrapper returns a value rounded to one decimal place."
     ]
    ],
    "code": "def rounded(fn):\n    def wrapper(x):\n        return round(fn(x), 1)\n    return wrapper\n@rounded\ndef half(x):\n    return x / 2\nprint(half(5))",
    "stdin": "",
    "mistakes": [
     [
      "Forgetting the wrapper",
      "The outer function must return the replacement callable."
     ],
     [
      "Dropping the output",
      "Return the result inside the wrapper so callers receive it."
     ],
     [
      "Losing metadata",
      "Use `functools.wraps(fn)` on production wrappers to preserve the original name and documentation."
     ]
    ],
    "quiz": [
     "When is rounded applied to half here?",
     "When half is defined",
     "Only after print finishes",
     "Every time division runs",
     "The decorator installs the wrapper once, and the wrapper runs on each call."
    ],
    "task": "Change the original rule to divide by three. Keep the decorator.",
    "hint": "Observe what the wrapper does to the repeating decimal.",
    "solution": "def rounded(fn):\n    def wrapper(x):\n        return round(fn(x), 1)\n    return wrapper\n@rounded\ndef half(x):\n    return x / 3\nprint(half(5))",
    "output": "2.5",
    "goal": "1.7"
   },
   {
    "title": "Context managers",
    "slug": "context-managers",
    "refs": [
     "e"
    ],
    "kind": "",
    "desc": "A context manager arranges setup and cleanup around a block of work.",
    "why": "Use a temporary precision for one decimal calculation. A with block restores the surrounding decimal context on exit, even if an exception occurs.",
    "steps": [
     [
      "localcontext()",
      "Copy settings",
      "The decimal library makes a temporary context based on the current one."
     ],
     [
      "prec = 4",
      "Change precision",
      "Here precision counts significant digits. It applies to decimal arithmetic inside the block."
     ],
     [
      "Leave block",
      "Restore",
      "The original precision applies again. The final comparison confirms that restoration."
     ]
    ],
    "code": "from decimal import Decimal, localcontext, getcontext\nold = getcontext().prec\nwith localcontext() as ctx:\n    ctx.prec = 4\n    print(Decimal(1) / 7)\nprint(getcontext().prec == old)",
    "stdin": "",
    "mistakes": [
     [
      "Calculating too early",
      "Perform the division inside the context for the chosen precision to apply."
     ],
     [
      "Using plain floats",
      "The decimal context governs Decimal operations. Ordinary float division is separate."
     ],
     [
      "Assuming a block scope",
      "With does not create a new local variable scope. It invokes entry and exit behaviour."
     ]
    ],
    "quiz": [
     "What is restored after this block?",
     "The previous decimal context",
     "Every variable",
     "The old printed text",
     "The manager controls only the resource or state it was designed to manage."
    ],
    "task": "Show one seventh to six significant digits.",
    "hint": "Modify the temporary context.",
    "solution": "from decimal import Decimal, localcontext, getcontext\nold = getcontext().prec\nwith localcontext() as ctx:\n    ctx.prec = 6\n    print(Decimal(1) / 7)\nprint(getcontext().prec == old)",
    "output": "0.1429\nTrue",
    "goal": "0.142857\nTrue"
   },
   {
    "title": "Properties & descriptors",
    "slug": "properties-descriptors",
    "refs": [
     "e"
    ],
    "kind": "",
    "desc": "A property lets attribute access run a function. A descriptor is the mechanism behind this behaviour.",
    "why": "Calculate the area of a square on demand. A property implements the descriptor protocol, so reading area calls a getter with the current object.",
    "steps": [
     [
      "@property",
      "Define access",
      "The decorator installs a property object on the class. Python uses its `__get__` method during lookup."
     ],
     [
      "s.side = 5",
      "Change the input",
      "Only the side length needs to be stored. No cached area needs an update."
     ],
     [
      "s.area",
      "Calculate now",
      "Attribute lookup runs the getter with s as self. The result reflects the new length."
     ]
    ],
    "code": "class Square:\n    @property\n    def area(self):\n        return self.side ** 2\ns = Square()\ns.side = 5\nprint(s.area)",
    "stdin": "",
    "mistakes": [
     [
      "Calling a number",
      "Read `s.area`. Adding () tries to call the returned number."
     ],
     [
      "Writing a read-only value",
      "This property has no setter. Change the underlying side instead."
     ],
     [
      "Recursive lookup",
      "Reading self.area inside its own getter calls it again. Read self.side."
     ]
    ],
    "quiz": [
     "What happens when you change s.side to 6 then read s.area?",
     "It returns 36",
     "It stays 25",
     "It returns the getter",
     "The getter runs again with the latest side."
    ],
    "task": "Use a side of 7 and read the property.",
    "hint": "The property uses the updated attribute.",
    "solution": "class Square:\n    @property\n    def area(self):\n        return self.side ** 2\ns = Square()\ns.side = 7\nprint(s.area)",
    "output": "25",
    "goal": "49"
   },
   {
    "title": "Metaclasses",
    "slug": "metaclasses",
    "refs": [
     "e"
    ],
    "kind": "",
    "desc": "A metaclass controls how Python creates a class. The default metaclass is type.",
    "why": "Inspect class construction by adding a label to each class created by a custom metaclass. For simple projects prefer a class decorator when it does the job.",
    "steps": [
     [
      "class Unit",
      "Collect names",
      "Python prepares a namespace and runs the class body. Pass is a placeholder that does nothing."
     ],
     [
      "Meta.__new__",
      "Create a class",
      "The metaclass inserts a label and delegates creation to type. Bases contains the parent classes."
     ],
     [
      "Unit.label",
      "Inspect",
      "The resulting class has the uppercase label before you make any instances."
     ]
    ],
    "code": "class Meta(type):\n    def __new__(mcls, name, bases, ns):\n        ns[\"label\"] = name.upper()\n        return super().__new__(mcls, name, bases, ns)\nclass Unit(metaclass=Meta):\n    pass\nprint(Unit.label)",
    "stdin": "",
    "mistakes": [
     [
      "Mixing creation levels",
      "Unit makes instances. Meta makes the class Unit."
     ],
     [
      "Losing the namespace",
      "Pass through the original namespace so special entries such as __classcell__ survive."
     ],
     [
      "Using this everywhere",
      "Metaclasses can conflict in multiple inheritance. Prefer simpler hooks for ordinary validation."
     ]
    ],
    "quiz": [
     "What is type(Unit) in this example?",
     "Meta",
     "Unit",
     "str",
     "The class itself is an instance of its metaclass."
    ],
    "task": "Make the class label lowercase.",
    "hint": "Change how the metaclass transforms the name.",
    "solution": "class Meta(type):\n    def __new__(mcls, name, bases, ns):\n        ns[\"label\"] = name.lower()\n        return super().__new__(mcls, name, bases, ns)\nclass Unit(metaclass=Meta):\n    pass\nprint(Unit.label)",
    "output": "UNIT",
    "goal": "unit"
   },
   {
    "title": "Async tasks",
    "slug": "async-tasks",
    "refs": [
     "e",
     "11"
    ],
    "kind": "",
    "desc": "An async function can pause during a wait so another task can run.",
    "why": "Use cooperative scheduling when several jobs spend time waiting. The browser lab already runs an event loop and permits top-level await. In a local script, run an async main function with asyncio.run.",
    "steps": [
     [
      "async def",
      "Define a coroutine",
      "Calling read makes a coroutine object. It needs an event loop to drive it."
     ],
     [
      "await",
      "Give up control",
      "A zero-second asyncio sleep voluntarily yields control to other ready jobs."
     ],
     [
      "gather",
      "Collect values",
      "Gather schedules both coroutines and returns results in input order. Sum combines 4 and 9."
     ]
    ],
    "code": "import asyncio\nasync def read(x):\n    await asyncio.sleep(0)\n    return x*x\nvalues = await asyncio.gather(read(2), read(3))\nprint(sum(values))",
    "stdin": "",
    "mistakes": [
     [
      "Missing await",
      "Calling an async function alone gives a coroutine object and may trigger a warning."
     ],
     [
      "Blocking the loop",
      "A long ordinary calculation can block every task in the loop. Async mainly helps with waiting."
     ],
     [
      "Starting another loop",
      "An environment with a running loop should await directly instead of nesting asyncio.run."
     ]
    ],
    "quiz": [
     "Does gather reorder these results by finishing time?",
     "No, it preserves argument order",
     "Yes, always",
     "It sorts numerically",
     "The position of each result follows its input position."
    ],
    "task": "Schedule a third reading for 4 and sum all three results.",
    "hint": "Add one more coroutine inside gather.",
    "solution": "import asyncio\nasync def read(x):\n    await asyncio.sleep(0)\n    return x*x\nvalues = await asyncio.gather(read(2), read(3), read(4))\nprint(sum(values))",
    "output": "13",
    "goal": "29"
   }
  ]
 },
 {
  "name": "Inside CPython",
  "icon": "cpu",
  "level": "Expert",
  "items": [
   {
    "title": "Syntax trees",
    "slug": "syntax-trees",
    "refs": [
     "f"
    ],
    "kind": "",
    "desc": "A syntax tree groups parts of a program according to the rules of the language.",
    "why": "Find out how Python interprets a formula before it evaluates any values. The ast module can parse a string of code into a tree of operations.",
    "steps": [
     [
      "2 + 3 * 4",
      "Read text",
      "The parser uses precedence to group 3 and 4 under multiplication."
     ],
     [
      "BinOp",
      "Find the root",
      "The body is a binary operation with two operands. Its right child is another binary operation."
     ],
     [
      "Add, Mult",
      "Inspect operators",
      "The outer operation is addition and the inner one is multiplication."
     ]
    ],
    "code": "import ast\nnode = ast.parse(\"2 + 3 * 4\", mode=\"eval\").body\nprint(type(node.op).__name__, type(node.right.op).__name__)",
    "stdin": "",
    "mistakes": [
     [
      "Expecting a result",
      "Parsing creates structure. It does not calculate 14."
     ],
     [
      "Wrong parsing mode",
      "Use eval mode for one expression. Statements need exec mode and a different tree shape."
     ],
     [
      "Assuming a child type",
      "A leaf like a single number has no op field. Check node types in general-purpose tools."
     ]
    ],
    "quiz": [
     "Which operation is evaluated first here?",
     "Multiplication",
     "Addition",
     "Neither can run",
     "The inner right-hand product must be known before the sum."
    ],
    "task": "Parse 2 * (3 + 4) and inspect the same two operators.",
    "hint": "Keep the inner operation on the right.",
    "solution": "import ast\nnode = ast.parse(\"2 * (3 + 4)\", mode=\"eval\").body\nprint(type(node.op).__name__, type(node.right.op).__name__)",
    "output": "Add Mult",
    "goal": "Mult Add"
   },
   {
    "title": "Bytecode & frames",
    "slug": "bytecode-frames",
    "refs": [
     "f"
    ],
    "kind": "",
    "desc": "CPython compiles code into lower-level instructions called bytecode. A frame tracks one running call.",
    "why": "Inspect a function without guessing how Python executes it. A frame holds local values and the evaluation stack used for intermediate results. Instruction names can change across Python versions.",
    "steps": [
     [
      "def add",
      "Compile",
      "A function carries a code object that describes its instructions."
     ],
     [
      "dis",
      "Inspect",
      "The dis module decodes instructions. Read their operation names using the opname field."
     ],
     [
      "RETURN_VALUE",
      "Return",
      "After loading the two inputs and adding them, the function returns the result to its caller."
     ]
    ],
    "code": "import dis\ndef add(a, b):\n    return a + b\nops = [i.opname for i in dis.get_instructions(add)]\nprint(ops[-1])",
    "stdin": "",
    "mistakes": [
     [
      "Calling the function",
      "Pass `add` itself to dis. Calling add first would supply a number."
     ],
     [
      "Assuming a fixed sequence",
      "Compilers optimise and specialise. Check the interpreter version before comparing output."
     ],
     [
      "Counting instructions as time",
      "Different operations can have very different costs. Measure real workloads."
     ]
    ],
    "quiz": [
     "Which holds the local values for a running call?",
     "A frame",
     "The source filename",
     "A command prompt",
     "Separate calls need separate runtime state even when they share code."
    ],
    "task": "Check whether the instruction list contains RETURN_VALUE.",
    "hint": "Use a membership test on the list.",
    "solution": "import dis\ndef add(a, b):\n    return a + b\nops = [i.opname for i in dis.get_instructions(add)]\nprint(\"RETURN_VALUE\" in ops)",
    "output": "RETURN_VALUE",
    "goal": "True"
   },
   {
    "title": "Identity & memory",
    "slug": "identity-memory",
    "refs": [
     "f"
    ],
    "kind": "",
    "desc": "Equality compares values. Identity checks whether two names refer to one object.",
    "why": "CPython tracks references to objects and also collects unreachable cycles. Deleting one name need not remove the object if other references remain.",
    "steps": [
     [
      "a = [1]",
      "Make a list",
      "A new list is created and a refers to it."
     ],
     [
      "b = a",
      "Share",
      "This adds another name for the same object. No list contents are copied."
     ],
     [
      "a is b",
      "Check identity",
      "Both identity and equality are true here. A separate copy can be equal without being identical."
     ]
    ],
    "code": "a = [1]\nb = a\nprint(a == b, a is b)",
    "stdin": "",
    "mistakes": [
     [
      "Using is for numbers",
      "Small numbers may be shared internally. Use == for numeric equality."
     ],
     [
      "Treating del as destruction",
      "Deleting a name removes that binding. Other references can keep the object alive."
     ],
     [
      "Relying on collection timing",
      "Use with for predictable cleanup of resources such as files."
     ]
    ],
    "quiz": [
     "Which expression makes a fresh outer list?",
     "a.copy()",
     "a",
     "b = a",
     "A shallow copy has a new identity even if it holds the same items."
    ],
    "task": "Give b its own list with the same contents.",
    "hint": "The two tests should now disagree.",
    "solution": "a = [1]\nb = a.copy()\nprint(a == b, a is b)",
    "output": "True True",
    "goal": "True False"
   },
   {
    "title": "Profiling & caching",
    "slug": "profiling-caching",
    "refs": [
     "10",
     "f"
    ],
    "kind": "",
    "desc": "Measure repeated work before optimising. A cache keeps results for inputs it has seen before.",
    "why": "A recursive Fibonacci program calls the same subproblems many times. A cache records answers by argument so each new term only needs to be computed once.",
    "steps": [
     [
      "@cache",
      "Wrap the function",
      "The functools wrapper looks for a stored answer when a call arrives."
     ],
     [
      "fib(6)",
      "Fill entries",
      "On the first call, each distinct integer from 0 to 6 is calculated. Later calls can be cache hits."
     ],
     [
      "cache_info",
      "Measure misses",
      "Each first-time calculation is a miss. Read the count to measure distinct work rather than elapsed time."
     ]
    ],
    "code": "from functools import cache\n@cache\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n-1) + fib(n-2)\nprint(fib(6), fib.cache_info().misses)",
    "stdin": "",
    "mistakes": [
     [
      "Caching changing data",
      "A cache can serve stale answers when a result depends on external state."
     ],
     [
      "Passing lists",
      "Cache keys must be hashable. Use immutable inputs such as tuples of numbers."
     ],
     [
      "Forgetting storage",
      "An unbounded cache grows with distinct inputs. Consider a bounded lru_cache for long-running services."
     ]
    ],
    "quiz": [
     "How many new misses would a second fib(6) cause?",
     "0",
     "6",
     "7",
     "The first call already saved the result for 6."
    ],
    "task": "Compute fib(8) and display the new miss count.",
    "hint": "Count all distinct arguments including zero.",
    "solution": "from functools import cache\n@cache\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n-1) + fib(n-2)\nprint(fib(8), fib.cache_info().misses)",
    "output": "8 7",
    "goal": "21 9"
   }
  ]
 },
 {
  "name": "Applied data skills",
  "icon": "database",
  "level": "Intermediate",
  "items": [
   {
    "title": "Statistics & outliers",
    "slug": "statistics-outliers",
    "refs": [
     "10",
     "a"
    ],
    "kind": "",
    "desc": "Use a mean to share a total evenly. Use a median to find the middle of ordered data.",
    "why": "A single unusually large value can pull the mean far from a typical measurement. Compare two summaries before using one to represent a dataset.",
    "steps": [
     [
      "[2, 3, 4, 31]",
      "Collect values",
      "These are four measurements in the same unit. The final one is much larger."
     ],
     [
      "mean",
      "Average",
      "Their sum is 40. Dividing by four gives 10."
     ],
     [
      "median",
      "Find the middle",
      "The middle pair in sorted order is 3 and 4. Averaging them gives 3.5."
     ]
    ],
    "code": "from statistics import mean, median\nx = [2, 3, 4, 31]\nprint(mean(x), median(x))",
    "stdin": "",
    "mistakes": [
     [
      "Using input order",
      "Median depends on sorted order. The statistics module sorts for you."
     ],
     [
      "Deleting outliers blindly",
      "Investigate whether an extreme value is a mistake or an important observation."
     ],
     [
      "Missing units",
      "Convert measurements to a common unit before combining them."
     ]
    ],
    "quiz": [
     "Which measure stays unchanged if 31 becomes 310?",
     "Median",
     "Mean",
     "Both",
     "The middle pair stays the same while the total changes."
    ],
    "task": "Replace the extreme value with 310 and compare both summaries.",
    "hint": "Change the last entry only.",
    "solution": "from statistics import mean, median\nx = [2, 3, 4, 310]\nprint(mean(x), median(x))",
    "output": "10 3.5",
    "goal": "79.75 3.5"
   },
   {
    "title": "Cleaning missing data",
    "slug": "cleaning-missing-data",
    "refs": [
     "a",
     "g"
    ],
    "kind": "",
    "desc": "Represent a missing measurement with None so you can tell it apart from a measured zero.",
    "why": "A rain gauge can report zero rainfall or fail to report. Keep dry days when computing the mean over observed days. Report missing counts separately in real analyses.",
    "steps": [
     [
      "None",
      "Mark a gap",
      "None is a special Python value meaning no value is present."
     ],
     [
      "is not None",
      "Filter",
      "Exclude missing readings. Zero stays because it is a real observation."
     ],
     [
      "mean",
      "Summarise",
      "The three recorded values add to 9, so their average is 3."
     ]
    ],
    "code": "from statistics import mean\nrain = [0, None, 3, 6]\nknown = [v for v in rain if v is not None]\nprint(mean(known) if known else \"No readings\")",
    "stdin": "",
    "mistakes": [
     [
      "Filtering by truth",
      "The check `if v` removes both None and zero. Test identity with None instead."
     ],
     [
      "Filling with zeros",
      "A missing value is unknown. Replacing it with zero can bias your estimate."
     ],
     [
      "Empty column",
      "Check for an empty list before taking its mean. The conditional expression here handles that case."
     ]
    ],
    "quiz": [
     "How many real observations are present?",
     "3",
     "2",
     "4",
     "Zero is a recorded measurement."
    ],
    "task": "Use a list containing only two missing readings.",
    "hint": "Test the empty-list branch.",
    "solution": "from statistics import mean\nrain = [None, None]\nknown = [v for v in rain if v is not None]\nprint(mean(known) if known else \"No readings\")",
    "output": "3",
    "goal": "No readings"
   },
   {
    "title": "Grouping table rows",
    "slug": "grouping-table-rows",
    "refs": [
     "a",
     "g"
    ],
    "kind": "",
    "desc": "Group rows by a shared key and calculate a summary for each group.",
    "why": "Compare total yields across fields instead of mixing all observations. This dictionary loop performs the same grouped sum you can later express with a pandas groupby.",
    "steps": [
     [
      "(field, kg)",
      "Read a row",
      "Each tuple stores a field identifier and a weight. Repeated identifiers belong together."
     ],
     [
      "get(key, 0)",
      "Find the total",
      "Use zero if this is the first row for that field. Otherwise retrieve the total already accumulated."
     ],
     [
      "+ kg",
      "Update",
      "Add the current weight and save it under the same key. Inspect the final total for A."
     ]
    ],
    "code": "rows = [(\"A\", 6), (\"B\", 8), (\"A\", 7)]\ntotals = {}\nfor field, kg in rows:\n    totals[field] = totals.get(field, 0) + kg\nprint(totals[\"A\"])",
    "stdin": "",
    "mistakes": [
     [
      "Overwriting a group",
      "Directly setting totals[field] to kg keeps only the last measurement."
     ],
     [
      "Inconsistent names",
      "A trailing space creates a different key. Clean labels before grouping."
     ],
     [
      "Comparing unequal areas",
      "For productivity compare yield per unit area when field sizes differ."
     ]
    ],
    "quiz": [
     "What is the total for B?",
     "8",
     "13",
     "21",
     "Only one row belongs to B."
    ],
    "task": "Print the total for field B.",
    "hint": "Change the lookup key after the loop.",
    "solution": "rows = [(\"A\", 6), (\"B\", 8), (\"A\", 7)]\ntotals = {}\nfor field, kg in rows:\n    totals[field] = totals.get(field, 0) + kg\nprint(totals[\"B\"])",
    "output": "13",
    "goal": "8"
   },
   {
    "title": "Vectors & matrices",
    "slug": "vectors-matrices",
    "refs": [
     "a",
     "g"
    ],
    "kind": "",
    "desc": "Represent a matrix by rows and apply it to a vector by taking one dot product per row.",
    "why": "A two-dimensional rotation through 90 degrees anticlockwise maps (x, y) to (−y, x). The first row determines the new x and the second row determines the new y.",
    "steps": [
     [
      "2 × 2",
      "Check dimensions",
      "Each row has two numbers, matching the two entries of the input vector."
     ],
     [
      "row · v",
      "Multiply and add",
      "The first row gives 0 × 2 − 1 × 3. The second gives 1 × 2 + 0 × 3."
     ],
     [
      "[-3, 2]",
      "Collect",
      "The output contains one number per row. For NumPy arrays the corresponding matrix-vector operation is written `A @ v`."
     ]
    ],
    "code": "A = [[0, -1], [1, 0]]\nv = [2, 3]\nout = []\nfor row in A:\n    out.append(sum(a*x for a,x in zip(row, v, strict=True)))\nprint(out)",
    "stdin": "",
    "mistakes": [
     [
      "Swapping rows and columns",
      "Taking dot products with columns here rotates in the opposite direction."
     ],
     [
      "Silent truncation",
      "Check every row length against the vector length. Strict zip detects a mismatch."
     ],
     [
      "Confusing products",
      "Elementwise multiplication and matrix multiplication are different operations."
     ]
    ],
    "quiz": [
     "Where does the vector [1, 0] go?",
     "[0, 1]",
     "[1, 0]",
     "[0, -1]",
     "A positive quarter-turn sends the positive x-axis to the positive y-axis."
    ],
    "task": "Rotate the vector [0, 4] through the same angle.",
    "hint": "Only change the input vector.",
    "solution": "A = [[0, -1], [1, 0]]\nv = [0, 4]\nout = []\nfor row in A:\n    out.append(sum(a*x for a,x in zip(row, v, strict=True)))\nprint(out)",
    "output": "[-3, 2]",
    "goal": "[-4, 0]"
   },
   {
    "title": "Scaling features",
    "slug": "scaling-features",
    "refs": [
     "a",
     "g"
    ],
    "kind": "",
    "desc": "Put measurements on comparable scales before using distance to judge similarity.",
    "why": "Use the training mean and standard deviation to measure how many standard deviations a new value lies above or below the mean. Reuse the same training statistics when predicting.",
    "steps": [
     [
      "μ = 3",
      "Find the centre",
      "The two training values are 1 and 5. Their mean is 3."
     ],
     [
      "σ = 2",
      "Measure spread",
      "Population standard deviation is the square root of the average squared distance from the mean."
     ],
     [
      "(x − μ) / σ",
      "Standardise",
      "A value of 7 is four units above the mean. In these units that is two standard deviations."
     ]
    ],
    "code": "from statistics import mean, pstdev\ntrain = [1, 5]\nx = 7\nmu, sigma = mean(train), pstdev(train)\nprint((x-mu)/sigma)",
    "stdin": "",
    "mistakes": [
     [
      "Zero spread",
      "A constant column has standard deviation zero. Drop it or explicitly choose a scaling convention."
     ],
     [
      "Fitting on test data",
      "Use training statistics for both sets to avoid leaking information."
     ],
     [
      "Assuming normality",
      "Standardising changes the scale. It does not force a bell-shaped distribution."
     ]
    ],
    "quiz": [
     "What standardised value does the training mean produce?",
     "0",
     "1",
     "3",
     "At the centre the numerator vanishes."
    ],
    "task": "Standardise a new input of 1.",
    "hint": "Keep the original training data.",
    "solution": "from statistics import mean, pstdev\ntrain = [1, 5]\nx = 1\nmu, sigma = mean(train), pstdev(train)\nprint((x-mu)/sigma)",
    "output": "2.0",
    "goal": "-1.0"
   },
   {
    "title": "Text & word counts",
    "slug": "text-word-counts",
    "refs": [
     "a",
     "g"
    ],
    "kind": "",
    "desc": "Convert text to a table of word counts so a program can compare documents numerically.",
    "why": "A simple language model input is a bag of words. It stores counts and discards word order. A regular expression describes the pattern of characters to extract.",
    "steps": [
     [
      "casefold",
      "Normalise",
      "Treat Rain and rain as the same word using a case-insensitive form."
     ],
     [
      "[a-z]+",
      "Find tokens",
      "The pattern matches one or more consecutive lowercase English letters. It leaves commas behind."
     ],
     [
      "Counter",
      "Count",
      "Counter maps each distinct word to its frequency. The sample contains two copies of rain."
     ]
    ],
    "code": "from collections import Counter\nimport re\ntext = \"Rain, wind and rain\"\nwords = re.findall(\"[a-z]+\", text.casefold())\ncounts = Counter(words)\nprint(counts[\"rain\"])",
    "stdin": "",
    "mistakes": [
     [
      "Splitting on spaces alone",
      "A comma can remain attached to a word. Consider punctuation when tokenising."
     ],
     [
      "Using one alphabet for all languages",
      "The simple a–z pattern misses other scripts. Choose a tokenizer suited to the language."
     ],
     [
      "Losing meaning",
      "Word counts cannot distinguish phrases that have the same words in different orders."
     ]
    ],
    "quiz": [
     "What does counts[\"sun\"] give here?",
     "0",
     "None",
     "A KeyError",
     "Counter returns zero for a missing key."
    ],
    "task": "Count the word wind.",
    "hint": "Change only the final lookup.",
    "solution": "from collections import Counter\nimport re\ntext = \"Rain, wind and rain\"\nwords = re.findall(\"[a-z]+\", text.casefold())\ncounts = Counter(words)\nprint(counts[\"wind\"])",
    "output": "2",
    "goal": "1"
   },
   {
    "title": "Dates & time intervals",
    "slug": "dates-time-intervals",
    "refs": [
     "10",
     "a"
    ],
    "kind": "",
    "desc": "Turn date strings into date objects so Python can calculate elapsed days accurately.",
    "why": "Measure how long two readings are apart even when they fall in different months or across a leap day. Date subtraction gives a duration called a timedelta.",
    "steps": [
     [
      "YYYY-MM-DD",
      "Read the dates",
      "The ISO format puts year first. Convert the two strings with date.fromisoformat."
     ],
     [
      "end − start",
      "Subtract",
      "Python applies calendar rules, including the leap day in February 2024."
     ],
     [
      ".days",
      "Extract days",
      "From 28 February to 1 March in 2024 two full days elapse."
     ]
    ],
    "code": "from datetime import date\nstart = date.fromisoformat(\"2024-02-28\")\nend = date.fromisoformat(\"2024-03-01\")\nprint((end-start).days)",
    "stdin": "",
    "mistakes": [
     [
      "Subtracting day numbers",
      "Subtract complete dates so month boundaries are respected."
     ],
     [
      "Counting both endpoints",
      "Elapsed days differ from a count of calendar dates including the start and end."
     ],
     [
      "Guessing the date order",
      "Use a consistent year-month-day format to avoid swapping month and day."
     ]
    ],
    "quiz": [
     "How many days separate a date from itself?",
     "0",
     "1",
     "2",
     "No time elapses between identical dates."
    ],
    "task": "Move the start date to 29 February 2024.",
    "hint": "The year 2024 has a leap day.",
    "solution": "from datetime import date\nstart = date.fromisoformat(\"2024-02-29\")\nend = date.fromisoformat(\"2024-03-01\")\nprint((end-start).days)",
    "output": "2",
    "goal": "1"
   }
  ]
 },
 {
  "name": "Machine learning",
  "icon": "chart-no-axes-combined",
  "level": "Advanced",
  "items": [
   {
    "title": "Features & data splits",
    "slug": "features-data-splits",
    "refs": [
     "g"
    ],
    "kind": "",
    "desc": "Features are inputs to a model. A label is the answer you want it to predict. Keep examples aside to check new predictions.",
    "why": "Predict harvest mass from tree age using a toy table. Each row pairs an age with a mass. Training examples fit the rule. A separate test set estimates how well it works on unseen examples.",
    "steps": [
     [
      "(age, mass)",
      "Organise rows",
      "Here the first column is the feature and the second is the label. Keep the pair together."
     ],
     [
      "rows[:3]",
      "Train",
      "Only these rows contribute to the baseline, a simple prediction used as a comparison."
     ],
     [
      "rows[3:]",
      "Test",
      "Use the training mean as the prediction. Compare it to a held-out mass without using that mass during fitting."
     ]
    ],
    "code": "rows = [(2, 8), (3, 10), (4, 12), (5, 15)]\ntrain, test = rows[:3], rows[3:]\nbaseline = sum(y for x,y in train) / len(train)\nprint(baseline, test[0][1])",
    "stdin": "",
    "mistakes": [
     [
      "Data leakage",
      "Do not fit the model or its scaling rules using the held-out answers."
     ],
     [
      "Mixing rows",
      "Shuffling features and labels separately breaks their correspondence."
     ],
     [
      "One example as proof",
      "This tiny ordered split illustrates extrapolation. Use representative groups and enough examples for a real estimate."
     ]
    ],
    "quiz": [
     "Which values determine this baseline?",
     "8, 10, 12",
     "2, 3, 4",
     "8, 10, 12, 15",
     "The baseline averages only training labels."
    ],
    "task": "Change the held-out mass to 18. Check that the baseline stays fixed.",
    "hint": "Edit only the final record.",
    "solution": "rows = [(2, 8), (3, 10), (4, 12), (5, 18)]\ntrain, test = rows[:3], rows[3:]\nbaseline = sum(y for x,y in train) / len(train)\nprint(baseline, test[0][1])",
    "output": "10.0 15",
    "goal": "10.0 18"
   },
   {
    "title": "Linear regression",
    "slug": "linear-regression",
    "refs": [
     "g"
    ],
    "kind": "",
    "desc": "Fit a line to predict a number from another number by minimising squared errors.",
    "why": "For one feature, the least-squares slope is the sum of centred products divided by the sum of squared centred inputs. The intercept puts the line through the point of means.",
    "steps": [
     [
      "x̄, ȳ",
      "Centre",
      "Subtract each column mean to measure deviation from the centre."
     ],
     [
      "m, b",
      "Fit the line",
      "Divide the sum of paired deviations multiplied together by the sum of squared input deviations. Compute b = ȳ − mx̄."
     ],
     [
      "m × 4 + b",
      "Predict",
      "These data follow y = 2x + 1. The fitted line gives 9 at x = 4."
     ]
    ],
    "code": "from statistics import mean\nx, y = [1,2,3], [3,5,7]\nu, v = mean(x), mean(y)\nm = sum((a-u)*(b-v) for a,b in zip(x,y)) / sum((a-u)**2 for a in x)\nb = v - m*u\nprint(m*4 + b)",
    "stdin": "",
    "mistakes": [
     [
      "Identical inputs",
      "If all inputs are the same, the denominator is zero. A unique slope cannot be fitted."
     ],
     [
      "Forcing zero intercept",
      "Dropping b forces the line through the origin. Check whether that is justified."
     ],
     [
      "Extrapolating too far",
      "A line that fits small x values might fail at much larger ones."
     ]
    ],
    "quiz": [
     "What is the fitted intercept?",
     "1",
     "2",
     "3",
     "With slope 2, substituting (1,3) gives b = 1."
    ],
    "task": "Predict the response at x = 6.",
    "hint": "Use the same fitted parameters.",
    "solution": "from statistics import mean\nx, y = [1,2,3], [3,5,7]\nu, v = mean(x), mean(y)\nm = sum((a-u)*(b-v) for a,b in zip(x,y)) / sum((a-u)**2 for a in x)\nb = v - m*u\nprint(m*6 + b)",
    "output": "9.0",
    "goal": "13.0"
   },
   {
    "title": "Loss & model evaluation",
    "slug": "loss-model-evaluation",
    "refs": [
     "g"
    ],
    "kind": "",
    "desc": "A loss turns a prediction error into a number you can minimise. Mean squared error averages squared gaps.",
    "why": "Compare two sets of predictions using the same held-out data. Squaring prevents positive and negative errors cancelling and penalises larger misses more.",
    "steps": [
     [
      "ŷ − y",
      "Find errors",
      "The two errors are 1 and −2."
     ],
     [
      "1² + (−2)²",
      "Square and add",
      "The total squared error is 5."
     ],
     [
      "5 / 2",
      "Average",
      "Mean squared error is 2.5 in squared units. Its square root returns to the original units."
     ]
    ],
    "code": "truth = [2, 6]\npred = [3, 4]\nloss = sum((p-y)**2 for p,y in zip(pred, truth, strict=True))\nprint(loss / len(truth))",
    "stdin": "",
    "mistakes": [
     [
      "Squaring the mean",
      "Square each error first. Opposite errors can cancel before squaring."
     ],
     [
      "Comparing different scales",
      "Squared metres and squared centimetres need conversion before comparison."
     ],
     [
      "Repeated test tuning",
      "Choose settings on validation data and reserve test data for a final estimate."
     ]
    ],
    "quiz": [
     "What is the smallest possible mean squared error?",
     "0",
     "−1",
     "1",
     "Every real square is non-negative."
    ],
    "task": "Change the predictions to match both targets exactly.",
    "hint": "A perfect fit has no residual gaps.",
    "solution": "truth = [2, 6]\npred = [2, 6]\nloss = sum((p-y)**2 for p,y in zip(pred, truth, strict=True))\nprint(loss / len(truth))",
    "output": "2.5",
    "goal": "0.0"
   },
   {
    "title": "Classification",
    "slug": "classification",
    "refs": [
     "g"
    ],
    "kind": "yes",
    "desc": "A classifier chooses a category. A threshold turns a score into a decision.",
    "why": "Use a toy ripeness score to decide which samples to review. The threshold is a choice that affects both missed detections and false alarms.",
    "steps": [
     [
      "score >= 0.7",
      "Above the threshold?",
      "Compare 0.8 with the chosen cutoff. Equality counts in this example."
     ],
     [
      "\"Review\"",
      "Flag it",
      "Send high scores for inspection."
     ],
     [
      "\"Wait\"",
      "Leave it",
      "A score below 0.7 takes this branch. A score is not automatically a calibrated probability."
     ]
    ],
    "code": "score = 0.8\nif score >= 0.7:\n    print(\"Review\")\nelse:\n    print(\"Wait\")",
    "stdin": "",
    "mistakes": [
     [
      "Assuming certainty",
      "A high model score can still be wrong. Evaluate it on labelled examples."
     ],
     [
      "Choosing 0.5 blindly",
      "Use validation results and error costs to choose a threshold."
     ],
     [
      "Ignoring imbalance",
      "A majority-only predictor can look accurate while missing every rare case."
     ]
    ],
    "quiz": [
     "What usually happens to the number flagged if you raise the threshold?",
     "It stays the same or falls",
     "It always grows",
     "It must reach zero",
     "Only scores at or above the higher threshold still qualify."
    ],
    "task": "Raise the threshold to 0.9 and see which branch runs.",
    "hint": "Leave the score at 0.8.",
    "solution": "score = 0.8\nif score >= 0.9:\n    print(\"Review\")\nelse:\n    print(\"Wait\")",
    "output": "Review",
    "goal": "Wait"
   },
   {
    "title": "Precision & recall",
    "slug": "precision-recall",
    "refs": [
     "g"
    ],
    "kind": "",
    "desc": "Precision asks how many flags were correct. Recall asks how many actual positives were found.",
    "why": "For a ripeness detector, count correctly flagged ripe fruit as true positives, mistaken flags as false positives and missed ripe fruit as false negatives.",
    "steps": [
     [
      "TP, FP, FN",
      "Count outcomes",
      "Here there are 6 correct flags, 2 mistaken flags and 4 missed positives."
     ],
     [
      "6 / 8",
      "Find precision",
      "Of all eight flags, six are correct."
     ],
     [
      "6 / 10",
      "Find recall",
      "Of the ten actual positives, six were detected."
     ]
    ],
    "code": "tp, fp, fn = 6, 2, 4\nprint(tp / (tp + fp), tp / (tp + fn))",
    "stdin": "",
    "mistakes": [
     [
      "Mixing denominators",
      "Precision uses all predicted positives. Recall uses all actual positives."
     ],
     [
      "Empty denominator",
      "If no examples are flagged, precision needs an explicit undefined-value policy."
     ],
     [
      "Ignoring groups",
      "Overall performance may hide a weak result on a different site or lighting condition. Compare groups with enough observations."
     ]
    ],
    "quiz": [
     "Which count lowers recall when it increases while the others stay fixed?",
     "False negatives",
     "False positives",
     "True negatives",
     "False negatives increase the number of missed positives."
    ],
    "task": "Reduce missed positives from four to two and compare the results.",
    "hint": "Keep the first two counts fixed for this arithmetic exercise.",
    "solution": "tp, fp, fn = 6, 2, 2\nprint(tp / (tp + fp), tp / (tp + fn))",
    "output": "0.75 0.6",
    "goal": "0.75 0.75"
   },
   {
    "title": "Clustering",
    "slug": "clustering",
    "refs": [
     "g"
    ],
    "kind": "",
    "desc": "Clustering groups examples by similarity without being given the correct groups.",
    "why": "One round of k-means assigns each point to the nearest centre, then replaces each centre by its group’s mean. Repeat until the assignments stabilise or a chosen limit is reached.",
    "steps": [
     [
      "0, 10",
      "Pick centres",
      "Use two starting centres on a line."
     ],
     [
      "Nearest",
      "Assign points",
      "Absolute distance gives the same nearest choice as squared distance here. The groups are [1, 3] and [8, 10]."
     ],
     [
      "2, 9",
      "Move centres",
      "Average each group. This example runs just one update."
     ]
    ],
    "code": "from statistics import mean\npoints = [1, 3, 8, 10]\ncentres = [0, 10]\ngroups = [[], []]\nfor x in points:\n    j = min(range(2), key=lambda i: abs(x-centres[i]))\n    groups[j].append(x)\nprint([mean(g) for g in groups])",
    "stdin": "",
    "mistakes": [
     [
      "Empty groups",
      "A centre may receive no points. Choose a fallback before calling mean."
     ],
     [
      "Unscaled coordinates",
      "A feature measured in large units may dominate distance. Consider scaling."
     ],
     [
      "Treating clusters as truth",
      "A group reflects your distance rule and data. It may not represent a real category."
     ]
    ],
    "quiz": [
     "Which initial centre receives point 3?",
     "0",
     "10",
     "Both",
     "The distances to 0 and 10 are 3 and 7."
    ],
    "task": "Replace the point 3 with 5. Observe how min handles a tie.",
    "hint": "Python’s min keeps the first equal minimum.",
    "solution": "from statistics import mean\npoints = [1, 5, 8, 10]\ncentres = [0, 10]\ngroups = [[], []]\nfor x in points:\n    j = min(range(2), key=lambda i: abs(x-centres[i]))\n    groups[j].append(x)\nprint([mean(g) for g in groups])",
    "output": "[2, 9]",
    "goal": "[3, 9]"
   },
   {
    "title": "Time series forecasts",
    "slug": "time-series-forecasts",
    "refs": [
     "g"
    ],
    "kind": "",
    "desc": "A time series records values in order. Predict future values using information available at the forecast time.",
    "why": "Use the average of the previous three days as a simple rainfall forecast. Compare it with the next observed value, keeping the dates in order.",
    "steps": [
     [
      "[2, 4, 6]",
      "Choose history",
      "Use only the three measurements immediately before the held-out day."
     ],
     [
      "mean",
      "Predict",
      "The forecast is 4 units. A rolling forecast advances the window one day at a time."
     ],
     [
      "abs(4 − 7)",
      "Evaluate",
      "The held-out day measures 7. The absolute error is 3."
     ]
    ],
    "code": "from statistics import mean\nrain = [1, 2, 4, 6, 7]\nforecast = mean(rain[-4:-1])\nprint(forecast, abs(forecast - rain[-1]))",
    "stdin": "",
    "mistakes": [
     [
      "Including the target",
      "End the history slice before the value you are predicting."
     ],
     [
      "Random time split",
      "Training on future dates can overstate accuracy. Evaluate forward in time."
     ],
     [
      "Ignoring seasonality",
      "Check whether a seasonal baseline performs better than a short average."
     ]
    ],
    "quiz": [
     "Which item is reserved for evaluation?",
     "7",
     "6",
     "1",
     "The final observation is excluded from the history."
    ],
    "task": "Use only the last two observations before the held-out day.",
    "hint": "Keep the stop at −1 and move the start one step right.",
    "solution": "from statistics import mean\nrain = [1, 2, 4, 6, 7]\nforecast = mean(rain[-3:-1])\nprint(forecast, abs(forecast - rain[-1]))",
    "output": "4 3",
    "goal": "5 2"
   },
   {
    "title": "Reinforcement learning",
    "slug": "reinforcement-learning",
    "refs": [
     "g"
    ],
    "kind": "",
    "desc": "An agent chooses actions and learns from rewards. A value estimates future reward from a state or action.",
    "why": "Update one action value using the Q-learning rule. Move a fraction of the way from the old estimate to reward plus discounted best future value.",
    "steps": [
     [
      "r + γV",
      "Build a target",
      "The immediate reward is 2. The best next value is 4. Discounting by 0.5 gives a target of 4."
     ],
     [
      "target − q",
      "Measure surprise",
      "Subtract the old estimate 1 to find the difference 3."
     ],
     [
      "q + αΔ",
      "Update",
      "A learning rate of 0.2 moves one fifth of that gap, giving 1.6."
     ]
    ],
    "code": "q, reward, best_next = 1, 2, 4\ngamma, alpha = 0.5, 0.2\ntarget = reward + gamma * best_next\nq += alpha * (target - q)\nprint(round(q, 3))",
    "stdin": "",
    "mistakes": [
     [
      "Confusing rates",
      "Gamma discounts future rewards. Alpha controls how much an update changes the current estimate."
     ],
     [
      "Bootstrapping past the end",
      "At a true terminal state set the future contribution to zero."
     ],
     [
      "Never exploring",
      "An agent that always acts on current estimates can miss better actions."
     ]
    ],
    "quiz": [
     "What happens to q when alpha is zero?",
     "It stays unchanged",
     "It becomes zero",
     "It jumps to the target",
     "The correction term is multiplied by zero."
    ],
    "task": "Use a learning rate of one and observe the new estimate.",
    "hint": "The update should close the entire gap.",
    "solution": "q, reward, best_next = 1, 2, 4\ngamma, alpha = 0.5, 1.0\ntarget = reward + gamma * best_next\nq += alpha * (target - q)\nprint(round(q, 3))",
    "output": "1.6",
    "goal": "4.0"
   }
  ]
 },
 {
  "name": "Deep learning",
  "icon": "brain-circuit",
  "level": "Advanced",
  "items": [
   {
    "title": "Tensors & shapes",
    "slug": "tensors-shapes",
    "refs": [
     "h"
    ],
    "kind": "",
    "desc": "A tensor is an array with a shape. Each dimension tells you how many positions an axis has.",
    "why": "Represent two training examples with three features each. The browser uses nested Python lists to show the indexing. In PyTorch, `torch.tensor(x).shape` reports the dimensions.",
    "steps": [
     [
      "2 rows",
      "Count examples",
      "The length of the outer list is the number of examples."
     ],
     [
      "3 columns",
      "Count features",
      "The first row has three values. All rows must have this length for a rectangular tensor."
     ],
     [
      "x[1][2]",
      "Select a value",
      "Select the second example and its third feature. Indices start at zero."
     ]
    ],
    "code": "x = [[1, 2, 3], [4, 5, 6]]\nprint(len(x), len(x[0]))\nprint(x[1][2])",
    "stdin": "",
    "mistakes": [
     [
      "Flipped axes",
      "State the axis order before indexing. Here examples come first and features second."
     ],
     [
      "Ragged rows",
      "Different row lengths cannot form this rectangular numeric tensor directly."
     ],
     [
      "List arithmetic",
      "Multiplying a Python list by 2 repeats it. Tensor multiplication by a scalar scales each entry."
     ]
    ],
    "quiz": [
     "What is the shape after adding one more row of length three?",
     "(3, 3)",
     "(2, 4)",
     "(3, 2)",
     "Only the number of examples increases."
    ],
    "task": "Display the second feature of the first example, keeping the shape output.",
    "hint": "Index the row first.",
    "solution": "x = [[1, 2, 3], [4, 5, 6]]\nprint(len(x), len(x[0]))\nprint(x[0][1])",
    "output": "2 3\n6",
    "goal": "2 3\n2"
   },
   {
    "title": "Neurons & activation",
    "slug": "neurons-activation",
    "refs": [
     "h"
    ],
    "kind": "",
    "desc": "A neuron takes a weighted sum and a bias, then applies a function called an activation.",
    "why": "A linear layer learns how much to weight each feature. Applying ReLU, which sets negative values to zero, lets stacked layers represent bends rather than a single straight line.",
    "steps": [
     [
      "w · x",
      "Multiply and sum",
      "Match each feature with its weight. Here 2 × 3 + 1 × (−2) gives 4."
     ],
     [
      "+ b",
      "Shift",
      "Add a bias of −5 to obtain −1."
     ],
     [
      "max(0, z)",
      "Activate",
      "ReLU returns zero for negative inputs. PyTorch provides this as `torch.relu` for tensors."
     ]
    ],
    "code": "x = [2, 1]\nw = [3, -2]\nb = -5\nz = sum(a*t for a,t in zip(x,w,strict=True)) + b\nprint(z, max(0, z))",
    "stdin": "",
    "mistakes": [
     [
      "Adding bias twice",
      "Add one bias per output neuron after the weighted sum."
     ],
     [
      "Skipping nonlinear steps",
      "A sequence of affine layers alone can collapse to one affine map."
     ],
     [
      "Treating ReLU as probability",
      "A positive ReLU output can exceed one."
     ]
    ],
    "quiz": [
     "What is ReLU(−4)?",
     "0",
     "−4",
     "4",
     "The maximum of zero and −4 is zero."
    ],
    "task": "Change the bias to 1 and display the raw and activated results.",
    "hint": "Do not change the weights.",
    "solution": "x = [2, 1]\nw = [3, -2]\nb = 1\nz = sum(a*t for a,t in zip(x,w,strict=True)) + b\nprint(z, max(0, z))",
    "output": "-1 0",
    "goal": "5 5"
   },
   {
    "title": "Gradients & backpropagation",
    "slug": "gradients-backpropagation",
    "refs": [
     "h"
    ],
    "kind": "",
    "desc": "A gradient measures how a result changes with each input. Backpropagation applies the chain rule from the loss back to the weights.",
    "why": "For prediction p = wx and loss L = (p − y)², multiply dL/dp by dp/dw to obtain dL/dw. This works out one gradient by hand. PyTorch can track the operations and compute it with loss.backward().",
    "steps": [
     [
      "p = wx",
      "Forward pass",
      "The prediction is 6 and the target is 5. Squaring the residual gives loss 1."
     ],
     [
      "2(p − y)",
      "Local derivative",
      "The derivative of the loss with respect to the prediction is 2."
     ],
     [
      "× x",
      "Chain rule",
      "The derivative of the prediction with respect to the weight is x = 3. The gradient is 6."
     ]
    ],
    "code": "w, x, y = 2, 3, 5\np = w*x\nloss = (p-y)**2\ngrad = 2*(p-y)*x\nprint(loss, grad)",
    "stdin": "",
    "mistakes": [
     [
      "Missing the inner factor",
      "The derivative with respect to w includes x. A derivative with respect to p alone stops too early."
     ],
     [
      "No gradient tracking",
      "In PyTorch, floating-point weights need gradient tracking enabled before the forward pass."
     ],
     [
      "Accumulating old gradients",
      "PyTorch adds gradients into existing buffers. Clear them before a new independent update."
     ]
    ],
    "quiz": [
     "What is the gradient when p exactly equals y?",
     "0",
     "1",
     "x",
     "The residual factor is zero."
    ],
    "task": "Change the target to 8 and observe the sign of the gradient.",
    "hint": "The prediction stays 6 but the residual becomes negative.",
    "solution": "w, x, y = 2, 3, 8\np = w*x\nloss = (p-y)**2\ngrad = 2*(p-y)*x\nprint(loss, grad)",
    "output": "1 6",
    "goal": "4 -12"
   },
   {
    "title": "Gradient descent",
    "slug": "gradient-descent",
    "refs": [
     "h",
     "g"
    ],
    "kind": "loop",
    "desc": "Improve a parameter by taking small steps in the direction opposite the loss gradient.",
    "why": "Minimise L = (w − 3)². Its derivative is 2(w − 3). The learning rate controls how far to move on each iteration.",
    "steps": [
     [
      "2(w − 3)",
      "Find the slope",
      "Start at w = 0. The minimum is at 3. The first gradient is −6. Recompute the slope at each new w."
     ],
     [
      "w − ηg",
      "Update",
      "Subtract a quarter of the gradient. The first two weights are 1.5 and 2.25."
     ],
     [
      "w = 2.625",
      "After 3 steps",
      "After three updates the gap is 0.375. Each step here halves the remaining gap."
     ]
    ],
    "code": "w, rate = 0.0, 0.25\nfor _ in range(3):\n    grad = 2*(w-3)\n    w -= rate*grad\nprint(w)",
    "stdin": "",
    "mistakes": [
     [
      "Wrong sign",
      "Adding the gradient usually moves uphill. Subtract it for minimisation."
     ],
     [
      "Excessive steps",
      "A large rate may overshoot and diverge. Trace the loss after each update."
     ],
     [
      "Stale gradient",
      "Recalculate the gradient at the current w on every step."
     ]
    ],
    "quiz": [
     "Where is the minimum of this loss?",
     "3",
     "0",
     "−3",
     "The square is zero at w = 3."
    ],
    "task": "Use a learning rate of 0.5 for the same three steps.",
    "hint": "The first step now closes the whole gap.",
    "solution": "w, rate = 0.0, 0.5\nfor _ in range(3):\n    grad = 2*(w-3)\n    w -= rate*grad\nprint(w)",
    "output": "2.625",
    "goal": "3.0"
   },
   {
    "title": "Mini-batch training",
    "slug": "mini-batch-training",
    "refs": [
     "h"
    ],
    "kind": "repeat",
    "desc": "Group training examples into small batches and update a model once per batch.",
    "why": "An epoch visits the training data once. A PyTorch DataLoader can create batches. Here ordinary slices reveal how the last batch can be shorter than the others.",
    "steps": [
     [
      "5 samples",
      "Start an epoch",
      "Five samples and a batch size of two produce three batches."
     ],
     [
      "0, 2, 4",
      "Slice",
      "Move by the batch size and slice from each start to the next boundary."
     ],
     [
      "2, 2, 1",
      "Count",
      "In training, each batch would go through prediction, loss, gradient calculation and an optimiser step."
     ]
    ],
    "code": "data = [2, 3, 5, 7, 11]\nsize = 2\nfor start in range(0, len(data), size):\n    batch = data[start:start+size]\n    print(len(batch))",
    "stdin": "",
    "mistakes": [
     [
      "Skipping the last example",
      "Integer division alone counts only full batches. Decide explicitly whether to keep a partial batch."
     ],
     [
      "Equal averaging",
      "When averaging losses per sample, weight batch means by their actual sizes."
     ],
     [
      "Updating during evaluation",
      "Use model.eval() and a no-gradient context for ordinary evaluation. Keep optimiser steps in training."
     ]
    ],
    "quiz": [
     "How many updates occur in one epoch if each batch gives one?",
     "3",
     "2",
     "5",
     "The partial batch still counts."
    ],
    "task": "Use batches of three and display the resulting sizes.",
    "hint": "Leave the loop unchanged.",
    "solution": "data = [2, 3, 5, 7, 11]\nsize = 3\nfor start in range(0, len(data), size):\n    batch = data[start:start+size]\n    print(len(batch))",
    "output": "2\n2\n1",
    "goal": "3\n2"
   },
   {
    "title": "Image convolution",
    "slug": "image-convolution",
    "refs": [
     "h"
    ],
    "kind": "repeat",
    "desc": "Slide a small grid of weights over pixels to detect a local pattern such as an edge.",
    "why": "Apply a horizontal difference filter to one row. Like PyTorch’s Conv2d operation, the calculation uses the weights in the given order, technically called cross-correlation.",
    "steps": [
     [
      "[1, 1, 5, 5]",
      "Read pixels",
      "Each number is the brightness of one pixel."
     ],
     [
      "[-1, 1]",
      "Slide a filter",
      "Multiply two neighbours by −1 and 1 then add. Advance by one pixel."
     ],
     [
      "[0, 4, 0]",
      "Locate change",
      "The largest response occurs at the jump from 1 to 5."
     ]
    ],
    "code": "row = [1, 1, 5, 5]\nk = [-1, 1]\nprint([k[0]*a + k[1]*b for a,b in zip(row, row[1:])])",
    "stdin": "",
    "mistakes": [
     [
      "Wrong output length",
      "Without padding, four pixels and a width-two filter give three positions at stride one."
     ],
     [
      "Reversing the sign",
      "Swapping the weights turns a positive rising edge into a negative response."
     ],
     [
      "Forgetting channels",
      "Real image batches often use batch, channel, height and width axes in PyTorch. Check the layout."
     ]
    ],
    "quiz": [
     "What response does this filter give on two identical pixels?",
     "0",
     "1",
     "Their sum",
     "The equal brightness values cancel."
    ],
    "task": "Detect a falling edge by reversing the two weights.",
    "hint": "The same jump should now have a negative response.",
    "solution": "row = [1, 1, 5, 5]\nk = [1, -1]\nprint([k[0]*a + k[1]*b for a,b in zip(row, row[1:])])",
    "output": "[0, 4, 0]",
    "goal": "[0, -4, 0]"
   }
  ]
 },
 {
  "name": "Robotics",
  "icon": "bot",
  "level": "Advanced",
  "items": [
   {
    "title": "Position & heading",
    "slug": "position-heading",
    "refs": [
     "i"
    ],
    "kind": "",
    "desc": "A robot’s pose describes where it is and which direction it faces. Use trigonometry to turn a move into coordinates.",
    "why": "In a flat simulation measure the angle counterclockwise from the positive x-axis. A move of length d changes x by d cos θ and y by d sin θ.",
    "steps": [
     [
      "60°",
      "Set heading",
      "Convert the angle to radians before calling trigonometric functions."
     ],
     [
      "d = 2",
      "Project",
      "The horizontal change is 1. The vertical change is approximately 1.732."
     ],
     [
      "(x, y)",
      "Update",
      "Add both changes to the starting position. This model assumes a straight move with no slip."
     ]
    ],
    "code": "from math import cos, sin, radians\nx, y = 1, 1\nt = radians(60)\nd = 2\nx += d*cos(t)\ny += d*sin(t)\nprint(round(x,3), round(y,3))",
    "stdin": "",
    "mistakes": [
     [
      "Forgetting the start",
      "Add the displacement to the previous position."
     ],
     [
      "Mixed angle conventions",
      "A compass bearing may start at north and increase clockwise. State the axes and direction."
     ],
     [
      "Assuming exact motion",
      "Real wheel slip and sensor noise make position uncertain."
     ]
    ],
    "quiz": [
     "At zero degrees which coordinate increases for positive d?",
     "x only",
     "y only",
     "Both equally",
     "Cosine of zero is 1 and sine is 0."
    ],
    "task": "Move 2 units at a heading of 90 degrees.",
    "hint": "The second coordinate should change.",
    "solution": "from math import cos, sin, radians\nx, y = 1, 1\nt = radians(90)\nd = 2\nx += d*cos(t)\ny += d*sin(t)\nprint(round(x,3), round(y,3))",
    "output": "2.0 2.732",
    "goal": "1.0 3.0"
   },
   {
    "title": "Mapping obstacles",
    "slug": "mapping-obstacles",
    "refs": [
     "i"
    ],
    "kind": "",
    "desc": "An occupancy grid divides space into cells. Each cell records what the robot knows about an area.",
    "why": "Plan a move on a tiny map. Use 1 for blocked and 0 for free. Check the boundaries before indexing, because negative indices can silently wrap around.",
    "steps": [
     [
      "(x, y)",
      "Select cell",
      "Column x increases to the right. Row y increases downward in this grid."
     ],
     [
      "Bounds",
      "Check location",
      "Short-circuiting with and stops the lookup if the coordinates are outside the map."
     ],
     [
      "grid[y][x]",
      "Check obstacle",
      "Rows are the outer list. At column 1, row 0 there is an obstacle, so the result is false."
     ]
    ],
    "code": "grid = [[0, 1, 0], [0, 0, 0]]\nx, y = 1, 0\ninside = 0 <= y < len(grid) and 0 <= x < len(grid[0])\nprint(inside and grid[y][x] == 0)",
    "stdin": "",
    "mistakes": [
     [
      "Swapping coordinates",
      "A coordinate pair is often x then y. A nested row list uses y then x."
     ],
     [
      "Checking too late",
      "Test bounds before the lookup. Negative indices can read valid but unrelated cells."
     ],
     [
      "Ignoring robot size",
      "A free point might still be too narrow for a robot. Simulations need footprint clearance."
     ]
    ],
    "quiz": [
     "Which grid entry represents x = 2 and y = 1?",
     "grid[1][2]",
     "grid[2][1]",
     "grid[2,1]",
     "Choose the row before the column."
    ],
    "task": "Check whether the cell directly below the obstacle is free.",
    "hint": "Increase the row number by one.",
    "solution": "grid = [[0, 1, 0], [0, 0, 0]]\nx, y = 1, 1\ninside = 0 <= y < len(grid) and 0 <= x < len(grid[0])\nprint(inside and grid[y][x] == 0)",
    "output": "False",
    "goal": "True"
   },
   {
    "title": "A* path planning",
    "slug": "a-path-planning",
    "refs": [
     "i",
     "c"
    ],
    "kind": "",
    "desc": "A* ranks possible next positions by adding the cost so far to an estimate of the distance still to go.",
    "why": "Select one A* expansion on a four-direction grid with unit moves. Manhattan distance adds the absolute differences in x and y. It never overestimates the remaining cost under these rules.",
    "steps": [
     [
      "g",
      "Cost so far",
      "Each candidate in the frontier has the cost of the best path found to it so far."
     ],
     [
      "h",
      "Estimate left",
      "For the goal (4, 2), the candidates (2, 1) and (1, 1) have estimated distances 3 and 4."
     ],
     [
      "min(g + h)",
      "Choose next",
      "The total scores are 6 and 5. Expand the second candidate, then update cheaper neighbouring routes and repeat in a full search."
     ]
    ],
    "code": "goal = (4, 2)\nfrontier = {(2, 1): 3, (1, 1): 1}\ndef score(p):\n    h = sum(abs(a-b) for a,b in zip(p,goal))\n    return frontier[p] + h\nprint(min(frontier, key=score))",
    "stdin": "",
    "mistakes": [
     [
      "Greedy choice",
      "Using only h ignores the cost already paid."
     ],
     [
      "Overestimating distance",
      "Manhattan distance can overestimate with cheap diagonals. Match the heuristic to allowed moves."
     ],
     [
      "Stopping at discovery",
      "For standard A* with a consistent heuristic, stop when the goal is removed as the best candidate."
     ]
    ],
    "quiz": [
     "Which value is the accumulated route cost?",
     "g",
     "h",
     "g + h",
     "The heuristic h estimates only what remains."
    ],
    "task": "Change the cost to reach (2, 1) from 3 to 1 and find the new winner.",
    "hint": "Only change the stored route cost.",
    "solution": "goal = (4, 2)\nfrontier = {(2, 1): 1, (1, 1): 1}\ndef score(p):\n    h = sum(abs(a-b) for a,b in zip(p,goal))\n    return frontier[p] + h\nprint(min(frontier, key=score))",
    "output": "(1, 1)",
    "goal": "(2, 1)"
   },
   {
    "title": "Sensor fusion",
    "slug": "sensor-fusion",
    "refs": [
     "i"
    ],
    "kind": "",
    "desc": "Combine a prediction with a noisy reading. Give more influence to the estimate with lower uncertainty.",
    "why": "Work out a scalar Kalman measurement update with a direct position sensor and independent noise. Variance measures squared uncertainty. This example covers one correction step.",
    "steps": [
     [
      "K = P/(P+R)",
      "Choose a weight",
      "The prior variance P is 4 and the measurement variance R is 1. The gain is 0.8."
     ],
     [
      "z − x",
      "Find discrepancy",
      "The sensor reads 12 while the predicted position is 10, giving a gap of 2."
     ],
     [
      "x + K(z−x)",
      "Correct",
      "Move 80 percent of the gap towards the sensor. The updated variance is (1 − K)P."
     ]
    ],
    "code": "x, z = 10, 12\nP, R = 4, 1\nK = P / (P + R)\nx += K * (z - x)\nprint(round(x,2), round((1-K)*P,2))",
    "stdin": "",
    "mistakes": [
     [
      "Swapping variances",
      "A larger measurement variance R should decrease the gain."
     ],
     [
      "Using standard deviations",
      "Square the standard deviations before placing them in variance formulas."
     ],
     [
      "Zero denominator",
      "If both variances are zero, this formula is undefined. Revisit the uncertainty model."
     ]
    ],
    "quiz": [
     "What happens when the sensor becomes very noisy?",
     "The gain decreases",
     "The gain exceeds one",
     "The estimate always equals z",
     "A larger R increases the denominator while P stays fixed."
    ],
    "task": "Increase the measurement variance to 4 so both estimates have equal weight.",
    "hint": "Change the second variance only.",
    "solution": "x, z = 10, 12\nP, R = 4, 4\nK = P / (P + R)\nx += K * (z - x)\nprint(round(x,2), round((1-K)*P,2))",
    "output": "11.6 0.8",
    "goal": "11.0 2.0"
   },
   {
    "title": "Feedback control",
    "slug": "feedback-control",
    "refs": [
     "i"
    ],
    "kind": "loop",
    "desc": "A feedback controller uses the difference between a target and the current state to adjust the next move.",
    "why": "Model a point on a number line. A proportional controller moves a fixed fraction of the current gap each tick. This idealised simulation omits delay and inertia.",
    "steps": [
     [
      "target − x",
      "Measure error",
      "Start at 0 with a target of 8. The first gap is 8."
     ],
     [
      "gain × error",
      "Choose a move",
      "A gain of 0.5 moves halfway towards the target at each step."
     ],
     [
      "x += move",
      "Update",
      "After three steps the positions are 4, 6 and 7. In this simple model the error halves every step."
     ]
    ],
    "code": "target, x = 8, 0\ngain = 0.5\nfor _ in range(3):\n    error = target - x\n    x += gain * error\n    print(x)",
    "stdin": "",
    "mistakes": [
     [
      "Reversed subtraction",
      "Here x minus target would push away from the target."
     ],
     [
      "Measuring just once",
      "Recompute the error after every change of state."
     ],
     [
      "Assuming a hardware guarantee",
      "This is a mathematical simulation. Real dynamics and sampling rates change stability."
     ]
    ],
    "quiz": [
     "What is the gap after three moves?",
     "1",
     "7",
     "4",
     "The target is 8 and the final position is 7."
    ],
    "task": "Simulate a fourth step.",
    "hint": "Each extra step halves the remaining distance.",
    "solution": "target, x = 8, 0\ngain = 0.5\nfor _ in range(4):\n    error = target - x\n    x += gain * error\n    print(x)",
    "output": "4.0\n6.0\n7.0",
    "goal": "4.0\n6.0\n7.0\n7.5"
   },
   {
    "title": "Robot arm geometry",
    "slug": "robot-arm-geometry",
    "refs": [
     "i"
    ],
    "kind": "",
    "desc": "Forward kinematics turns joint angles into the position of a robot arm’s tip.",
    "why": "Model two rigid links in a plane. The second angle measures rotation relative to the first link, so add the angles to find the second link’s absolute direction.",
    "steps": [
     [
      "θ₁ = 0°",
      "Place link one",
      "A length-two link pointing along x ends at (2, 0)."
     ],
     [
      "θ₁ + θ₂",
      "Rotate link two",
      "With a 90-degree bend, the second link points straight up and has length 1."
     ],
     [
      "(2, 1)",
      "Add vectors",
      "Sum the horizontal projections separately from the vertical projections. Round the final coordinates for display."
     ]
    ],
    "code": "from math import sin, cos, radians\na, b = radians(0), radians(90)\nx = 2*cos(a) + cos(a+b)\ny = 2*sin(a) + sin(a+b)\nprint(round(x,3), round(y,3))",
    "stdin": "",
    "mistakes": [
     [
      "Using only the second angle",
      "The second link rotates with the first. Use a + b for its world direction."
     ],
     [
      "Omitting link lengths",
      "Multiply each projection by the matching segment length."
     ],
     [
      "Rounding components early",
      "Save rounding until after adding the projections."
     ]
    ],
    "quiz": [
     "How far can the tip reach from the base at most?",
     "3 units",
     "2 units",
     "1 unit",
     "The two lengths add when the links point in the same direction."
    ],
    "task": "Straighten the second joint and find the new tip position.",
    "hint": "Set the relative angle to zero.",
    "solution": "from math import sin, cos, radians\na, b = radians(0), radians(0)\nx = 2*cos(a) + cos(a+b)\ny = 2*sin(a) + sin(a+b)\nprint(round(x,3), round(y,3))",
    "output": "2.0 1.0",
    "goal": "3.0 0.0"
   }
  ]
 }
];