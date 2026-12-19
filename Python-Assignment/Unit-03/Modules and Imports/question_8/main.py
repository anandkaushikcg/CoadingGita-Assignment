from utilities import calculator

first = int(input("Enter first number: "))
second = int(input("Enter second number: "))

print()
print("Addition:", calculator.add(first, second))
print("Subtraction:", calculator.subtract(first, second))
print("Multiplication:", calculator.multiply(first, second))
print("Division:", calculator.divide(first, second))
