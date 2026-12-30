# wijok examples

Worked examples for wijok: each one shows a small input with a redirect audit problem and the exact report it produces.

## Example 1

```
$ wijok sample1.txt
wijok: request 1: ok (redirect audit)
```

Exit status: 0.

## Example 2

```
$ wijok sample2.txt
wijok: request 2: fix (redirect audit)
```

Exit status: 1.

## Example 3

```
$ wijok sample3.txt
wijok: request 3: warn (redirect audit)
```

Exit status: 1.

