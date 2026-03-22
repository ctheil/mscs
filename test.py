prices = [2, 1, 0, 8, 15, 7, -1, 6]
# maxProfit = 0
# for i in range(len(prices) - 2):
#     for j in range(i + 1, len(prices) - 1):
#         print(i, j)
#         profit = prices[j] - prices[i]
#         if profit > maxProfit:
#             maxProfit = profit
#
# print(maxProfit)

# recurse


def minElement(A, l, u):
    m = float("inf")
    for i in range(l, u):
        m = min(A[i], m)
    return m


def maxElement(A, l, u):
    m = 0
    for i in range(l, u):
        m = max(A[i], m)
    return m


def maxSubarray(A, l, u):
    if l == u:
        return 0
    elif l == u + 1:
        return max(A[u] - A[l], 0)

    m = (l + u) // 2
    m1 = maxSubarray(A, l, m)
    m2 = maxSubarray(A, m + 1, u)
    x1 = minElement(A, l, m)
    y1 = maxElement(A, m + 1, u)

    return max(m1, m2, y1 - x1)


print(maxSubarray(prices, 0, len(prices) - 1))
