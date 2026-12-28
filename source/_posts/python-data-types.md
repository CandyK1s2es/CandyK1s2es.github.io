---
title: Python 数据类型全览：数字、序列、集合、映射与布尔
date: 2026-11-05 12:31:00
categories: Python 基础
tags: [Python, 数据类型]
description: int、float、complex、str、list、tuple、range、set、frozenset、dict、bool 全梳理，附可变与不可变对比。
---

Python 的数据类型可以按「能不能改」「有没有顺序」来记。下面按类别过一遍。

## 数字型

```python
x2 = 1        # int 整型
x3 = 1.5      # float 浮点型
x4 = 1j       # complex 复数
```

## 序列型（有索引，可以被查找）

| 类型 | 写法 | 特点 |
| --- | --- | --- |
| `str` 字符串 | `x1 = "candy"` | **不可变** |
| `list` 列表 | `x5 = [1, 2, 3]` | **可变**、有序 |
| `tuple` 元组 | `x6 = (1, 2, 3)` | **不可变**、有序，和 list 相似，但主要用于存放重要信息（比如密码） |
| `range` 范围 | `x7 = range(1, 4)` | 不可变，表示一整列整数（1, 2, 3） |

「有索引」的意思是可以用方括号按下标取出元素，比如 `x5[0]`。

## 集合类型

```python
x8 = {1, 2, 3}          # set 集合：可变、无序、元素不重复
x9 = frozenset({1, 2, 3})  # 冻结集合：不可变
```

集合最常用的场景是去重和判断「在不在里面」。

## 映射类型

```python
x10 = {"name": "candy", "age": 19}   # dict 字典
print(x10["name"])   # candy
```

字典按「键 → 值」存取，要求键名去找值，速度很快。

## 布尔类型

```python
x11 = True    # 只有 True 和 False 两个值
```

布尔型是 `int` 的子类：`True` 等价于 1，`False` 等价于 0，所以 `True + 1` 的结果是 2。

## 二进制类型

`bytes`、`bytearray` 是二进制类型，处理文件、网络数据时才会用到，初学阶段知道名字即可。

## 可变与不可变

| 不可变（创建后不能改） | 可变（可以原地修改） |
| --- | --- |
| int、float、complex、str、tuple、range、frozenset | list、set、dict、bytearray |

理解「可变 / 不可变」很重要：不可变类型每次「修改」其实都是新建了一个对象。

## 强制类型转换

```python
int("123")     # 123
float("1.5")   # 1.5
str(3)         # "3"
complex(2)     # (2+0j)
```

注意：复数不能直接转换成其他类型的数，`int(1j)` 会报错。

## 小结

- 数字型：int、float、complex；
- 序列型：str（不可变）、list（可变有序）、tuple（不可变有序）、range；
- 集合：set（可变无序不重复）、frozenset（不可变）；
- 映射：dict；
- 布尔：True / False，是 int 的子类。