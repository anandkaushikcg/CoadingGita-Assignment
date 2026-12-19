from number_tools import basic, advanced

number = int(input("Enter a number: "))

print()
print("Even:", basic.is_even(number))
print("Odd:", basic.is_odd(number))
print("Square:", basic.find_square(number))
print("Factorial:", advanced.find_factorial(number))
print("Prime:", advanced.is_prime(number))
