---
title: Java 接口：面向接口编程与依赖倒置
date: 2025-11-05 15:00:00
categories: Java 面向对象
tags: [Java, 接口]
description: 把 GoodsDao 抽成 IGoodsDao 接口，菜单类依赖接口而不是实现：什么是依赖倒置，default 方法又有什么用。
---

## 定义接口 IGoodsDao

```java
package com.supermarket.dao;

import com.supermarket.entity.Goods;

public interface IGoodsDao {
    Goods findByGoodsId(String id);
}
```

## GoodsDao 实现接口

```java
package com.supermarket.dao;

import com.supermarket.store.DataStore;
import com.supermarket.entity.Goods;

public class GoodsDao implements IGoodsDao {
    @Override
    public Goods findByGoodsId(String id) {
        return DataStore.findByGoodsId(id);
    }
}
```

## 菜单类依赖接口

```java
public class AdminMenu extends BaseMenu {
    private IGoodsDao goodsDao = new GoodsDao();   // 声明用接口，new 用实现类
    ...
}

protected void handleChoice(int choice) {
    if (choice == 1) {
        String id = readString("商品编号");
        Goods goods = goodsDao.findByGoodsId(id);
        if (goods != null) {
            goods.printInfo();
        } else {
            System.out.println("未找到该商品");
        }
    }
    ...
}
```

## 为什么声明成 IGoodsDao 而不是 GoodsDao

菜单只依赖「能按编号查商品」这件事，不依赖具体怎么查。以后把内存存储换成 MySQL 数据库，只要在装配的地方 new 一个新实现，**菜单类一个字都不用改**；如果写死 GoodsDao，换实现就得改菜单。

这就是「面向接口编程」，也体现了**依赖倒置原则**：高层模块依赖抽象，不依赖具体实现。

> 变量声明用接口、new 用实现类——这一行就是解耦的位置。

## 接口的成员默认修饰符

- 接口里的方法默认是 `public abstract`，可以不写这两个关键字；
- 字段默认是 `public static final`，必须初始化；
- 接口里可以写 `default` 方法（带方法体），实现类不重写也能用。作用是「在接口里加新方法时，不让所有实现类都编译失败」。

```java
public interface IGoodsDao {
    Goods findByGoodsId(String id);

    default boolean exists(String id) {
        return findByGoodsId(id) != null;
    }
}
```

## 常见错误

`cannot instantiate the type IGoodsDao`——接口不能被 new：

```java
IGoodsDao dao = new IGoodsDao();   // ❌ 报错
IGoodsDao dao = new GoodsDao();    // ✅
```

## 小结

- 接口只写「要什么」，实现类写「怎么做」；
- 声明用接口、实例化用实现类 = 解耦；
- 接口方法默认 public abstract，字段默认 public static final，可以有 default 方法。