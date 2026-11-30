# Q19. Positional Arguments with a Default Parameter

def order(item, quantity=1, price=100):
    return quantity * price


print(order("Pen"))
print(order("Notebook", 3))
print(order("Bag", 2, 500))
# 100,300,1000

# Q20. Positional and Keyword Arguments Together

def introduce(name, age, city):
    print(name, "is", age, "years old and lives in", city)


introduce("Rahul", city="Ahmedabad", age=19)

# Rahul is 19 years old and lives in Ahmedabad
