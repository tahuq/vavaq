# fugoh examples

Worked examples for fugoh: each one shows a small input with a url lint problem and the exact report it produces.

## Example 1

```
$ fugoh sample1.txt
fugoh: variable 1: ok (url lint)
```

Exit status: 0.

## Example 2

```
$ fugoh sample2.txt
fugoh: variable 2: ok (url lint)
```

Exit status: 0.

## Example 3

```
$ fugoh sample3.txt
fugoh: variable 3: fix (url lint)
```

Exit status: 1.

