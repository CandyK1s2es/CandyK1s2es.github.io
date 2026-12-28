---
title: Python 字符串方法速查表
date: 2026-11-19 10:47:00
categories: Python 字符串
tags: [Python, 字符串, 速查]
description: 常用与不常用的字符串方法按功能分类汇总，附最常用的示例。
---

Python 的字符串方法有四十多个，全背下来没必要，按功能分类查着用就行。下面是一份整理好的速查表。

## 大小写转换

| 方法 | 说明 | 例子 |
| --- | --- | --- |
| `capitalize()` | 第一个字符转大写 | `"hello WORLD".capitalize()` → `Hello world` |
| `casefold()` | 转为小写（比 lower 更彻底） | `"Groß".casefold()` → `gross` |
| `lower()` | 全部转小写 | `"HI".lower()` → `hi` |
| `upper()` | 全部转大写 | `"hi".upper()` → `HI` |
| `swapcase()` | 大小写互换 | `"hello WORLD".swapcase()` → `HELLO world` |
| `title()` | 每个单词首字母大写 | `"hello world".title()` → `Hello World` |

```python
a = "hello WORLD"
print(a.capitalize())   # Hello world
print(a.swapcase())     # HELLO world
print(a.title())        # Hello World
```

## 对齐与填充

| 方法 | 说明 |
| --- | --- |
| `center(width, fillchar)` | 居中，两侧用 fillchar 填充 |
| `ljust(width, fillchar)` | 左对齐，右侧填充 |
| `rjust(width, fillchar)` | 右对齐，左侧填充 |
| `zfill(width)` | 左边补 0（常用于编号） |

```python
a = "hi"
print(a.center(6, "-"))   # --hi--
print(a.ljust(6, "-"))    # hi----
print(a.rjust(6, "-"))    # ----hi
print("6".zfill(3))       # 006
```

## 查找与统计

| 方法 | 说明 |
| --- | --- |
| `find(x)` | 找 x 第一次出现的位置，找不到返回 -1 |
| `rfind(x)` | 从右往左找 |
| `index(x)` | 同 find，但找不到会报错 |
| `rindex(x)` | 从右往左找，找不到报错 |
| `count(x)` | x 出现的次数 |
| `startswith(x)` | 是否以 x 开头 |
| `endswith(x)` | 是否以 x 结尾 |

```python
a = "hello world"
print(a.find("world"))    # 6
print(a.find("python"))   # -1
print(a.count("o"))       # 2
print(a.startswith("h"))  # True
print(a.endswith("a"))    # False
```

## 替换与清理

| 方法 | 说明 |
| --- | --- |
| `replace(old, new)` | 把 old 替换为 new |
| `strip()` / `lstrip()` / `rstrip()` | 去掉首尾 / 左侧 / 右侧空白 |
| `expandtabs(size)` | 设置 Tab 的宽度 |
| `translate(table)` | 按翻译表逐个字符转换 |
| `maketrans(a, b)` | 生成翻译表 |

## 拆分与连接

| 方法 | 说明 |
| --- | --- |
| `split(sep)` | 按 sep 拆成列表 |
| `rsplit(sep)` | 从右侧开始拆 |
| `splitlines()` | 按换行符拆成列表 |
| `join(iterable)` | 用当前字符串把可迭代对象里的元素连起来 |
| `partition(sep)` | 拆成三部分：前、分隔符、后 |
| `rpartition(sep)` | 从右往左做同样的事 |

```python
print("a,b,c".split(","))        # ['a', 'b', 'c']
print("-".join(["a", "b", "c"]))  # a-b-c
print("a=b".partition("="))       # ('a', '=', 'b')
```

## 判断类（返回 True / False）

| 方法 | 说明 |
| --- | --- |
| `isalnum()` | 全是字母或数字 |
| `isalpha()` | 全是字母 |
| `isascii()` | 全是 ASCII 字符 |
| `isdecimal()` / `isdigit()` / `isnumeric()` | 都是数字（范围依次更宽） |
| `isidentifier()` | 是否是合法标识符 |
| `islower()` / `isupper()` | 全小写 / 全大写 |
| `isprintable()` | 全是可打印字符 |
| `isspace()` | 全是空白字符 |
| `istitle()` | 是否符合标题格式 |

```python
print("123".isdigit())   # True
print("abc123".isalnum())  # True
```

## 其他

| 方法 | 说明 |
| --- | --- |
| `encode()` | 返回字符串的编码版本（如 `encode("utf-8")`） |
| `format()` / `format_map()` | 格式化字符串 |
| `rjust()` 等对齐方法 | 见上面的对齐部分 |

## 小结

- 大小写、对齐、查找、替换、拆分、判断这几类最常考也最常用；
- `find` 找不到返回 -1，`index` 找不到直接报错；
- 记不住就查，不用背。