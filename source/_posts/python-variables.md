---
title: Python 变量与命名规则
date: 2026-10-27 14:24:00
categories: Python 基础
tags: [Python, 变量]
description: 变量不需要声明、赋值即创建、类型可以变；命名规则、大小写、多变量赋值和类型转换一次理清。
---

## 变量不用声明，赋值就创建

Python 里没有「声明变量」这一步，直接赋值即可。变量在你第一次对它赋值时被创建，而且后面可以随时改变它的类型：

```python
x = 5
print(type(x))   # <class 'int'>
x = "hello"
print(type(x))   # <class 'str'>，同一个变量换了类型
```

可以用 `type()` 查看一个变量的类型：

```python
print(type(变量名))
```

## 变量命名规则

1. 变量名必须以**字母或下划线**开头；
2. 不能以**数字**开头；
3. 只能包含字母、数字和下划线（`A-z`、`0-9` 和 `_`）；
4. **区分大小写**：`age`、`Age`、`AGE` 是三个不同的变量；
5. 不能是任何 Python 关键字（如 `if`、`for`、`class` 等）。

```python
x = 10
X = 20
print(x, X)   # 10 20，X 不会覆盖 x
```

> 小提示：数字 `0` 和字母 `o`、数字 `1` 和字母 `l` 很容易看混，命名时尽量避开。

## 一次给多个变量赋值

Python 支持在**一行里给多个变量赋值**，也支持把**同一个值赋给多个变量**：

```python
x, y, z = "candy", 1, 2
print(x, y, z)        # candy 1 2

x = y = z = 1
print(x, y, z)        # 1 1 1
```

还可以把一个列表「拆」给多个变量（解包）：

```python
fruits = ["apple", "banana", "cherry"]
x, y, z = fruits
print(x)   # apple
```

## 类型转换与输出类型

```python
x = str(3)     # '3'  字符串
y = int(3)     # 3    整数
z = float(3)   # 3.0  浮点数
print(type(x), type(y), type(z))
```

`int()`、`float()`、`str()` 是三个最常用的类型转换函数。这里要留意：上面的 `y = int(3)` 对一个已经是整数的 3 做转换，结果还是 3；真正需要转换的是字符串形式，比如 `int("3")`。

## 字符串用单引号或双引号声明都一样

```python
y = "candy"
z = 'candy'
print(y == z)   # True，两者完全等价
```

## 小结

- 变量赋值即创建，类型可以改变；
- 命名：字母/下划线开头，只含字母数字下划线，区分大小写，不能是关键字；
- `x, y, z = a, b, c` 一行赋多值；`x = y = z = 1` 一值赋多变量；
- `type()` 看类型，`str()` / `int()` / `float()` 做转换。