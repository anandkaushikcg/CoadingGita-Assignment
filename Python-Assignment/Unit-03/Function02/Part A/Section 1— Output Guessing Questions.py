# Q1. Function Call with Two Arguments

def show_details(name, age):
    print("Name:", name)
    print("Age:", age)


show_details("Riya", 19)
show_details("Aman", 20)

# output  Name: Riya
# Age: 19
# Name: Aman , Age:20

# Q2. Returning a Value

def calculate_sum(a, b):
    return a + b


answer = calculate_sum(12, 8)
print("Answer:", answer)
print(calculate_sum(5, 7))

# Answer: 20, 
# 12

# Q3. Return Does Not Mean Print

def multiply(a, b):
    result = a * b
    return result


multiply(4, 5)
print("Function completed")

# 20 
#  function completed


# Q5. Returning Multiple Values

def calculate(number):
    return number + 5, number * 2


first, second = calculate(10)

print(first)
print(second)
print(first + second)

# 15,20,35



