---
title: Java 封装：private 与带校验的 getter/setter
date: 2026-06-07 22:17:00
categories: Java 面向对象
tags: [Java, 封装]
description: 把字段改成 private、提供 getter/setter，并在 setter 里加校验；封装真正的价值在于「谁能改、能改成什么」由类自己说了算。
---

之前 Goods、User、Order 的字段都是 `public`，谁都能随手改。这一篇把它们改成 `private`，只留 getter/setter 作为访问入口。

## 改造前 vs 改造后

```java
// 改造前：任何代码都能改
public double price;

// 改造后：字段私有，通过方法访问
private double price;

public double getPrice() {
    return price;
}

public void setPrice(double price) {
    if (price < 0) {
        System.out.println("价格不能为负数，赋值失败");
        return;
    }
    this.price = price;
}
```

同理，`Goods` 的 `goodsId`、`goodsName`、`stock`，`User` 的三个字段，`Order` 的四个字段都改成 `private`，每个都配上 `getXxx()` / `setXxx()`。

## 封装的价值：把「谁能改」收回到类自己手里

如果字段是 `public`，任何代码都能随手改，出了问题根本查不到是哪一行改的。封装的真正价值在 setter 里那道校验：

```java
public void setStock(int stock) {
    if (stock < 0) {
        System.out.println("库存不能为负数，赋值失败");
        return;
    }
    this.stock = stock;
}
```

一旦有人传了非法值，立刻能被拦住。

## 只提供 getter 不提供 setter？

```java
private double price;
public double getPrice() { return price; }
// 没有 setPrice
```

其他类就**只能读不能改**。这种只读设计适用于创建后就不该变的属性，比如订单号、商品的录入时间——价格也可以这样做：后台统一调价，收银端不允许改。

## 改造时牵连的其他类

字段变私有之后，原来所有 `g.goodsId`、`g.price` 的写法都会报错（`goodsId has private access in Goods`），要全部改成 `getGoodsId()`、`getPrice()`：

- `DataStore` 里的 `g1.goodsId.equals(goodsId)` → `g1.getGoodsId().equals(goodsId)`；
- `GoodsDao`、`StaticDemo`、`DaoDemo` 等测试类里的直接访问也要同步改。

在 IDEA 里可以用 `Alt + Insert` 一键生成 getter/setter，再统一替换调用处。

## 小结

- `private` 字段 + `public` getter/setter 是封装的基本形式；
- 校验逻辑写在 setter 里，非法值进不来；
- 只给 getter 就是只读属性；
- 封装改的不只是修饰符，调用方都要跟着改。