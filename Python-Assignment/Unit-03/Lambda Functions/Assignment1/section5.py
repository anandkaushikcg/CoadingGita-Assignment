# ===== Section E: Combining filter(), map() and join() =====

# Q19. Filter and Join Numbers
numbers = [5, 12, 8, 25, 10, 31, 7, 16]
greater = filter(lambda n: n > 10, numbers)   # 1. select numbers greater than 10
as_text = map(str, greater)                   # 2. convert them to strings
print(",".join(as_text))                      # 3. join -> 12,25,31,16

# Q20. Convert Only Even Numbers into Strings
numbers = [3, 8, 11, 14, 5, 20, 7, 22]
evens = filter(lambda n: n % 2 == 0, numbers) # 1. select even numbers
as_text = map(str, evens)                     # 2. convert them to strings
print("-".join(as_text))                      # 3. join -> 8-14-20-22