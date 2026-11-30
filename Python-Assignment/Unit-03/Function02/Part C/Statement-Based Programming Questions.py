# Q31. Shopping Bill Calculator
# Problem statement

# A shop needs to calculate the total price of purchased items. Create a function named calculate_bill(price, quantity) that accepts the price of one item and the purchased quantity.

def calculate_bill(price, quantity):
    bill_amount = price * quantity
    return bill_amount

price = int(input("Enter price: "))
quantity = int(input("Enter quantity: "))

bill_amount = calculate_bill(price, quantity)

print("Total Bill =", bill_amount)

def convert_time(total_minutes):
    hours = total_minutes // 60
    minutes = total_minutes % 60
    return hours, minutes

total_minutes = int(input("Enter total minutes: "))

hours, minutes = convert_time(total_minutes)

print("Hours =", hours)
print("Minutes =", minutes)