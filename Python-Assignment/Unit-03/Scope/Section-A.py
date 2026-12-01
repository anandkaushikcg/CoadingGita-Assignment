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






