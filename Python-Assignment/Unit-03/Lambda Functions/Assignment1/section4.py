# ===== Section D: filter() with lambda =====

# Q14. Filter Vowels from a String
word = "education"
print("".join(filter(lambda ch: ch in "aeiou", word)))  # euaio

# Q15. Filter Even Numbers
numbers = [11, 20, 15, 8, 7, 14, 9, 6]
print(list(filter(lambda n: n % 2 == 0, numbers)))      # [20, 8, 14, 6]

# Q16. Filter Words Starting with a Vowel
words = ["apple", "banana", "orange", "grapes", "umbrella", "kiwi"]
print(list(filter(lambda w: w[0].lower() in "aeiou", words)))  # ['apple', 'orange', 'umbrella']

# Q17. Filter Numbers Greater Than 50
numbers = [12, 75, 50, 91, 34, 60, 49]
print(list(filter(lambda n: n > 50, numbers)))          # [75, 91, 60]

# Q18. Filter Words with More Than Four Characters
words = ["pen", "apple", "book", "orange", "sun", "grapes"]
print(list(filter(lambda w: len(w) > 4, words)))        # ['apple', 'orange', 'grapes']