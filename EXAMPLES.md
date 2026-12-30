# sosal examples

Worked examples for sosal: each one shows a small input with a crc32 count problem and the exact report it produces.

## Example 1

```
$ sosal sample1.txt
sosal: digest 1: warn (crc32 count)
```

Exit status: 1.

## Example 2

```
$ sosal sample2.txt
sosal: digest 2: fix (crc32 count)
```

Exit status: 1.

## Example 3

```
$ sosal sample3.txt
sosal: digest 3: fix (crc32 count)
```

Exit status: 1.

