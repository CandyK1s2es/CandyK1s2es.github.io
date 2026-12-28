---
title: Python 函数与作用域：def、全局变量与 global
date: 2026-07-14 08:19:00
categories: Python 基础
tags: [Python, 函数]
description: def 定义函数、全局变量与局部变量的区别、同名遮蔽，以及 global 关键字的用法。
---

## 用 def 定义函数

```python
def myfunc(x):
    print(x)

myfunc(5)   # 5
```

`def 函数名():` 就能创建一个函数，带参数就写在括号里，函数体靠缩进表示。

## 全局变量与局部变量

在**函数外部**创建的变量叫**全局变量**，函数内外部都可以使用。

在**函数内部**创建的变量叫**局部变量**，只能在函数内部使用。局部变量可以和全局变量同名，且互不覆盖。

```python
x = 5            # 全局变量

def myfunc2():
    x = "eat"    # 局部变量，和全局 x 同名但互不影响
    print(x)     # eat

myfunc2()
print(x)         # 5，全局变量没有被改
```

## global：在函数里修改全局变量

如果确实想在函数内部改全局变量，用 `global` 声明：

```python
x = 5

def myfunc3():
    global x     # 告诉 Python 这里的 x 是全局那个
    x = "eat"
    print(x)     # eat

myfunc3()
print(x)         # eat，全局变量被修改了
```

`global x` 之后对 `x` 的赋值，改的就是全局变量本身；如果不写 `global`，那只是一个同名的局部变量。

## 常见补充：默认参数与返回值

```python
def greet(name, greeting="你好"):
    return greeting + "，" + name

print(greet("小明"))            # 你好，小明
print(greet("小明", "早上好"))   # 早上好，小明
```

- 参数可以带默认值，调用时不传就用默认值；
- `return` 把结果交回调用处，没有 `return` 的函数返回 `None`。

## 小结

| 概念 | 说明 |
| --- | --- |
| 全局变量 | 函数外创建，处处可用 |
| 局部变量 | 函数内创建，只在该函数内可用，可与全局变量同名 |
| `global` | 在函数内声明后，可以修改全局变量 |
| `def` | 定义函数，缩进 4 空格写函数体 |