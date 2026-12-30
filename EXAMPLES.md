# keqal examples

Worked examples for keqal: each one shows a small input with a cidr count problem and the exact report it produces.

## Example 1

```
$ keqal sample1.txt
keqal: record 1: fix (cidr count)
```

Exit status: 1.

## Example 2

```
$ keqal sample2.txt
keqal: record 2: ok (cidr count)
```

Exit status: 0.

## Example 3

```
$ keqal sample3.txt
keqal: record 3: warn (cidr count)
```

Exit status: 1.

