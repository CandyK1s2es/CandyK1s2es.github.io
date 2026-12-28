---
title: Java static 关键字：静态变量、静态代码块与内存仓库
date: 2026-08-09 09:34:00
categories: Java 进阶
tags: [Java, static]
description: 用 static 搭一个 DataStore 内存仓库：静态变量、静态代码块、static final 常量，以及静态方法里为什么碰不到实例变量。
---

整个「无人超市」只有一家店、一份商品表。用 `static` 可以让数据属于类，而不属于某个对象。

## DataStore：用 static 搭内存仓库

```java
package com.supermarket.store;

import com.supermarket.entity.Goods;

public class DataStore {
    public static final String STORE_NAME = "无人超市";
    public static Goods g1, g2, g3, g4;

    static {
        g1 = new Goods("G001", "可口可乐", 3.00, 100);
        g2 = new Goods("G002", "农夫山泉", 2.00, 200);
        g3 = new Goods("G003", "全麦面包", 5.50, 50);
        g4 = new Goods("G004", "乐事薯片", 7.50, 80);
        System.out.println("仓库初始化完成，预置商品数：4");
    }

    private DataStore() {}   // 不让外部 new

    public static Goods findByGoodsId(String goodsId) {
        if (g1.goodsId.equals(goodsId)) return g1;
        if (g2.goodsId.equals(goodsId)) return g2;
        if (g3.goodsId.equals(goodsId)) return g3;
        if (g4.goodsId.equals(goodsId)) return g4;
        return null;
    }
}
```

## 几个要点

### static 与 final

- `static`：属于类、不属于对象，全局只有一份，用 `DataStore.STORE_NAME` 直接取；
- `final`：赋值之后不能再改；
- 两个一起用 = 类级别的常量，命名通常全大写。

### 静态代码块只执行一次

`static { ... }` 在**类第一次被加载时**执行一次，之后类一直待在内存里，不会再触发。重新启动程序相当于新的 JVM，类要重新加载，静态代码块才会再执行一次。

### 静态方法里不能访问实例变量

如果去掉 `g1` 的 `static`，`findByGoodsId` 里就会编译报错：「无法从静态上下文中引用非静态变量」——静态方法执行时可能根本还没有对象存在。

### 调用返回引用的方法，先判空

```java
Goods goods = DataStore.findByGoodsId(id);
if (goods != null) {
    goods.printInfo();
} else {
    System.out.println("未找到该商品");
}
```

返回 `null` 本身不是错误，拿着 `null` 去点字段（`goods.goodsId`）才会抛 `NullPointerException`。

## 测试类

```java
public class StaticDemo {
    public static void main(String[] args) {
        System.out.println("门店名称：" + DataStore.STORE_NAME);
        String[] ids = {"G001", "G002", "G003", "G004", "G999"};
        for (String id : ids) {
            System.out.println("待查询商品编号：" + id);
            Goods goods = DataStore.findByGoodsId(id);
            if (goods != null) {
                goods.printInfo();
            } else {
                System.out.println("未找到该商品");
            }
        }
        System.out.println("查询结束");
    }
}
```

## 小结

- `static` 变量 / 方法 / 代码块属于类，所有对象共享同一份；
- `static final` 是常量；
- `private` 构造 + 全部 static 成员，凑出一个「全局唯一的数据仓库」；
- 返回引用先判空。