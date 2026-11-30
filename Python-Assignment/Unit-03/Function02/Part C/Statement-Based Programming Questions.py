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