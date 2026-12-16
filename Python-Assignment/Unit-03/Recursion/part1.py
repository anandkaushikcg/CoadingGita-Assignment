# Section A — Understand Recursion

# Q1
# def show(n):
#     if n == 0:
#         print("Stop")
#         return

#     print(n)
#     show(n - 1)
#     print(n)

# show(2)
# # 2
# # 1
# # Stop
# # 1
# # 2

# Q2
# def total(n):
#     if n == 0:    # Base case
#         return 0

#     return n + total(n - 1)
# # Base case stops recursion because it checks if n==0 and if it is, it return 0 rather than calling itself once again.

# Q3
# def count(n):
#     if n == 0:
#         return

#     count(n - 1) # Error was here

# Q4
# def answer(n):
#     if n == 0:
#         return 0

#     n + answer(n - 1)

# print(answer(3))
# # It will return none as we are not returning anything so the function will return None by default

# Section B — Basic Recursive Problems

# Q5
# def countdown(n):
#     if n==0:
#         return "Done!"
#     print(n)
#     return countdown(n-1)

# print(countdown(3))

# Q6
# def count_up(n):
#     if n==0:
#         return
#     count_up(n-1)
#     print(n)

# count_up(7)

# Q7
# def sum_to(n):
#     if n==0:
#         return 0
#     return n+sum_to(n-1)

# print(sum_to(6))

# Q8
# def factorial(n):
#     if n==0:
#         return 1
#     return n*factorial(n-1)

# print(factorial(6))

# Q9
# def digit_sum(n):
#     if n==0:
#         return 0
#     digit = n%10
#     return digit + digit_sum(n//10)

# print(digit_sum(394))

# Q10
# def power(base, exponent):
#     if exponent==0:
#         return 1
    
#     return base*power(base,exponent-1)

# print(power(2,7))

# Q11
# def count_digits(n):
#     if n==0:
#         return 0
#     return 1+count_digits(n//10)

# print(count_digits(343448))

# Section C — Apply and Analyze

# Q12
# def reverse_text(text):
#     if text == "":
#         return ""

#     return text[-1] + reverse_text(text[:-1])

# print(reverse_text("Hello!"))

# Q13
# def fibonacci(n):
#     if n==0:
#         return 0
#     if n==1:
#         return 1
#     return fibonacci(n-1)+fibonacci(n-2)

# print(fibonacci(7))

# Q14
# max = 0
# def max_digit(n):
#     global max
#     if n==0:
#         return max
#     if (n%10>max):
#         max = n%10
#     return max_digit(n//10)

# print(max_digit(483))

# Q15
# def mystery(n):
#     if n <= 1:
#         return n

#     return mystery(n - 1) + mystery(n - 2)

# # 3
# # This follows fibonacci rule 

# Section D — Edge Cases and Debugging

# Q16
# def factorial(n):
#     if n == 0:
#         return 1

#     return n * factorial(n - 1)

# Q17
# def stop_at_zero(n):
#     if n == 0:
#         return
#     print(n)
#     stop_at_zero(n-1)

# Q18
# If a recursive call makes too many nested calls, it may exceed pythons max recursion depth and will give a RecursionError. Function is useful in larger counting tasks as it does not makes new calls on every iterations and avoids Python's max recursion depth.

