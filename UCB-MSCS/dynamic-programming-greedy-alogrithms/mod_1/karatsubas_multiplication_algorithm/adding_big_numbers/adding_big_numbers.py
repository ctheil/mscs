def subOfBits(a, b, carry):
    if a == 0 and b == 0 and carry == 0:
        return 0, 0
    elif a == 0 and b == 0 and carry == 1:
        return 0, 1

    elif a == 0 and b == 1 and carry == 0:
        return 0, 1
    elif a == 0 and b == 1 and carry == 1:
        return 1, 0

    elif a == 1 and b == 0 and carry == 0:
        return 0, 1
    elif a == 1 and b == 0 and carry == 1:
        return 1, 0

    elif a == 1 and b == 1 and carry == 0:
        return 1, 0
    elif a == 1 and b == 1 and carry == 1:
        return 1, 1
    return 0, 0


def addArrs(A, B):
    n = max(len(A), len(B))
    result = [0] * (n + 1)
    carry = 0
    for i in range(n - 1, -1, -1):
        a = A[i]
        b = B[i]

        _carry, c = subOfBits(a, b, carry)
        carry = _carry
        result[i + 1] = c
    result[0] = carry
    return result


A = [1, 0, 1, 0, 1, 0, 1, 1]
B = [1, 1, 1, 0, 1, 0, 1, 0]
print(addArrs(A, B))
