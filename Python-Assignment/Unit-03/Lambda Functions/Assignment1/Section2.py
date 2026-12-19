# ===== Section B: Sorting with sorted() =====

# Q4. Sort Numbers in Ascending Order
numbers = [8, 3, 6, 1, 9, 2]
print(sorted(numbers))                       # [1, 2, 3, 6, 8, 9]

# Q5. Sort Characters of a String
word = "banana"
print(sorted(word))                          # ['a', 'a', 'a', 'b', 'n', 'n']

# Q6. Sort Numbers by Their Last Digit
numbers = [42, 15, 31, 28, 53, 14]
print(sorted(numbers, key=lambda n: n % 10)) # [31, 42, 53, 14, 15, 28]

# Q7. Sort Words by Their Length (sorted() is stable, so equal lengths keep original order)
words = ["elephant", "cat", "tiger", "ox", "lion"]
print(sorted(words, key=lambda w: len(w)))   # ['ox', 'cat', 'lion', 'tiger', 'elephant']