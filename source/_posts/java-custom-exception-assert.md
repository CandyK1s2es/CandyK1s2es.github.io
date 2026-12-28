---
title: Java 自定义异常与断言：库存不足怎么表达
date: 2025-10-30 09:34:00
categories: Java 进阶
tags: [Java, 异常, 断言]
description: 库存不足时抛 InsufficientStockException 而不是返回 null；自定义异常写哪些构造方法，assert 又什么时候生效。
---

库存不足在业务上是常态，不是意外。用一个专门的异常类型来表它，调用方一看名字就知道该怎么提示用户。

## 自定义异常类

```java
package com.supermarket.exception;

public class InsufficientStockException extends Exception {
    public InsufficientStockException() {
        super();
    }

    public InsufficientStockException(String msg) {
        super(msg);
    }
}
```

一般写两个构造方法：一个无参，一个带 `String message` 并调用 `super(message)`；需要保留原始异常时再加一个带 `Throwable cause` 的。

## 在数据层抛出

```java
public static void reduceStock(String goodsId, int num) throws InsufficientStockException {
    Goods g = findByGoodsId(goodsId);
    assert g != null : "商品不能为空";
    if (num > g.getStock()) {
        throw new InsufficientStockException("库存不足，当前库存：" + g.getStock());
    }
    g.setStock(g.getStock() - num);
}
```

## 调用处捕获

```java
try {
    DataStore.reduceStock("G001", 999);
} catch (InsufficientStockException e) {
    System.out.println("捕获异常：" + e.getMessage());
}
System.out.println("程序继续运行，没有崩溃");
```

## 为什么用 throw 而不是 return null

`return null` 只是一个值，编译器不会提醒调用方去处理，忘了判空就变成空指针。抛出受检异常等于在方法签名上写明了「这里可能失败」，调用方必须 `try-catch` 或者继续 `throws`，错误不会被悄悄忽略。

## 继承 Exception 还是 RuntimeException

- 业务上可恢复、调用方应该处理的 → 继承 `Exception`（受检）；
- 程序 bug 那类（比如参数传错）→ 继承 `RuntimeException`。

## assert 断言

```java
assert g != null : "商品不能为空";
```

`assert` 用来检查「程序到这里时本该成立」的条件。**默认是关闭的**，运行时需要加 `-ea` 参数（Run Configurations 里的 VM options 加 `-ea`）才会生效。

## 小结

| 方式 | 适用 |
| --- | --- |
| 返回 null / -1 | 编译器不提醒，容易漏判 |
| 抛出受检自定义异常 | 调用方必须处理，错误有名字 |
| assert | 检查内部不变式，默认关闭 |