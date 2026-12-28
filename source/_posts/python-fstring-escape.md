---
title: Python f-string 与转义字符
date: 2026-04-05 23:07:00
categories: Python 字符串
tags: [Python, 字符串, f-string]
description: f-string 的占位符、格式修饰与算术；反斜杠转义字符速查（\n、\t、\\、\" 等）。
---

## f-string：在字符串里嵌入变量

想在字符串中间插入变量的值，最顺手的方式是 **f-string**：在引号前加一个 `f`，用 `{}` 作为占位符。

```python
age = 36
txt = f"My name is John, I am {age}"
print(txt)   # My name is John, I am 36
```

不写 `f` 的话，`{}` 会被当成普通文字原样输出。

## 占位符里可以加格式修饰

```python
price = 59
txt = f"The price is {price:.2f} dollars"
print(txt)   # The price is 59.00 dollars
```

`:.2f` 表示保留两位小数。

## 占位符里可以做运算

```python
txt = f"The price is {1000 * 20} dollars"
print(txt)   # The price is 20000 dollars
```

占位符里还可以调用函数、写条件表达式等。

## 转义字符

字符串的引号本身不能直接在同类引号里出现，这时候要用反斜杠 `\` 转义：

```python
# 会报错：双引号里又出现双引号
# txt = "We are the so-called "Vikings" from the north."

txt = "We are the so-called \"Vikings\" from the north."
print(txt)   # We are the so-called "Vikings" from the north.
```

常用的转义字符：

| 写法 | 含义 | 例子 |
| --- | --- | --- |
| `\'` | 单引号 | `'it\'s'` → `it's` |
| `\"` | 双引号 | 见上 |
| `\\` | 反斜杠本身 | `"a\\b"` → `a\b` |
| `\n` | 换行 | `"1\n2"` 分两行显示 |
| `\r` | 回车 | 光标回到行首 |
| `\t` | 制表符 | 相当于一个 Tab |
| `\b` | 退格 | 删掉前一个字符 |
| `\f` | 换页 | 换页符 |
| `\110` | 八进制 | 对应字符 `H` |
| `\x46` | 十六进制 | 对应字符 `F` |

```python
print("12\n3")     # 1、2 在一行，3 在下一行
print("12\t3")     # 12    3（中间是 Tab）
print("a\\b")      # a\b
```

## 原始字符串：不想转义的时候

在字符串前加 `r`，反斜杠就不再是转义符，写 Windows 路径时特别有用：

```python
print(r"C:\Users\name")   # C:\Users\name
```

## 小结

- `f"..."` 用 `{}` 占位，可以加格式修饰（如 `:.2f`），也能做运算；
- 反斜杠 `\` 用来转义引号、换行、制表符等；
- `r"..."` 是原始字符串，反斜杠原样保留。