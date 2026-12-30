# jemit examples

Worked examples for jemit: each one shows a small input with a redirect count problem and the exact report it produces.

## Example 1

```
$ jemit sample1.txt
jemit: request 1: ok (redirect count)
```

Exit status: 0.

## Example 2

```
$ jemit sample2.txt
jemit: request 2: warn (redirect count)
```

Exit status: 1.

## Example 3

```
$ jemit sample3.txt
jemit: request 3: fix (redirect count)
```

Exit status: 1.

