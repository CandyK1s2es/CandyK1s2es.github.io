---
title: Python 字符串常用方法：大小写、修剪、替换与拆分
date: 2026-10-15 23:12:00
categories: Python 字符串
tags: [Python, 字符串]
description: upper、lower、strip、replace、split 的用法与返回值，以及用 + 拼接字符串时的类型限制。
---

字符串自带的「方法」非常多，这一篇先看最常用的五个。

## upper / lower：大小写

```python
a = "  Hello World!"
print(a.upper())   # "  HELLO WORLD!"
print(a.lower())   # "  hello world!"
```

它们**返回一个新字符串**，原字符串不变（字符串是不可变的）。

## strip：去掉首尾空白

```python
print(a.strip())   # "Hello World!"
```

`strip()` 去掉开头和结尾的空格、换行、Tab；中间的空格不受影响。只想处理一边可以用 `lstrip()` 或 `rstrip()`。

## replace：替换

```python
a = "  Hello World!"
print(a.replace("H", "J"))   # "  Jello World!"
```

格式是 `replace(旧内容, 新内容)`，会把所有匹配到的部分都换掉。

## split：按分隔符拆成列表

```python
print(a.split(" "))   # ['', '', 'Hello', 'World!']
```

`split(分隔符)` 找到分隔符就把字符串切开，返回一个列表。开头有空格、中间只有一个空格，所以结果里会出现空字符串——这正好说明了「分隔符写什么」很重要。

```python
print("apple,banana,cherry".split(","))   # ['apple', 'banana', 'cherry']
```

## 字符串拼接：+ 与类型限制

```python
a = "Hello"
b = "World"
print(a + b)         # HelloWorld
print(a + " " + b)   # Hello World
```

用 `+` 可以把两个字符串接起来，但两侧必须都是字符串：

```python
age = 36
# txt = "My name is John, I am " + age   # 报错，age 是数字
txt = f"My name is John, I am {age}"     # f-string 可以
```

## 小结

| 方法 | 作用 | 例子 |
| --- | --- | --- |
| `upper()` | 转大写 | `"hi".upper()` → `"HI"` |
| `lower()` | 转小写 | `"HI".lower()` → `"hi"` |
| `strip()` | 去首尾空白 | `"  hi  ".strip()` → `"hi"` |
| `replace(a,b)` | 替换 | `"hi".replace("i","o")` → `"ho"` |
| `split(s)` | 按分隔符拆分 | `"a,b".split(",")` → `['a','b']` |