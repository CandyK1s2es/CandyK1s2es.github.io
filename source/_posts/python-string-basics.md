---
title: Python 字符串入门：引号、索引与 in 判断
date: 2025-12-11 12:29:00
categories: Python 字符串
tags: [Python, 字符串]
description: 单引号双引号、三引号多行字符串、字符串的索引、len() 长度与 in 成员判断。
---

## 引号：单引号和双引号一样

```python
print("hello")
print('hello')
```

在 Python 里单引号和双引号完全等价，选一种用到底即可。

如果字符串里本身要带引号，可以用另一种引号包住它：

```python
print('hello "world"')    # hello "world"
print("it's me")          # it's me
```

## 三引号：多行字符串

用三个双引号或三个单引号，可以直接写跨行的字符串：

```python
a = """hello
world"""
b = '''hello
world'''
print(a)
print(b)
```

输出会是两行：第一行 `hello`，第二行 `world`。

## 字符串是一个「数组」

字符串支持按下标取字符，下标从 **0** 开始：

```python
a = "hello"
print(a[0])     # h
print(len(a))   # 5
```

取最后一个字符可以用 `a[-1]`（结果是 `o`）。

## in / not in：判断子串是否存在

```python
txt = "hello world"
print("hello" in txt)       # True
print("hello" not in txt)   # False
print("python" in txt)      # False
```

`in` 返回布尔值，常用来做条件判断：

```python
if "world" in txt:
    print("找到了")
```

## 小结

- 单引号、双引号等价；三引号写多行字符串；
- 字符串可以按索引取字符（从 0 开始，负数从末尾数）；
- `len()` 取长度；
- `in` / `not in` 判断子串是否存在。