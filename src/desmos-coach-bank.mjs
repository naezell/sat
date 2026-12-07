// Keep the questions in course order, with the standard drill first in each lesson.
export const desmosCoachLessons = [
  {
    "id": "equation",
    "title": "Solve one equation by graphing it",
    "trigger": "“What value of t satisfies …?”, “What is the larger solution?”, or choices that count the solutions. Rename a single unknown to `x` throughout before typing the equation.",
    "input": "For a one-line attempt, type the equation as written with `x` in place of the original letter. Read the x-position if Desmos draws an identifiable vertical line for a solution. If the one-line display is unclear or you need to classify the number of solutions, graph `y=left side` and `y=right side` on separate lines. Select one curve, then select each intersection. For linear expressions, distinct parallel lines give none and coincident lines give infinitely many. Verify with slopes and intercepts.",
    "trap": "An empty window may hide an intersection. Check the domain, zoom if needed, and substitute the reported x-value in the original equation.",
    "skip": "For 7t−5=30, add 5 and divide by 7.",
    "drills": [
      {
        "prompt": "What value of t satisfies 4(2t−3)=5t+9?",
        "solution": "**Enter** `4(2x-3)=5x+9`. **Fallback** `y=4(2x-3)`, `y=5x+9`. **Answer 7.** Both sides equal 44.",
        "answer": 7
      },
      {
        "prompt": "What is the sum of all real solutions to √(2u+15)=|u|?",
        "solution": "**Enter** `y=sqrt(2x+15)`, `y=|x|`. Read x=−3 and 5. **Answer B, 2.** Both satisfy the original; squaring gives a quadratic with exactly those roots.",
        "choices": [
          "−2",
          "2",
          "3",
          "8."
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "system",
    "title": "Graph a system of equations as written",
    "trigger": "Two equations share x and y; the problem asks for their intersection, one coordinate, or a combination of the coordinates.",
    "input": "Enter each equation on its own line, even in standard form. Tap the intersection, then type the requested calculation with the coordinates you read.",
    "trap": "If the question asks for x+y, type the sum before recording an answer. Plug the point into whichever original equation is shorter.",
    "skip": "If x+y=8 and x−y=2, add the equations for x=5.",
    "drills": [
      {
        "prompt": "If 3x+2y=19 and 2x−y=1, what is y?",
        "solution": "**Enter** `3x+2y=19`, `2x-y=1`. Tap (3,5). **Answer C, 5.** 2(3)−5=1.",
        "choices": [
          "1",
          "3",
          "5",
          "8."
        ],
        "answer": 2
      },
      {
        "prompt": "The circle (x−1)²+(y−2)²=25 and the line y=2x intersect twice. For the intersection with the greater y-coordinate, find 3x−y.",
        "solution": "**Enter** `(x-1)^2+(y-2)^2=25`, `y=2x`. Tap the intersection with the higher y-coordinate, approximately (3.236, 6.472). Since y=2x, 3x−y=x, so read the first coordinate. **Answer 1+√5 ≈ 3.236**, so enter **3.236**. Since y=2x, the requested expression equals x, and substitution gives 5(x−1)²=25.",
        "answer": 3.23606797749979
      }
    ]
  },
  {
    "id": "inequalities",
    "title": "Shade simultaneous inequalities and enforce domain restrictions",
    "trigger": "“Which ordered pair satisfies both?”, “at least”, “fewer than”, “positive solutions”, or an explicitly restricted interval.",
    "input": "Enter both inequalities and the candidate points. Type `<=` or `>=` for inclusive boundaries. Append `{x>0}` to a curve to show only positive inputs. Repeat brace conditions to require both.",
    "trap": "A dashed boundary excludes equality. Substitute a candidate that appears on an edge.",
    "skip": "If the only condition is y>0 and only one choice has positive y, read the sign.",
    "drills": [
      {
        "prompt": "Which point satisfies y≥2x−1 and x+y<8?",
        "solution": "**Enter** `y>=2x-1`, `x+y<8`, then each of the four points as written. **Answer C.** 3≥3 and 5<8.",
        "choices": [
          "(2,2)",
          "(3,5)",
          "(2,3)",
          "(4,3)."
        ],
        "answer": 2
      },
      {
        "prompt": "What is the greatest positive integer x for which x²−6x+5<0 and 2x+1≥8?",
        "solution": "**Enter** `y=0{x^2-6x+5<0}{2x+1>=8}{x>0}`. The segment runs from 3.5 inclusive to 5 exclusive. **Answer 4.** At 4 the expressions give −3 and 9; at 5 the first inequality fails.",
        "answer": 4
      }
    ]
  },
  {
    "id": "functions",
    "title": "Define a function once and reuse it",
    "trigger": "The prompt uses f(−3), g(f(2)), repeated evaluations, or a table of specified inputs.",
    "input": "Define `f(x)=...` and type the required function call. For a table, type `table` or choose **+ → Table**, enter inputs under `x_1`, and replace the other column heading with `f(x_1)`.",
    "trap": "f(3) is an output, while f(x)=3 asks for an input. Read the correct column and keep negative inputs inside parentheses.",
    "skip": "For f(x)=2x+1, calculate f(0)=1 mentally.",
    "drills": [
      {
        "prompt": "If f(x)=2x²−3x+4, find f(−3)−f(2).",
        "solution": "**Enter** `f(x)=2x^2-3x+4`, `f(-3)-f(2)`. **Answer 25.** The outputs are 31 and 6.",
        "answer": 25
      },
      {
        "prompt": "Let f(x)=(x−2)²−5 and g(x)=2x+1. For which of the following inputs does f(g(x))−g(f(x)) equal 76?",
        "solution": "**Enter** `f(x)=(x-2)^2-5`, `g(x)=2x+1`, `h(x)=f(g(x))-g(f(x))`. In a table enter −4, −2, 2, 4 under `x_1` and `h(x_1)` in the second heading. **Answer D, 4.** At x=4, f(4)=−1, g(−1)=−1, and f(g(4))=f(9)=44, giving 45.",
        "choices": [
          "−4",
          "−2",
          "2",
          "4."
        ],
        "answer": 3
      }
    ]
  },
  {
    "id": "equivalent",
    "title": "Screen equivalent expressions by toggling graphs",
    "trigger": "“Which expression is equivalent for all x?” or “for all x in the domain of the original expression?”",
    "input": "Type `f(x)=original` and `g(x)=choice`. Click the color icon beside g to toggle it off and on. Use `f(x)-g(x)` or test two legal inputs if the curves nearly overlap.",
    "trap": "The graph may hide an isolated hole, and agreement at a few points only screens choices. Check denominator zeros and use the given algebraic structure to confirm the surviving choice.",
    "skip": "Expand 2(x+3) mentally.",
    "drills": [
      {
        "prompt": "Which expression equals (x−5)(x+2)?",
        "solution": "**Enter** `f(x)=(x-5)(x+2)` and test `g(x)=x^2-3x-10`, `g(x)=x^2+3x-10`, `g(x)=x^2-7x-10`, or `g(x)=x^2-3x+10` one at a time. **Answer A.** The cross terms combine to −3x and the constant is −10.",
        "choices": [
          "x²−3x−10",
          "x²+3x−10",
          "x²−7x−10",
          "x²−3x+10."
        ],
        "answer": 0
      },
      {
        "prompt": "Which expression is equivalent to (x²−9)/(x²−x−6) for all x in the original domain?",
        "solution": "**Enter** `f(x)=(x^2-9)/(x^2-x-6)`; try `g(x)=(x-3)/(x-2)`, `g(x)=(x+3)/(x+2)`, `g(x)=(x+3)/(x-2)`, `g(x)=(x-3)/(x+2)` in turn. **Answer B.** Cancel x−3 and retain both exclusions x=3 and x=−2.",
        "choices": [
          "(x−3)/(x−2)",
          "(x+3)/(x+2)",
          "(x+3)/(x−2)",
          "(x−3)/(x+2)."
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "sliders",
    "title": "Use sliders for unknown constants and vertices for tangency",
    "trigger": "“For what value of k does the graph pass through …?” or “intersect at exactly one point?”",
    "input": "Enter the parameterized expression, choose **Add Slider** for the letter, and plot the required point or second curve. Once you see the candidate, click the slider’s value to type it precisely. For a parabola meeting a line with an unknown vertical offset, graph their difference with the offset removed and tap its vertex. The vertex height is the required offset.",
    "trap": "A slider step can skip a fractional value and zoom can make two intersections look like one. Check the candidate in the original equations or verify the vertex.",
    "skip": "If y=2x+k goes through (0,7), the intercept immediately gives k=7.",
    "drills": [
      {
        "prompt": "The graph y=k(x−2)²+1 passes through (4,13). Find k.",
        "solution": "**Enter** `y=k(x-2)^2+1`, add the slider, then `(4,13)`. Set k=3 to match. **Answer 3.** 3·4+1=13.",
        "answer": 3
      },
      {
        "prompt": "For what c do y=x²+4x+9 and y=2x+c intersect exactly once?",
        "solution": "**Subtract 2x from both sides of the intersection equation.** Then enter `y=x^2+2x+9` and `y=c`. Add c as a slider if visualizing the horizontal line. Tap (−1,8) on the parabola, then set c=8. **Answer 8.** The difference expression is (x+1)²+8.",
        "answer": 8
      }
    ]
  },
  {
    "id": "fractions",
    "title": "Store intermediate values and use fraction display",
    "trigger": "Several steps reuse a value, or a decimal result represents a rational answer you can enter more accurately as a fraction.",
    "input": "Store each reusable scalar with `a=...`, then evaluate the final expression on a standalone line. Use the fraction display button next to the result when offered. Keep original fractions in definitions.",
    "trap": "A decimal approximation entered early can propagate. Check which quantity is in the denominator and verify numerator ÷ denominator matches the display. A fraction display does not turn an irrational result into an exact rational value.",
    "skip": "To reduce 6/8, divide both terms by 2.",
    "drills": [
      {
        "prompt": "A tank contains 45 liters and holds 126 liters when full. What fraction of the tank remains empty?",
        "solution": "**Enter** `a=45/126`, `1-a`, then tap fraction display if offered. **Answer 9/14.** The empty amount is 81 of 126 liters.",
        "answer": 0.6428571428571429
      },
      {
        "prompt": "A pipe fills 3/8 of a tank in 5 minutes. A drain empties 1/6 of the tank in 4 minutes. At these constant rates, what fraction fills in 7 minutes if both operate starting with an empty tank?",
        "solution": "**Enter** `a=(3/8)/5`, `b=(1/6)/4`, `7(a-b)`, then fraction display if offered. **Answer 7/30.** The net rate is 1/30 of the tank per minute.",
        "answer": 0.23333333333333334
      }
    ]
  },
  {
    "id": "typing",
    "title": "Type roots, powers, absolute values and angles quickly",
    "trigger": "A long numerical expression, a radical, or a trigonometric calculation in degrees or radians.",
    "input": "Type `sqrt` for the square-root template, `nthroot` for an indexed root, `pi` for π, `^` for an exponent, and `|x|` for absolute value. For a cube root, use the indexed-root template with index 3. Use Tab or the arrow keys to move between indexed-root fields. The published shortcut reference documents `nthroot`; build the habit around that shortcut or the keypad rather than depending on `cbrt`. Use `table`, `<=` and `>=` as in Lessons 3–4.",
    "trap": "Exit templates before entering the next operation. Verify angle mode under the wrench. In Degrees, sin(30) should return 0.5.",
    "skip": "Evaluate √49 and |−4| mentally.",
    "drills": [
      {
        "prompt": "What is √81+|−4|²−∛27?",
        "solution": "**Enter** `sqrt(81)`, `|-4|^2`, then use `nthroot` with index `3` and radicand `27`. Evaluate `9+16-3`. **Answer C, 22.** Check 3³=27.",
        "choices": [
          "10",
          "16",
          "22",
          "28."
        ],
        "answer": 2,
        "handShortcut": "Mental math is faster here. Evaluate 9 + 16 − 3."
      },
      {
        "prompt": "A ramp has length 18 feet and makes a 32° angle with the horizontal. A platform sits 1.4 feet below the ramp’s upper end. A second ramp rises from the same starting elevation to the platform and makes an angle of π/6 radians with the horizontal. What is the second ramp’s length, to the nearest tenth?",
        "solution": "**Set Radians** using the wrench. Enter `a=18sin(32pi/180)-1.4`, then `a/sin(pi/6)`. **Answer 16.3.** The platform is about 8.14 feet above the shared starting elevation, and the second ramp rises half its length.",
        "answer": 16.3
      }
    ]
  },
  {
    "id": "statistics",
    "title": "Calculate mean, median and spread",
    "trigger": "Raw data are listed, or there is a missing value, repeated observation, or comparison of spreads.",
    "input": "Define a list such as `a=[2,4,4,6]`. Enter `mean(a)`, `median(a)`, `stdev(a)` for sample standard deviation, or `stdevp(a)` for population standard deviation. A list can contain repeated entries.",
    "trap": "Replicate frequencies and count items. If only comparing spreads of two equally sized lists, use the same standard-deviation convention for both. A median must be between the smallest and largest values.",
    "skip": "Adding the same constant to every value leaves the spread unchanged.",
    "drills": [
      {
        "prompt": "For 4, 6, 6, 8, 16, what is the mean minus the median?",
        "solution": "**Enter** `a=[4,6,6,8,16]`, `mean(a)-median(a)`. **Answer C, 2.** 40/5−6=2.",
        "choices": [
          "0",
          "1",
          "2",
          "4."
        ],
        "answer": 2
      },
      {
        "prompt": "Group A has values 4, 6, 8, 10, 12. Group B has values 4, 7, 8, 9, 12. Which statement is true?",
        "solution": "**Enter** `a=[4,6,8,10,12]`, `b=[4,7,8,9,12]`, `mean(a)-mean(b)`, `stdevp(a)-stdevp(b)`. Repeat with `stdev(a)-stdev(b)` for a sample comparison. **Answer D.** The means are 8 and A’s squared deviations sum to 40 versus B’s 34.",
        "choices": [
          "A has a larger mean and smaller spread.",
          "The means are equal and B has a larger spread.",
          "The means and spreads are equal.",
          "The means are equal and A has a larger spread."
        ],
        "answer": 3
      }
    ]
  },
  {
    "id": "geometry",
    "title": "Use coordinate geometry commands",
    "trigger": "“Length of the segment”, “midpoint”, or “distance from a midpoint to a third point.”",
    "input": "Type `distance((x_1,y_1),(x_2,y_2))` or `midpoint((x_1,y_1),(x_2,y_2))`, replacing coordinate placeholders with the numbers. Store a midpoint as a point if you need to reuse it.",
    "trap": "Use two parenthesized ordered pairs. A midpoint must fall within both coordinate ranges, and a distance must be at least as large as either absolute coordinate difference.",
    "skip": "A horizontal segment from (2,5) to (9,5) has length 7.",
    "drills": [
      {
        "prompt": "Find the distance between (−2,7) and (4,−1).",
        "solution": "**Enter** `distance((-2,7),(4,-1))`. **Answer 10.** The coordinate changes are 6 and −8.",
        "answer": 10
      },
      {
        "prompt": "Segment AB has endpoints (−7,3) and (5,11). Find the distance from its midpoint to C=(7,−8).",
        "solution": "**Enter** `m=midpoint((-7,3),(5,11))`, `distance(m,(7,-8))`. **Answer 17.** The midpoint is (−1,7) and the differences are 8 and −15.",
        "answer": 17
      }
    ]
  },
  {
    "id": "integers",
    "title": "Find common factors, common multiples and remainders",
    "trigger": "Largest identical group size, first shared repeat, or remainder after division.",
    "input": "For greatest common factor, type `gcd(a,b)` using the relevant integers. Desmos documents `gcd` for the operation also called GCF. Use `lcm(a,b)` for a shared cycle length and `mod(a,b)` for a nonnegative remainder when dividing by a positive integer.",
    "trap": "GCF divides both inputs. LCM is divisible by both inputs. A remainder is smaller than its positive divisor. With nonzero starting offsets, LCM gives the repeat interval after a coincidence has been found.",
    "skip": "The remainder of 23 divided by 5 is 3.",
    "drills": [
      {
        "prompt": "A designer cuts strips of lengths 42 cm and 66 cm into equal shorter pieces with no waste. What is the greatest possible piece length?",
        "solution": "**Enter** `gcd(42,66)`. **Answer B, 6.** The strip lengths are 7 and 11 pieces.",
        "choices": [
          "3",
          "6",
          "12",
          "18."
        ],
        "answer": 1,
        "handShortcut": "6 divides both lengths. The resulting counts are 7 and 11, which share no factor."
      },
      {
        "prompt": "Two lights next flash together 14 minutes after a timer starts. After that, one repeats every 18 minutes and the other every 24 minutes. How many minutes after minute 500 is their next joint flash?",
        "solution": "**Enter** `p=lcm(18,24)`, `p-mod(500-14,p)`. **Answer 18.** The joint flashes repeat every 72 minutes and 14+7·72=518.",
        "answer": 18
      }
    ]
  },
  {
    "id": "table-regression",
    "title": "Fit linear, quadratic and exponential models from a table",
    "trigger": "Given paired observations, the question asks for the parameters or a prediction from a specified model.",
    "input": "Type `table` or choose **+ → Table**. Enter the x and y values in their columns. Select **Add Regression** to get a linear model. Use the model dropdown for **Quadratic** or **Exponential**. Use the fitted equation to predict at the requested input. If the button is unavailable, use `y_1~mx_1+b`, `y_1~ax_1^2+bx_1+c`, or `y_1~ab^(x_1)` as appropriate.",
    "trap": "Choose the model named in the prompt. A numerical fit can be approximate. Confirm the fitted model on a known row and verify a claimed exact fit on all given rows.",
    "skip": "If equal unit steps increase the output by 5 and the question asks only for slope, read 5 directly.",
    "drills": [
      {
        "prompt": "A linear model fits (1,10), (4,22), and (7,34) exactly. What does it predict at x=11?",
        "solution": "**Enter** those three rows, choose **Add Regression → Linear** and evaluate `4(11)+6`. **Answer C, 50.** Slope 4 and intercept 6 give the three outputs.",
        "choices": [
          "44",
          "46",
          "50",
          "54."
        ],
        "answer": 2
      },
      {
        "prompt": "A quadratic model fits (0,18), (1,9), (3,3), and (5,13) exactly. What does it predict at x=8?",
        "solution": "**Enter** those four rows, select **Add Regression → Quadratic** and evaluate `2(8)^2-11(8)+18`. **Answer 58.** The fitted coefficients reproduce 18, 9, 3 and 13. For an exponential version of the workflow, the exact rows (0,8), (1,12), (2,18) give base 1.5 in the Exponential option.",
        "answer": 58
      }
    ]
  },
  {
    "id": "custom-regression",
    "title": "Write custom regressions for a specified model",
    "trigger": "The table follows a supplied model with a vertical shift, root or another form missing from the model dropdown.",
    "input": "Fill `x_1` and `y_1` in a table. On a new line, use `~` in place of equality, for example `y_1~a*b^(x_1)+c` or `y_1~a*sqrt(x_1)+c`. Use the parameter names exactly as typed. For a problem requiring b>1, enter `y_1~(a*b^(x_1)+c){b>1}`. If a nonlinear fit fails, check the allowed domain and the original data. When the offset c is given, subtract it from each y value before fitting the simpler exponential.",
    "trap": "Log mode is automatic where applicable. A shifted exponential or radical is a different model from a basic default regression. Check the value at x=0 when provided, then check all remaining rows to verify an exact fit.",
    "skip": "If y=a√x+3 and (1,8) is given, a=5 immediately.",
    "drills": [
      {
        "prompt": "The points (0,4), (4,10), (9,13), and (16,16) lie on y=a√x+c. Find the predicted value at x=25.",
        "solution": "**Enter** the four rows, `y_1~a*sqrt(x_1)+c`, `a*sqrt(25)+c`. **Answer 19.** a=3 and c=4 satisfy all rows.",
        "answer": 19
      },
      {
        "prompt": "A model y=a·bˣ+c with a>0 and b>1 fits (0,13), (1,17), (2,25), (3,41), and (4,73) exactly. What is y at x=6?",
        "solution": "**Enter** the five rows, `y_1~(a*b^(x_1)+c){a>0}{b>1}`, `a*b^6+c`. **Answer 265.** Consecutive output differences 4, 8, 16 and 32 identify b=2, then a=4 and c=9. These values also verify the fit if the optimizer returns an error or a near miss.",
        "answer": 265
      }
    ]
  },
  {
    "id": "list-regression",
    "title": "Use list-and-tilde to find identity candidates",
    "trigger": "“For all real x” or “infinitely many solutions” with unknown coefficients that are cumbersome to match at a glance.",
    "input": "Set `x_1=[1...10]`, then enter the two expressions with `~` between them. Use the given parameter restrictions in braces. On a new line, evaluate `(left side)-(right side)` on `x_1` with fitted parameters to inspect residuals. Use legal sample values and add different values if the initial range is a poor choice.",
    "trap": "Tiny sampled residuals identify a candidate. For an exact identity, verify coefficients and any domain exclusions. If parameters are underdetermined, several candidates may fit.",
    "skip": "For 3(x+k)=3x+12 for every x, read 3k=12.",
    "drills": [
      {
        "prompt": "For which k does 4(2x−3)+kx=11x−12 have infinitely many solutions?",
        "solution": "**Enter** `x_1=[1...10]`, `4(2x_1-3)+kx_1~11x_1-12`, `(4(2x_1-3)+kx_1)-(11x_1-12)`. **Answer C, 3.** Both sides then have slope 11 and intercept −12.",
        "choices": [
          "−3",
          "0",
          "3",
          "11."
        ],
        "answer": 2,
        "handShortcut": "Matching the x-coefficients gives 8+k=11. Both constants are already −12."
      },
      {
        "prompt": "Positive k and real m satisfy (kx−3)(kx+7)+m(x−2)=16x²+23x−35 for all x. Find k+m.",
        "solution": "**Enter** `x_1=[1...10]`, `(kx_1-3)(kx_1+7)+m(x_1-2)~(16x_1^2+23x_1-35){k>0}`, `(kx_1-3)(kx_1+7)+m(x_1-2)-(16x_1^2+23x_1-35)`, `k+m`. **Answer 11.** k²=16 gives k=4, then 4k+m=23 gives m=7 and the constant equals −35.",
        "answer": 11
      }
    ]
  },
  {
    "id": "bracket-regression",
    "title": "Fit several scalar equations in one bracket regression",
    "trigger": "Several simultaneous constraints, with a requested parameter or a combination of parameters. Best use is a unique linear system with awkward arithmetic or three unknowns.",
    "input": "Name unknowns a, b, c instead of x and y. Give each bracket one scalar per original equation, in the same order on both sides. Type `[LHS_1,LHS_2]~[RHS_1,RHS_2]` using the actual expressions. Start with a fresh graph. Keep list assignments like `x_1=[1...10]` out of these bracket entries. This recipe puts scalars in each slot, while the list-and-tilde lesson supplies a vector of observations.",
    "trap": "Least squares can return values even for an inconsistent system. Check every original equation, using a residual list if useful. Zero residuals alone still do not establish uniqueness.",
    "skip": "If two equations have opposite coefficients ready to cancel, use elimination.",
    "drills": [
      {
        "prompt": "If 4x+3y=26 and 5x−2y=21, find x+y.",
        "solution": "**Enter** `[4a+3b,5a-2b]~[26,21]`, `a+b`. **Answer 7.** a=5 and b=2, giving 26 and 21.",
        "answer": 7
      },
      {
        "prompt": "A quadratic f(x)=ax²+bx+c has f(−2)=23, f(1)=2, and f(4)=17. Find f(6).",
        "solution": "**Enter** `[4a-2b+c,a+b+c,16a+4b+c]~[23,2,17]`, `36a+6b+c`. **Answer 47.** The fitted coefficients are a=2, b=−5 and c=5; they reproduce all three supplied values.",
        "answer": 47
      }
    ]
  },
  {
    "id": "isolation",
    "title": "Use dummy values to screen rearrangement choices",
    "trigger": "“Which equation expresses w in terms of p and q?” with plausible multiple-choice formulas involving the same variables.",
    "input": "Assign distinct legal dummy values to every variable except the target, avoiding 0, 1 and coincidences when they hide differences. Rename the target to an unused parameter if it is x or y. Put the original relation on one regression line with `~` between its two sides. Compare the fitted value with each proposed expression evaluated at the same inputs. Change the assignments for an independent check.",
    "trap": "Two wrong or right-looking choices can agree at one test point. A second trial helps screen them. Substitute the surviving formula back into the original relation and check restrictions for an exact result.",
    "skip": "For p=q+w, isolating w takes one subtraction.",
    "drills": [
      {
        "prompt": "If 4p=3w−2q, which expression equals w?",
        "solution": "**Enter** `p=2`, `q=5`, `4p~3w-2q`. Then enter `(4p-2q)/3`, `(4p+2q)/3`, `3/(4p+2q)`, `(3p+2q)/4` on separate lines. **Answer B.** w=6 at the chosen values, and 3w−2q=4p holds after substitution.",
        "choices": [
          "(4p−2q)/3",
          "(4p+2q)/3",
          "3/(4p+2q)",
          "(3p+2q)/4."
        ],
        "answer": 1
      },
      {
        "prompt": "For positive r, s and t with r≠s, a value w satisfies r(w−s)=s(w+t). Which expression gives w?",
        "solution": "**Enter** `r=5`, `s=2`, `t=3`, `r(w-s)~s(w+t)`. Then enter `(rs+st)/(r-s)`, `(rs-st)/(r-s)`, `(rs+st)/(r+s)`, `(rt+rs)/(r-s)`. Change r to 7 and s to 4 for a second trial if needed. **Answer A.** At the first inputs w=16/3 and at the second w=40/3. Substituting the formula gives (r−s)w=rs+st, with a nonzero denominator.",
        "choices": [
          "(rs+st)/(r−s)",
          "(rs−st)/(r−s)",
          "(rs+st)/(r+s)",
          "(rt+rs)/(r−s)."
        ],
        "answer": 0
      }
    ]
  }
];
