const projects = [
{slug:"quadratic", icon:"calculator",name:"Quadratic solver",level:"Beginner", modules:[0,1,3],
desc:"Use the discriminant to find the real roots of a quadratic equation.",
task:"Write roots(a, b, c) for nonzero a. Return a sorted list of distinct real roots. Use an empty list for no real roots. The tests include a negative leading coefficient.",
steps:[["b² − 4ac","Discriminant","Calculate the discriminant before attempting a square root."],["d < 0?","Check the sign","Return an empty list when the discriminant is negative. Handle zero as one distinct root."],["±√d","Find both roots","Divide each complete numerator by 2a. Sort the roots so that their order is predictable."]],
mistakes:[["Missing brackets","Divide the whole numerator by (2*a)."],["Negative a","The minus sign alone does not tell you which root is smaller."],["Duplicate root","When d is zero, return exactly one number."]],
code:`def roots(a, b, c):
    # Find the discriminant and check its sign
    return []

print(roots(1, -5, 6))`,tests:[["roots(1, -5, 6)",[2,3]],["roots(1, 2, 1)",[-1]],["roots(1, 0, 1)",[]],["roots(-2, 1, 1)",[-0.5,1]]],
solution:`def roots(a, b, c):
    d = b*b - 4*a*c
    if d < 0:
        return []
    if d == 0:
        return [-b / (2*a)]
    return sorted([(-b - d**0.5)/(2*a), (-b + d**0.5)/(2*a)])

print(roots(1, -5, 6))`},
{slug:"chemistry",icon:"atom",name:"Alkane formula builder",level:"Beginner",modules:[0,1,3],
desc:"Convert a carbon count into a molecular formula for an open-chain alkane.",
task:"Write alkane(n) for integer inputs. Return the condensed molecular formula as text. Omit the subscript 1 in methane and return None for n below 1.",
steps:[["n ≥ 1","Validate","Reject counts below one before building the string."],["2n + 2","Hydrogens","An acyclic saturated hydrocarbon with n carbons has 2n + 2 hydrogens."],["C₃H₈","Format","Use plain digits in the returned string. For propane, return C3H8."]],
mistakes:[["Invisible subscript","Methane is written CH4."],["Wrong family","This rule does not apply to rings or double bonds."],["Missing return","Printing a string does not return it to the caller."]],
code:`def alkane(n):
    # Check n, then calculate the hydrogen count
    return None

print(alkane(3))`,tests:[["alkane(1)","CH4"],["alkane(3)","C3H8"],["alkane(10)","C10H22"],["alkane(0)",null]],
solution:`def alkane(n):
    if n < 1:
        return None
    carbon = "" if n == 1 else str(n)
    return f"C{carbon}H{2*n+2}"

print(alkane(3))`},
{slug:"integral",icon:"chart-line",name:"Numerical integration",level:"Intermediate",modules:[1,3,7],
desc:"Approximate the signed area under a curve with trapezoids.",
task:"Implement area(f, a, b, n) using n equal intervals, where n is positive. Call the supplied function f at each endpoint. Preserve the sign when the limits are reversed.",
steps:[["(b − a)/n","Find width","Set h to the signed interval width."],["f(x) + f(x+h)","Pair heights","At the start of each strip, average the heights at its two endpoints."],["Σ h × mean","Accumulate","Add the signed trapezoid areas into a running total."]],
mistakes:[["Extra strip","Use exactly n strips."],["Missing half","Use the average of the heights."],["Hard-coded curve","Call f so the integrator works on more than x²."]],
code:`def area(f, a, b, n):
    h = (b-a)/n
    total = 0
    # Add n trapezoids here
    return total

print(area(lambda x: x**2, 0, 1, 4))`,tests:[["area(lambda x: x**2, 0, 1, 4)",0.34375],["area(lambda x: 3, 1, 5, 2)",12],["area(lambda x: x, 3, 0, 5)",-4.5],["area(lambda x: x+1, -2, 0, 10)",0]],
solution:`def area(f, a, b, n):
    h = (b-a)/n
    total = 0
    for i in range(n):
        x = a + i*h
        total += h * (f(x) + f(x+h)) / 2
    return total

print(area(lambda x: x**2, 0, 1, 4))`},
{slug:"forecast",icon:"chart-no-axes-combined",name:"Rainfall backtest",level:"Intermediate",modules:[2,3,11],
desc:"Test a moving average on unseen days and measure forecast errors.",
task:"Implement mae(values, k) with 1 ≤ k < len(values). For each day starting at index k, predict its value with the mean of the previous k observations. Return the mean absolute error across all predictions.",
steps:[["i ≥ k","Pick a day","The first k observations serve as history."],["[i-k : i]","Forecast","Calculate the mean of the previous k days. Exclude day i."],["mean(errors)","Evaluate","Take absolute differences before averaging."]],
mistakes:[["Data leakage","Never use the current day to predict itself."],["Wrong divisor","There are len(values) − k forecasts."],["Cancellation","Use abs before summing the errors."]],
code:`def mae(values, k):
    errors = []
    # Predict each day from earlier observations
    return None

print(mae([1, 3, 5, 9], 2))`,tests:[["mae([1, 3, 5, 9], 2)",4],["mae([4, 4, 4], 1)",0],["mae([3, 1, 3], 1)",2],["mae([1,2,3,6], 3)",4]],
solution:`def mae(values, k):
    errors = []
    for i in range(k, len(values)):
        prediction = sum(values[i-k:i])/k
        errors.append(abs(prediction - values[i]))
    return sum(errors)/len(errors)

print(mae([1, 3, 5, 9], 2))`},
{slug:"train",icon:"brain-circuit",name:"Train a tiny model",level:"Advanced",modules:[11,12],
desc:"Learn the slope of a line from samples using gradient descent.",
task:"Implement fit(xs, ys, rate, steps). Start at w = 0. The model predicts w*x with no intercept. For each step, compute the derivative of mean squared error using all samples, update w once and finally return w. Inputs are equally sized, nonempty lists.",
steps:[["p = wx","Predict","Compute each prediction using the current w."],["2x(p − y)","Differentiate","Average these per-sample gradients across the whole batch."],["w − ηg","Update","Subtract rate times the mean gradient, then repeat for the chosen step count."]],
mistakes:[["Wrong direction","Subtract the derivative to reduce loss."],["Updating too soon","Use the same w for every point within a step."],["Extra factor","Divide by the number of samples exactly once."]],
code:`def fit(xs, ys, rate, steps):
    w = 0.0
    # Repeat the full batch update
    return w

print(fit([1,2], [3,6], 0.1, 2))`,tests:[["fit([1,2], [3,6], 0.1, 2)",2.25],["fit([1], [5], 0.5, 1)",5],["fit([2], [-4], 0.1, 1)",-1.6],["fit([1], [2], 0.2, 0)",0]],
solution:`def fit(xs, ys, rate, steps):
    w = 0.0
    for _ in range(steps):
        grad = sum(2*x*(w*x-y) for x,y in zip(xs,ys)) / len(xs)
        w -= rate * grad
    return w

print(fit([1,2], [3,6], 0.1, 2))`},
{slug:"robot",icon:"bot",name:"Robot route planner",level:"Advanced",modules:[2,7,13],
desc:"Find the shortest route through a grid while avoiding obstacles.",
task:"Write moves(grid) to count the fewest horizontal or vertical steps from top left to bottom right. Cells are 0 for free and 1 for blocked. Return −1 if there is no route. Assume a nonempty rectangular grid.",
steps:[["(0, 0)","Start","Check both endpoints first. Begin at distance zero."],["Queue","Explore","Use breadth-first search and mark a free neighbour seen when you add it to the queue."],["Goal or −1","Finish","Return the distance at the goal. An empty queue without a goal means no path."]],
mistakes:[["Walking through walls","Check that every candidate cell is free."],["Infinite cycles","Use a set to remember visited positions."],["Counting cells","The starting cell costs zero moves."]],
code:`from collections import deque

def moves(grid):
    # Build a queue and explore free neighbours
    return -1

print(moves([[0,1],[0,0]]))`,tests:[["moves([[0,1],[0,0]])",2],["moves([[0,1],[1,0]])",-1],["moves([[0]])",0],["moves([[1,0]])",-1],["moves([[0,0,0],[1,1,0]])",3]],
solution:`from collections import deque

def moves(grid):
    h, w = len(grid), len(grid[0])
    if grid[0][0] or grid[-1][-1]:
        return -1
    q = deque([(0,0,0)])
    seen = {(0,0)}
    while q:
        r,c,d = q.popleft()
        if (r,c) == (h-1,w-1):
            return d
        for y,x in [(r+1,c),(r-1,c),(r,c+1),(r,c-1)]:
            if 0 <= y < h and 0 <= x < w and not grid[y][x] and (y,x) not in seen:
                seen.add((y,x))
                q.append((y,x,d+1))
    return -1

print(moves([[0,1],[0,0]]))`}
];
