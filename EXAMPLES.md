# fuxet examples

Worked examples for fuxet: each one shows a small input with a crc32 trace problem and the exact report it produces.

## Example 1

```
$ fuxet sample1.txt
fuxet: digest 1: fix (crc32 trace)
```

Exit status: 1.

## Example 2

```
$ fuxet sample2.txt
fuxet: digest 2: ok (crc32 trace)
```

Exit status: 0.

## Example 3

```
$ fuxet sample3.txt
fuxet: digest 3: warn (crc32 trace)
```

Exit status: 1.

