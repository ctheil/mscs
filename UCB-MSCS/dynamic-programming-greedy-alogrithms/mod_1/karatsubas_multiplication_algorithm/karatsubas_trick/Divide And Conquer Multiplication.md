```python
# assume n is a power of 2
a = [1, 0, 0, ..., 1] <- n
b = [1, 0, 1, ..., 1] <- n

compute a * b
```

```python
		 n/2
a = [,,,,,|,,,,,,]
      a1     a2
b = [,,,,,|,,,,,,]
      b1     b2
```


$$
[a] = 2^\frac{n}{2} * [a_{1}] + [a_{2}]
$$
$$
[b] = 2^\frac{n}{2} * [b_{1}] + [b_{2}]
$$

$$
[a] * [b] = 2^n[a_{1}]*[b_{1}] + 2^\frac{n}{2}[[a_{1}][b_{2}] + [a_{2}][b_{1}]] + [a_{2}][b_{2}]
$$
```python
def multiply(a, b): 
  if (len(a) == len(b) == 1): 
    one_bit_multiply
  split a into a1, a2 -> n/2
  split b into b1, b2 -> n/2
  # do all the multiply steps above
  r1 = multiply(a1, b1)
  r2 = multiply(a1, b2)
  r3 = multiply(a2, b1)
  r4 = multiply(a2, b2)
  # padding (applying the squares to the arrs)
  r1 = pad(r1, n) # 2^n
  r4 = add(r2, r3) # 
  r5 = pad(r4, n/2)
  add(r1, r4, r5)
```
Carrys out the big expression in different steps-
- if n > 1
	- 4 `n/2` bit multiply (steps r1 - r4)
	- 1 n bit pad
	- 1 n/2 bit pad
	- 1 n bit addition
	- 2 2n bit addition
- if n = 1
	- base case `0(1)`

### Recurrence: 

```python
	   O(n)        n = 1
T(n) = 4T(n/2)+O(n) n > 1
T(n) = O(n^2)
```

## Karatsuba's Trick
```python
r1 = [a1][b1]
r4 = [a2][b2]
r = ([a1][a2])([b1][b2])
r3 = r - (r1 + r2)
```

### Recurrence: 

```python
	   O(n)        n = 1
T(n) = 2T(n/2)+O(n) n > 1
T(n) = O(n^1.54)
Asympotitically faster than grade school
n^1.54 === (log3base2)
```