import temperature as temp

celsius = float(input("Enter temperature in Celsius: "))
fahrenheit = float(input("Enter temperature in Fahrenheit: "))

print()
print(f"{celsius} Celsius = {temp.celsius_to_fahrenheit(celsius):.2f} Fahrenheit")
print(f"{fahrenheit} Fahrenheit = {temp.fahrenheit_to_celsius(fahrenheit):.2f} Celsius")
