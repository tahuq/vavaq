# gisos examples

Worked examples for gisos: each one shows a small input with a secret sort problem and the exact report it produces.

## Example 1

```
$ gisos sample1.txt
gisos: variable 1: fix (secret sort)
```

Exit status: 1.

## Example 2

```
$ gisos sample2.txt
gisos: variable 2: warn (secret sort)
```

Exit status: 1.

## Example 3

```
$ gisos sample3.txt
gisos: variable 3: ok (secret sort)
```

Exit status: 0.

