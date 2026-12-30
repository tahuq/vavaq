# derut examples

Worked examples for derut: each one shows a small input with a ansi trace problem and the exact report it produces.

## Example 1

```
$ derut sample1.txt
derut: line 1: ok (ansi trace)
```

Exit status: 0.

## Example 2

```
$ derut sample2.txt
derut: line 2: fix (ansi trace)
```

Exit status: 1.

## Example 3

```
$ derut sample3.txt
derut: line 3: warn (ansi trace)
```

Exit status: 1.

