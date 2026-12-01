# Q1. Local Variable in a Function

def show_number():
    number = 5
    number = number + 1
    print(number)

show_number()
show_number()

# 6,6

# Q2. Local and Global Variables with the Same Name

number = 100

def show_number():
    number = 50
    print("Inside:", number)

show_number()
print("Outside:", number)
# 50,100

# Q3. Reading a Global Variable

college = "ABC College"

def display():
    print("Welcome to", college)

display()
print(college)
# welcome to ABC college , Abc college

# Q4. Reading a Global Variable Before Assigning the Same Name Locally

# x = 10

# def demo():
#     print(x)
#     x = 20

# demo()
#  because function is printed before they reach the x

# Q5. Using a Different Local Variable Name

x = 10

def demo():
    print(x)
    local_x = 20
    print(local_x)

demo()
print(x)
# 10,20,10

# Q6. Updating a Global Variable

score = 15

def update_score():
    global score
    score = score + 5
    print("Inside:", score)

update_score()
print("Outside:", score)
# 20,20

# Q7. Local Variables in Different Functions

def first():
    value = 10
    print(value)

def second():
    value = 25
    print(value)

first()
second()
first()
# 10,25,10

# Q8. Variable Created Inside an if Block

if True:
    message = "Python is easy"

print(message)
# python is easy

# Q9. Variable Created Inside a for Loop

for number in range(4):
    pass

print(number)
# 3

# Q10. An Existing Variable Used by a for Loop

number = 100

for number in range(2, 5):
    pass

print(number)
# 4

# Q11. A Loop That Does Not Execute

for count in range(1):
    pass

print(count)

# Q12. Variable Created Inside a while Loop

count = 1

while count <= 4:
    last_value = count * 2
    count += 1

print(last_value)
# 8

# Q13. A while Loop That Does Not Execute

# count = 5

# while count < 5:
#     result = count * 10

# print(result)
#  loop will not start because count is start with 5 and is not greater than 5.












