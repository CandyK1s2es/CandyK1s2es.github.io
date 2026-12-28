---
title: Python 模块、包与库：import 和 from 的区别
date: 2026-08-07 14:40:00
categories: Python 基础
tags: [Python, 模块]
description: 模块、包、库、框架分别是什么；import 与 from ... import 的区别；用 sys.version 查看 Python 版本。
---

## 四个概念：模块、包、库、框架

- **模块**：一个最小的代码单元，里面包含几个函数、类或可执行代码，相当于一个 `.py` 文件。
- **包**：相当于一个包含多个模块的文件夹。
- **库**：为了解决某类问题而整合好的一组包或模块。分为标准库（Python 自带）和第三方库（需要安装，由其他开发者编写）。
- **框架**：比库更大的一套「半成品程序」，规定了代码的整体结构，你按它的规矩往里填业务代码。

## import：导入模块

```python
import sys
print(sys.version)   # 输出当前 Python 版本
```

写法是 `import 模块名`，用的时候通过 `模块名.成员` 访问。

注意：`import` 后面只能跟**模块、子包、包**，不能直接跟函数名或变量名。

## from ... import：导入模块里的成员

```python
from math import sqrt
print(sqrt(16))      # 4.0
```

`from 模块名 import 成员` 可以导入函数、类、变量，用的时候就不用再写模块名前缀了。

## 两种写法的区别

| 写法 | 能导入什么 | 使用时 |
| --- | --- | --- |
| `import 模块` | 模块、子包、包 | `模块名.函数()` |
| `from 模块 import 函数` | 函数、类、变量 | 直接写函数名 |

另外还可以用 `as` 起别名：

```python
import sys as system
print(system.version)
```

## 常用的标准库举例

```python
import math       # 数学函数
import random     # 随机数
import sys        # 解释器相关，sys.version 查看版本
from datetime import date   # 日期
```

## 小结

- 模块 = 一个 `.py` 文件，包 = 装模块的文件夹，库 = 一组包/模块，框架 = 更大的骨架；
- `import 模块` 导入模块整体，`from 模块 import 成员` 导入具体函数/类/变量；
- 查看 Python 版本：`import sys` 之后 `print(sys.version)`。