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


def add(A, B):
    if len(A) != len(B):
        [shorter, longer] = [A, B] if len(A) < len(B) else [B, A]
        shorter = [*([0] * (len(longer) - len(shorter))), *shorter]
        if len(A) < len(B):
            A = shorter
        else:
            B = shorter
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


def mul(a, b):
    [m1, m2] = [a, b] if len(a) > len(b) else [b, a]
    product = []
    for i in range(len(m2) - 1, -1, -1):
        _product = []
        pad = [0] * (len(m2) - 1 - i)
        _product = pad
        for j in range(len(m1) - 1, -1, -1):
            _product.append(m1[j] * m2[i])
        _product.reverse()
        product.append(_product)

    sum = product.pop()
    while len(product):
        sum = add(sum, product.pop())
    return sum


A = [1, 1, 1, 0, 1]
B = [1, 0, 0, 1]

product = mul(A, B)
print(product)
