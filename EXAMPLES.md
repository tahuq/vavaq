# wudah examples

Worked examples for wudah: each one shows a small input with a cookie guard problem and the exact report it produces.

## Example 1

```
$ wudah sample1.txt
wudah: request 1: ok (cookie guard)
```

Exit status: 0.

## Example 2

```
$ wudah sample2.txt
wudah: request 2: warn (cookie guard)
```

Exit status: 1.

## Example 3

```
$ wudah sample3.txt
wudah: request 3: fix (cookie guard)
```

Exit status: 1.

