def mul(a, b, c, n):
    for i in range(n):
        for j in range(n):
            for k in range(n):
                c[i][j] = c[i][j] + a[i][k] * b[k][j]


def recurse_mul(a, b, c, n):
    if n == 1:
        return
