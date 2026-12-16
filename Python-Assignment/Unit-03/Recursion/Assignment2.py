# Q1
# def sum_of_even_position(num):
#     if num==0:
#         return 0
#     digit = num%10
#     if len(str(num))%2!=0:
#         return digit+sum_of_even_position(num//10)
#     return sum_of_even_position(num//10)

# print(sum_of_even_position(583246))

# Q2
# def revers(num):
#     if num==0:
#         return 0
#     digit = num%10
#     print(digit,end="")
#     return revers(num//10)

# revers(4872)

# Q3
# def palindrome(str):
#     if len(str)<=1:
#         return True
#     if str[0]!=str[len(str)-1]:
#         return False
#     return palindrome(str[1:len(str)-1])

# print(palindrome("10201"))
# print(palindrome("level"))
# print(palindrome("Hello"))

# Q4
# def counter(str, chr):
#     if len(str)==0:
#         return 0
#     if str[0]==chr:
#         return 1+counter(str[1:len(str)],chr)
#     return counter(str[1:],chr)

# print(counter("programming", chr="m"))

# Q5
# def gcd(a, b):
#     if b==0:
#         return a
#     return gcd(b, a%b)

# print(gcd(13, 7))
# print(gcd(18, 48))

# Q6
# def prime(num,i=None):
#     if num<=1:
#         return "not prime"
#     if i==None:
#         i=num-1
#     if i==1:
#         return "prime"
#     if num%i==0:
#         return "not prime"
#     return prime(num,i-1)

# print(prime(17))

# Q7
# def rem(str,chr):
#     if len(str)==0:
#         return
#     if str[0]==chr:
#         return rem(str[1:],chr)
#     else:
#         print(str[0],end="")
#         return rem(str[1:],chr)

# rem("mississippi", "s")

# Q8
# def binary(num):
#     if num==0:
#         return ""
#     dig = str(num%2)
#     return binary(num//2)+dig

# print(binary(13))

# Q9
# def only_nums(string):
#     if string=="":
#         return True
#     try:
#         int(string[0])
#     except ValueError:
#         return False
#     return only_nums(string[1:])

# print(only_nums("498"))
# print(only_nums("4359j392"))

# Q10
# def digital_root(num):
#     if num<10:
#         return num
#     dig = num%10
#     later = dig+digital_root(num//10)
    
#     return digital_root(later)

# print(digital_root(9875))