---
title: Java 枚举 enum：订单状态与类型安全
date: 2025-10-24 10:58:00
categories: Java 面向对象
tags: [Java, 枚举]
description: 用枚举 OrderStatus 替代 String 表示订单状态：枚举项就是对象、构造方法自动被调用，以及类型安全到底体现在哪。
---

订单状态只有有限的几种：已结算、已取消、待支付。用 `String` 存，写错一个字母编译器也不管；用枚举存，范围就写进了类型里。

## OrderStatus 枚举

```java
package com.supermarket.entity;

public enum OrderStatus {
    SETTLED("已结算"),
    CANCELED("已取消"),
    PENDING("待支付");

    private final String desc;

    OrderStatus(String desc) {
        this.desc = desc;
    }

    public String getDesc() {
        return desc;
    }
}
```

同样可以给结算结果建一个：

```java
package com.supermarket.view;

public enum SettleResult {
    SUCCESS("结算成功"),
    CANCEL("结算取消");

    private final String desc;

    SettleResult(String desc) {
        this.desc = desc;
    }

    public String getDesc() {
        return desc;
    }
}
```

## 修改 Order 类

订单状态字段的类型从 `String` 换成 `OrderStatus`，并加一个带状态参数的构造方法：

```java
private OrderStatus orderStatus = OrderStatus.PENDING;

public Order(String orderId, String username, String goodsInfo,
             double totalMoney, OrderStatus orderStatus) {
    this(orderId, username, goodsInfo, totalMoney);   // 调用本类另一个构造方法
    this.orderStatus = orderStatus;
}

public OrderStatus getOrderStatus() { return orderStatus; }
public void setOrderStatus(OrderStatus orderStatus) { this.orderStatus = orderStatus; }
```

打印时：

```java
System.out.println("订单编号：" + orderId + "，订单金额：" + totalMoney
        + "，状态：" + orderStatus.getDesc());
```

## 类型安全体现在哪

- 用 `String` 时把 `SETTLED` 打成 `SETTLTED`，编译器不管，要跑到比较才出错；
- 用 `int` 时传个 9 进去也合法，但那不是合法状态；
- 改成枚举之后，**写错名字编译直接报「找不到符号」**，也不可能传进一个不存在的值。

## 为什么不能 new OrderStatus("已结算")

枚举的构造方法被编译器强制设成 `private`，外部 new 不出来，只能用列出来的那几个枚举项。

枚举项本身就是这个类的实例：写 `SETTLED("已结算")` 相当于在类加载时执行了一次 `new OrderStatus("已结算")`，所以构造方法在那时就已经跑完。三个枚举项就是三个对象，而且只有这三个。

## 小结

- 枚举把「能取哪些值」写死在编译期；
- 枚举可以有字段、构造方法、普通方法；
- 枚举项就是实例，外部不能 new。