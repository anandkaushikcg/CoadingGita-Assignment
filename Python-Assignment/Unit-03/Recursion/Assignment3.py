# Q1
# def msg_printer(msg,n):
#     if n==0:
#         return ""
#     print(msg)
#     msg_printer(msg,n-1)

# msg_printer("Hello",3)

# Q2
# def even_printer(n):
#     if n<2:
#         return
#     even_printer(n-1)
#     if n%2==0:
#         print(n,end=" ")

# even_printer(17)

# Q3
# def odd_sum(n):
#     if n==0:
#         return 0
#     if n%2==1:
#         return n+odd_sum(n-1)
#     return odd_sum(n-1)

# print(odd_sum(7))

# Q4
# def digit_counter(num,tar):
#     if num==0:
#         return 0
#     dig = num%10
#     if dig==tar:
#         return 1+digit_counter(num//10,tar)
#     return digit_counter(num//10,tar)

# print(digit_counter(5252525, 5))

# Q5
# def product(num):
#     if num==0:
#         return 1
#     dig = num%10
#     return dig*product(num//10)

# print(product(234))

# Q6
# def first_digit(num):
#     if num < 10:
#         return num
#     return first_digit(num//10)

# print(first_digit(5837))

# Q7
# def contains(number, target):
#     if number == 0:
#         return False
#     if number % 10 == target:
#         return True
#     return contains(number//10, target)

# print(contains(4826, 8))

# Q8
# def length(str):
#     if str=="":
#         return 0
#     return 1+length(str[1:])

# print(length("coding"))

# Q9
# def count_vowels(str):
#     if str == "":
#         return 0
#     if str[0] in "aeiou":
#         return 1 + count_vowels(str[1:])
#     return count_vowels(str[1:])

# print(count_vowels("education"))

# Q10
# def palindrome(str):
#     if len(str)<=1:
#         return True
#     if str[0]!=str[len(str)-1]:
#         return False
#     return palindrome(str[1:len(str)-1])

# print(palindrome("10201"))
# print(palindrome("level"))
# print(palindrome("Hello"))