# 1. Predict the output

# def show(n):
#     if n == 0:
#         print("Stop")
#         return

#     print(n)
#     show(n - 1)
#     print(n)

# show(2)
# 2,1 stop 1,2

# 2. Find the base case

def total(n):
    if n == 0:
        return 0

    return n + total(n - 1)
# no output will came because we dont defined the value of n.

# 3. Find the bug

def count(n):
    if n == 0:
        return

    count(n + 1)
# n is not defined that's why no output will come.

# 4. Print or return?

def answer(n):
    if n == 0:
        return 0

    n + answer(n - 1)

print(answer(3))
# nothing will return the reason is (n + answer(n - 1)) is wrong


# Section B — Basic Recursive Problems

# Write countdown(n) that prints every integer from n down to 1, then prints "Done!".

# Constraint: n is a non-negative integer.

# Examples:

