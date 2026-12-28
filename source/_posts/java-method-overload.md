---
title: Java 方法重载：一个名字多种参数
date: 2026-12-06 11:19:00
categories: Java 面向对象
tags: [Java, 方法重载]
description: 构造方法重载与普通方法重载：判断标准只有一条——方法名相同、参数列表不同。
---

在 `Order` 订单类里，录商品清单这件事有时是直接给一段文字，有时是给「商品名 + 数量」让程序拼——两种场景可以共用同一个方法名，这就是**方法重载**。

## 重载的 Order 类

```java
package com.supermarket.entity;

public class Order {
    public String orderId;
    public String username;
    public String goodsInfo;
    public double totalMoney;

    public Order() {}

    public Order(String orderId, String username, String goodsInfo, double totalMoney) {
        this.orderId = orderId;
        this.username = username;
        this.goodsInfo = goodsInfo;
        this.totalMoney = totalMoney;
    }

    // 重载 1：直接给清单文字
    public void GoodsInfo(String info) {
        this.goodsInfo = info;
    }

    // 重载 2：给商品名和数量，自动拼接
    public void GoodsInfo(String goodsName, int count) {
        this.goodsInfo = goodsName + "x" + count;
    }

    // 重载 1：只打印编号和金额
    public void printOrder() {
        System.out.println("订单编号：" + orderId + "，订单金额：" + totalMoney);
    }

    // 重载 2：带前缀打印完整明细
    public void printOrder(String prefix) {
        System.out.println(prefix + "订单编号：" + orderId);
        System.out.println(prefix + "顾客用户名：" + username);
        System.out.println(prefix + "商品清单：" + goodsInfo);
        System.out.println(prefix + "订单金额：" + totalMoney);
    }
}
```

测试：

```java
Order order1 = new Order("D001", "xiaoming", "", 4.0);
order1.GoodsInfo("农夫山泉", 2);
order1.printOrder();
order1.printOrder("【订单明细】");
```

## 判断标准：参数列表不同

编译器只看**方法名 + 参数列表**来挑方法。参数列表不同包括：

- **个数不同**：`GoodsInfo(String)` 和 `GoodsInfo(String, int)`；
- **类型不同**：`GoodsInfo(int)` 和 `GoodsInfo(String)`；
- **顺序不同**（前提是类型不同）：`printOrder(String, int)` 和 `printOrder(int, String)`。

## 常见误区

| 做法 | 算重载吗 |
| --- | --- |
| 只改参数名：`foo(String name)` 改成 `foo(String goods)` | ❌ 不算，是同一个方法 |
| 只改返回值类型 | ❌ 不算，编译报「已在类中定义」 |
| 参数个数/类型/顺序不同 | ✅ 算 |

只改返回值为什么不行？因为调用的时候编译器只看方法名和参数，不看返回值——两个方法除了返回值完全一样，编译器没法判断该调哪个。

## 小结

- 重载 = 方法名相同 + 参数列表不同；
- 返回值、参数名不参与判断；
- 构造方法同样可以重载。