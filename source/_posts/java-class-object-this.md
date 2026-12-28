---
title: Java 类与对象：从 Goods 类理解构造方法与 this
date: 2026-12-05 12:27:00
categories: Java 面向对象
tags: [Java, 类与对象]
description: 定义 Goods 类、写无参和带参构造方法、用 this 区分同名变量，讲清 new 的时候到底发生了什么。
---

类是模板，对象是实例。`new` 的时候 JVM 才真正在内存里分出一块空间、给字段填上默认值，然后执行构造方法。

## 定义商品类 Goods

```java
package com.supermarket.entity;

public class Goods {
    public String goodsId;
    public String goodsName;
    public double price;
    public int stock;

    public Goods() {}

    public Goods(String goodsId, String goodsName, double price, int stock) {
        this.goodsId = goodsId;
        this.goodsName = goodsName;
        this.price = price;
        this.stock = stock;
    }

    public void printInfo() {
        System.out.println("商品编号：" + goodsId);
        System.out.println("商品名称：" + goodsName);
        System.out.println("商品价格：" + price);
        System.out.println("商品库存：" + stock);
    }
}
```

测试类：

```java
package com.supermarket.test;

import com.supermarket.entity.Goods;

public class GoodsTest {
    public static void main(String[] args) {
        Goods cola = new Goods("G001", "可口可乐", 3.0, 100);
        cola.printInfo();
    }
}
```

## 三个必须弄懂的点

### 1. 构造方法名必须和类名相同

构造方法（构造器）在 `new` 的时候由系统自动调用，用来初始化字段。

### 2. this 不能省

参数名和成员变量同名时，方法体里的 `goodsId` 优先指参数，只有 `this.goodsId` 才指成员变量。

```java
this.goodsId = goodsId;   // ✅ 成员变量 = 参数
goodsId = goodsId;        // ❌ 参数 = 参数，成员变量还是 null
```

去掉 `this` 编译器**不会报错**，但打印出来编号是 `null`、单价是 `0.0`——这种「不报错但结果不对」的错最难找。

### 3. 自动补的无参构造是有条件的

- 一个构造方法都没写时，编译器会自动补一个公共无参构造；
- 一旦自己写了带参构造，自动补的那个就没有了。这时 `new Goods()` 会编译报错，必须自己补上 `public Goods() {}`。

## 思考题速答

- **无参 vs 带参**：无参构造 new 出来的字段全是默认值，适合先建空对象再逐个赋值；带参构造一步初始化到位。两者可以同时存在，靠参数列表区分。
- **为什么 new Goods() 报错**：因为写了带参构造后，编译器不再自动补无参构造。

## 小结

- 类里写字段和方法，`new` 才得到对象；
- 同名变量赋值必须写 `this.`；
- 写了带参构造，记得手动补一个无参构造。