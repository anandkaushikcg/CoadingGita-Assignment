# Q6. Calling a Function More Than Once

def get_price(price, quantity):
    return price * quantity


bill_1 = get_price(50, 3)
bill_2 = get_price(20, 4)

print("Bill 1:", bill_1)
print("Bill 2:", bill_2)
print("Total:", bill_1 + bill_2)

# 150,80,230

# Q7. Function Call Inside Another Function Call

def add(a, b):
    return a + b


def double(number):
    return number * 2


answer = double(add(5, 3))
print(answer)

# 16

# Q8. Returning Two Calculated Values

def rectangle(length, breadth):
    area = length * breadth
    perimeter = 2 * (length + breadth)
    return area, perimeter


a, p = rectangle(6, 4)

print("Area:", a)
print("Perimeter:", p)
# 24,20

# Q9. Using the Same Returned Value Twice

def get_discount(price):
    return price * 10 / 100


discount = get_discount(500)
final_price = 500 - discount

print("Discount:", discount)
print("Final price:", final_price)
print("Double discount:", discount * 2)

#  50,450,100

# Q10. Difference Between Print and Return

def first_function(number):
    print(number * 2)


def second_function(number):
    return number * 2


result_1 = first_function(6)
result_2 = second_function(6)

print("First result:", result_1)
print("Second result:", result_2)

# 12,none,12