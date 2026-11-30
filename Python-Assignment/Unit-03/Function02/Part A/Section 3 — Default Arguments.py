# Q11. Using a Default Argument

def greet(name, message="Welcome"):
    print(message, name)


greet("Rohan")
greet("Meera", "Good Morning")

# welcome Rohan
#  Good morning Meera

# Q12. Default Value Is Used Only When an Argument Is Not Supplied

def calculate_bill(units, rate=5):
    return units * rate


print(calculate_bill(10))
print(calculate_bill(10, 8))
print(calculate_bill(5))
# 50,80,25

# Q13. Multiple Default Parameters

def calculate_salary(basic, bonus=1000, deduction=500):
    return basic + bonus - deduction


print(calculate_salary(20000))
print(calculate_salary(20000, 3000))
print(calculate_salary(20000, 3000, 1000))
# 20500,22500,22500


# Q14. Default Parameter and Returned Value

def calculate_total(price, quantity=2):
    total = price * quantity
    return total


amount = calculate_total(150)
print(amount)

amount = calculate_total(150, 4)
print(amount)
# 300,600

# Q15. Default Parameters with a String

def make_message(name, course="Python", institute="ABC College"):
    return name + " is learning " + course + " at " + institute


print(make_message("Asha"))
print(make_message("Kabir", "Java"))
print(make_message("Neha", "C++", "XYZ Institute"))
# Ashs is learning Python at abc institute
# kabir is learning java at abc institute
# neha is learning c++ at xyz institute





