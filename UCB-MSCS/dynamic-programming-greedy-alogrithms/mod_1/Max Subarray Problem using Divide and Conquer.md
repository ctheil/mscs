-  What is it?
- Prices in stock market: price vs time,
- When would have been the best time to buy and sell to get the most profit
	- profit defind by the best time to by then sell
	- not shorting
	- Looking for I and j, where `A[j] - A[i]`
	
```
[2, 1, 0, 8, 15, 7, -1, 6]
```

- Brute force: 
```ts
const prices = [2, 1, 0, 8, 15, 7, -1, 6]
let maxProfitIdxs = [0, 1]
for (let i = 0; i < prices.length - 2; i++) {
  for (let j = i + 1; j < prices.length - 1; j++) {
    const profit = prices[j] - prices[i]
    if (Math.max(profit, prices[maxProfitIdxs[1] - maxProfitIdxs[0]]) === profit) {
      maxProfitIdxs = [i, j]
    }
  }
}
```
```python
prices = [2, 1, 0, 8, 15, 7, -1, 6]
maxProfit = 0
for i in range(len(prices) - 2):
    for j in range(i + 1, len(prices) - 1):
        profit = prices[j] - prices[i]
        if profit > maxProfit:
            maxProfit = profit

print(maxProfit)
```


- Divide And Conquer
```ts
// DIVIDE
a[i]...a[n/2] | a[n/2 +1]...a[n]
// FIND MAX SUBARRAY
```
recurse to find the max subarray of the left and right sides

```ts
function maxElement(arr, l, u) {
  let max = 0
  for (let i = l; i <= u; i++) {
    max = Math.max(max, arr[i])
  }
  return max
}
function minElement(arr, l, u) {
  let min = Infinity
  for (let i = l; i <= u; i++) {
    min = Math.min(min, arr[i])
  }
  return min
}

function getMaxSubArray(arr, l, r) {
  // BASE
  if (l === r) return 0
  else if (l === r + 1) return Math.max(arr[r] - arr[l], 0)

  // // DEVIDE
  const mid = Math.floor((l + r) / 2)
  const m1 = getMaxSubArray(arr, l, mid)
  const m2 = getMaxSubArray(arr, mid + 1, r)

  // CALC
  //
  const [minLeft, maxRight] = [minElement(arr, l, mid), maxElement(arr, mid + 1, r)]
  return Math.max(m1, m2, maxRight - minLeft)
}

const prices = [2, 1, 0, 8, 15, 7, -1, 6]
const result = getMaxSubArray(prices, 0, prices.length - 1)
console.log(result)

```

```python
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
```
