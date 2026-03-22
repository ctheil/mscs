
**Asymptotically:** *Mathematics* In the way that the graph of a function approaches an *asymptote*, a string line representing the limit of the function as one of its variables grows to infinity. 

**Recurrence** is an equation that describes a function in terms of its values on other, typically smaller, arguments.

## Matrix Multiplication
### Multiplying square matrices
**looping:** 
```python
def mul(a, b, c, n):
    for i in range(n):
        for j in range(n):
            for k in range(n):
                c[i][j] = c[i][j] + a[i][k] * b[k][j]
```


**Recursing**: 

