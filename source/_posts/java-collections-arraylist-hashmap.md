---
title: Java 集合框架：ArrayList、HashMap 重构存储
date: 2025-10-19 17:17:00
categories: Java 进阶
tags: [Java, 集合, ArrayList, HashMap]
description: 把数组换成 ArrayList、HashMap、ArrayList<Order>：长度可变、按键查找快，数组那套移位扩容代码全删了。
---

数组那套「扩容 + 移位 + 计数」写起来太麻烦。这一篇把 DataStore 里的数组换成集合。

## 用集合重写 DataStore

```java
package com.supermarket.store;

import com.supermarket.entity.Goods;
import com.supermarket.entity.Order;
import com.supermarket.entity.User;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public final class DataStore {
    public static final String STORE_NAME = "无人超市";

    public static List<Goods> goodsList = new ArrayList<>();
    public static Map<String, User> users = new HashMap<>();
    public static List<Order> orders = new ArrayList<>();

    static {
        addGoods(new Goods("G001", "可口可乐", 3.00, 100));
        addGoods(new Goods("G002", "农夫山泉", 2.00, 200));
        addGoods(new Goods("G003", "全麦面包", 5.50, 50));
        addGoods(new Goods("G004", "乐事薯片", 7.50, 80));
        users.put("zhangsan", new User("zhangsan", "123456"));
        System.out.println("仓库初始化完成，预置商品数：" + goodsList.size());
    }

    private DataStore() {}

    public static Goods findByGoodsId(String goodsId) {
        for (Goods g : goodsList) {
            if (g.getGoodsId().equals(goodsId)) return g;
        }
        return null;
    }

    public static void addGoods(Goods goods) {
        if (goods == null) return;
        goodsList.add(goods);
    }

    public static boolean deleteGoods(String goodsId) {
        for (Goods g : goodsList) {
            if (g.getGoodsId().equals(goodsId)) {
                goodsList.remove(g);
                return true;
            }
        }
        System.out.println("要删除的商品不存在：" + goodsId);
        return false;
    }

    public static void addUser(User user) {
        if (user == null) return;
        users.put(user.getUsername(), user);
    }

    public static User findByUsername(String username) {
        return users.get(username);
    }

    public static void addOrder(Order order) {
        if (order == null) return;
        orders.add(order);
    }
}
```

## 选 List 还是 Map

| | List（ArrayList） | Map（HashMap） |
| --- | --- | --- |
| 什么场景 | 有顺序、要遍历 | 按键快速取值 |
| 典型用法 | 商品列表、订单列表 | 用户名 → User |
| 删除 | `list.remove(g)` 自动前移 | `map.remove(key)` |

用集合存数据，删除时方便太多了：集合自带 `remove`，删掉后后面的元素自动前移，`size` 也跟着变，不用自己写移位循环，也不会出现中间留个 `null` 的情况。

## 购物车为什么用 HashMap<Goods, Integer>

购物车要解决的是「这件商品已经放了几件」：拿商品当键、数量当值：

```java
Map<Goods, Integer> cart = new HashMap<>();
cart.put(g, cart.getOrDefault(g, 0) + 1);   // 扫码累加数量
```

用 List 得每次遍历找有没有这件商品，商品一多就慢，还要自己维护「哪条对应哪个商品」。

## 思考：共享数据的伏笔

`static` 集合在整个 JVM 里只有一份，所有用户线程看到的都是同一个对象——多个人同时结算就会抢同一份库存（这是后面多线程实验的伏笔）。

另外，这些集合都在堆内存里，程序一退出就没了；下次启动又由 static 块重新预置样例数据。想保留就得写文件或存数据库。

## 小结

- `ArrayList` 管顺序，`HashMap` 管按键查找；
- 集合长度可变，删除不用手写移位；
- `getOrDefault(k, 0) + 1` 是 Map 计数的惯用写法。