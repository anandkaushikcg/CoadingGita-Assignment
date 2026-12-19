# ===== Python Assignment: Lambda Functions (no def used) =====

# 1. Add Two Numbers
add = lambda a, b: a + b
print(add(10, 20))                          # 30

# 2. Find the Square
square = lambda n: n ** 2
print(square(6))                            # 36

# 3. Find the Cube
cube = lambda n: n ** 3
print(cube(3))                              # 27

# 4. Check Even or Odd
even_odd = lambda n: "Even" if n % 2 == 0 else "Odd"
print(even_odd(7))                          # Odd

# 5. Find the Greater Number
greater = lambda a, b: a if a > b else b
print(greater(45, 32))                      # 45

# 6. Convert Celsius to Fahrenheit
to_fahrenheit = lambda c: (c * 9 / 5) + 32
print(to_fahrenheit(25))                    # 77.0

# 7. Calculate the Length of a String
str_length = lambda s: len(s)
print(str_length("Python"))                 # 6

# 8. Convert a String to Uppercase
to_upper = lambda s: s.upper()
print(to_upper("hello world"))              # HELLO WORLD

# 9. Find the Last Character
last_char = lambda s: s[-1]
print(last_char("Coding"))                  # g

# 10. Calculate the Final Price
final_price = lambda price, discount: price - (price * discount / 100)
print(final_price(1000, 10))                # 900.0


# ===== Bonus Practice: same lambdas with different values =====
print("--- Bonus ---")
print(add(-5, 12))                          # 7
print(square(-4))                           # 16
print(cube(-2))                             # -8
print(even_odd(0))                          # Even
print(greater(7, 7))                        # 7
print(to_fahrenheit(0))                     # 32.0
print(to_fahrenheit(-40))                   # -40.0
print(str_length(""))                       # 0
print(to_upper("Already UPPER 123"))        # ALREADY UPPER 123
print(last_char("A"))                       # A
print(final_price(250, 0))                  # 250.0
print(final_price(800, 25))                 # 600.0