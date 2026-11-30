# Q16. Passing Arguments by Keyword

def student(name, age, course):
    print(name)
    print(age)
    print(course)


student(age=18, course="B.Tech", name="Arjun")
# Arjun ,18, Btech

# Q17. Keyword Arguments in a Different Order

def calculate(a, b, c):
    return a + b * c


print(calculate(c=4, a=2, b=3))
print(calculate(b=5, c=2, a=10))
# 10,20

# Q18. Keyword Arguments with Return Values

def calculate_amount(price, quantity, discount):
    total = price * quantity
    return total - discount


amount = calculate_amount(discount=50, quantity=3, price=200)
print("Payable amount:", amount)
# 550


