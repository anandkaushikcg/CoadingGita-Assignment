# ===== Section C: map() and join() =====

# Q8. Convert a String into Uppercase
word = "hello"
print("".join(map(lambda ch: ch.upper(), word)))        # HELLO

# Q9. Add 10 to Every Number
numbers = [5, 12, 20, 7]
print(list(map(lambda n: n + 10, numbers)))             # [15, 22, 30, 17]

# Q10. Convert Numbers into Strings and Join Them
numbers = [10, 20, 30, 40]
print("-".join(map(str, numbers)))                      # 10-20-30-40

# Q11. Join Characters with a Separator
word = "CODE"
print("_".join(word))                                   # C_O_D_E

# Q12. Convert Every Word into Uppercase
words = ["apple", "banana", "mango"]
print(list(map(lambda w: w.upper(), words)))            # ['APPLE', 'BANANA', 'MANGO']

# Q13. Find the Length of Every Word
words = ["cat", "elephant", "dog", "tiger"]
print(list(map(lambda w: len(w), words)))               # [3, 8, 3, 5]