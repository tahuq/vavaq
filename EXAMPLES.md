# dahup examples

Worked examples for dahup: each one shows a small input with a trace watch problem and the exact report it produces.

## Example 1

```
$ dahup sample1.txt
dahup: line 1: ok (trace watch)
```

Exit status: 0.

## Example 2

```
$ dahup sample2.txt
dahup: line 2: warn (trace watch)
```

Exit status: 1.

## Example 3

```
$ dahup sample3.txt
dahup: line 3: fix (trace watch)
```

Exit status: 1.

