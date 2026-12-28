---
title: Java 包机制：package、import 与分包组织
date: 2026-12-16 18:29:00
categories: Java 基础
tags: [Java, 包]
description: 为什么要分包、package 和 import 各写什么、默认包为什么是「孤岛」，以及排查找不到符号的思路。
---

## 为什么把类放进包里

「无人超市结算系统」的类越来越多，按职责分包是常规做法：

| 包 | 放什么 |
| --- | --- |
| `com.supermarket.entity` | 实体类：Goods、User、Order |
| `com.supermarket.dao` | 数据访问层：GoodsDao |
| `com.supermarket.store` | 数据仓库：DataStore |
| `com.supermarket.menu` | 菜单类 |
| `com.supermarket.test` | 测试类 |

如果所有类都放在默认包（不写 `package`），会带来几个问题：

- 类一多就分不清层次，别人接手也不好找；
- **默认包里的类不能被别的包 import**——默认包像个孤岛，外面的包进不去；
- 类名还容易重名。

## package 和 import 的写法

```java
// Order.java
package com.supermarket.entity;          // 声明自己属于哪个包

public class Order { ... }
```

```java
// OrderDemo.java
package com.supermarket.test;
import com.supermarket.entity.Order;      // 把别的包里的类引进来

public class OrderDemo { ... }
```

要点：

- `package` 必须是源文件的第一条语句；
- `import com.supermarket.entity.Order;` 是从别的包引入类，代码里就能直接写 `Order`，不用写全名 `com.supermarket.entity.Order`；
- **同包不需要 import**：如果测试类和 Order 在同一个包里，可以直接用。

## 排查「找不到符号」的思路

1. 先看被调用类的第一行有没有 `package`——漏写的话类还在默认包里，跨包根本够不着；
2. 再看调用方有没有写 `import`；
3. 包名大小写要一致（`com.supermarket.Entity` 和 `com.supermarket.entity` 是两个包）。

漏写 `package` 时，报错指向的是调用方，很容易误判成 import 的问题。

## 小结

- `package` 是类的身份证，`import` 是引用别人的身份证号；
- 按职责分包，entity / dao / test 各管一摊；
- 默认包是孤岛，跨包引用不了。