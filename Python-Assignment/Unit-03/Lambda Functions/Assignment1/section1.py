# ===== Section A: Lambda Functions =====

# Q1. Greeting Message
greet = lambda: "Welcome to Python"
print(greet())          # Welcome to Python

# Q2. Square of a Number
square = lambda n: n * n
print(square(5))        # 25
print(square(8))        # 64
print(square(0))        # 0

# Q3. Find the Smaller Number (conditional expression)
smallest = lambda a, b: a if a < b else b
print(smallest(4, 9))   # 4
print(smallest(8, 3))   # 3
print(smallest(7, 7))   # 7