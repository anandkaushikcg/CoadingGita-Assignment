def calculate_total(m1, m2, m3):
    return m1 + m2 + m3


def calculate_percentage(total):
    # each subject is out of 100, so the maximum total is 300
    return round(total / 3, 2)


def check_pass(m1, m2, m3):
    if m1 >= 33 and m2 >= 33 and m3 >= 33:
        return "Pass"
    return "Fail"
