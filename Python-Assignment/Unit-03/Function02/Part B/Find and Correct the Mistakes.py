# Q21. Input Values Are Strings

# def calculate_sum(a, b):
#     return a + b

# num_1 = input("Enter first number: ")
# num_2 = input("Enter second number: ")

# result = calculate_sum(num_1, num_2)
# print("Sum:", result)

def calculate_sum(a, b):
    return a + b

num_1 = int(input("Enter first number: "))
num_2 = int(input("Enter second number: "))

result = calculate_sum(num_1, num_2)
print("Sum:", result)

# Q22. Missing Function Argument

def calculate_total(price, quantity):
    return price * quantity

total = calculate_total(50,4)
print("Total:", total)

# Q23. Returning a Value vs Displaying a Value

def calculate_square(number):
    return(number * number)

result = calculate_square(6,)
print("Square:", result)


# Q24. Wrong Default Argument Placement

def calculate_price( price,quantity=1):
    return price * quantity

print(calculate_price(100))
print(calculate_price(100, 3))

# Q25. Incorrect Keyword Argument Name

def calculate_total(price, quantity):
    return price * quantity

result = calculate_total(price=80, quantity=5)
print("Total:", result)

# Q26. Positional Argument After a Keyword Argument

def display_student(age ,name,  course):
    print("Name:", name)
    print("Age:", age)
    print("Course:", course)

display_student(19,name="Riya",  course="B.Tech")

# Q27. Incorrect Default Value Calculation

def calculate_bill(amount, tax=5):
    tax_amount = amount * tax / 100
    return amount + tax_amount

print("Bill:", calculate_bill(1000))


# Q28. Incorrect Order of Positional Arguments

def calculate_final_price(price, discount):
    discount_amount = price * discount / 100
    return price - discount_amount

price = 1000
discount = 10

result = calculate_final_price(price, discount)
print("Final price:", result)

# Q29. Incorrectly Combining Default and Keyword Arguments

def calculate_delivery(delivery_charge,amount ):
    return amount + delivery_charge

total = calculate_delivery(60,amount=500 )
print("Final amount:", total)

# Q30. Multiple Returned Values Assigned Incorrectly

def calculate_marks(mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    average = total / 3
    return total, average

total, average = calculate_marks(70, 80, 90)

print("Total:", total)
print("Average:", average)











