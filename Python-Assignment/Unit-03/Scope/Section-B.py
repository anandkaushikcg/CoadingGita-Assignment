# Write a function named greet_student() that stores a student's name in a local variable and prints a welcome message.

# Requirements:

# Create the variable student_name inside the function.
# Print a message such as Welcome to Python, Rahul!.
# Call the function two times.
# Observe that each function call creates its own local variables

def greet_student():
    student_name="Rahul"
    print("Welcome to Python " + student_name)
greet_student()    

# Q20. Simple Calculator Using Functions
# Create four separate functions to perform addition, subtraction, multiplication, and division.

# Requirements:

# Each function must accept two numbers as parameters.
# Each function must calculate and print its result.
# Call all four functions using the same two numbers.
# Do not use a global variable to store the calculation result.


def addition(a, b):
    print("Addition:", a + b)

def subtraction(a, b):
    print("Subtraction:", a - b)

def multiplication(a, b):
    print("Multiplication:", a * b)

def division(a, b):
    if b != 0:
        print("Division:", a / b)
    else:
        print("Division by zero is not allowed.")


num1 = 20
num2 = 10

addition(num1, num2)
subtraction(num1, num2)
multiplication(num1, num2)
division(num1, num2)

# Q21. Student Marks and Result Display
# Write a function named display_result() that accepts a student's name and marks.

# Requirements:

# Store the student's name and marks in local variables or parameters.
# Calculate the percentage assuming the total marks are 100.
# Print the student's name, marks, and percentage.
# Call the function for at least three students.
# Use the same parameter names in the function; each call should work independently.


def display_result(name, marks):
    percentage = (marks / 100) * 100

    print("Student Name:", name)
    print("Marks:", marks)
    print("Percentage:", percentage, "%")
 
display_result("Rahul", 85)
display_result("Priya", 90)
display_result("Amit", 75)


# Q22. Counter Using a Global Variable
# Create a global variable named visitor_count and initialize it to 0.

# Write a function named record_visit().

# Requirements:

# Use the global keyword to update visitor_count.
# Increase the count by 1 every time the function is called.
# Print the updated visitor count.
# Call the function at least five times.
# Finally, print the total number of visitors outside the function.




