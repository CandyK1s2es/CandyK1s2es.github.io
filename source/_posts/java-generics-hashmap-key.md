---
title: Java 泛型入门与 HashMap 的键
date: 2026-05-04 16:10:00
categories: Java 进阶
tags: [Java, 泛型, HashMap]
description: 泛型把类型检查从运行期挪到编译期；用自定义对象当 HashMap 的键时，没重写 hashCode/equals 会发生什么。
---

## 泛型：把类型检查提前到编译期

```java
List<Goods> goodsList = new ArrayList<>();
goodsList.add(new Goods("G001", "可口可乐", 3.0, 100));

Map<String, User> userMap = new HashMap<>();
userMap.put("zhangsan", new User("zhangsan", "123456"));
```

尖括号里的 `Goods`、`String, User` 就是泛型。不写泛型也能用，但取出来的是 `Object`，要强转，转错了到运行期才报 `ClassCastException`。

写了泛型之后：

```java
List<String> list = new ArrayList<>();
list.add("hello");
// list.add(123);   // 编译直接报错
String s = list.get(0);   // 不用强转
```

## 购物车 Map<Goods, Integer> 的一个坑

用 `HashMap` 当购物车，商品作键、数量作值：

```java
Map<Goods, Integer> cart = new HashMap<>();
int old = cart.getOrDefault(goods, 0);
cart.put(goods, old + num);
```

同一个商品对象加两次，会累加为 2。但如果 `new` 一个**编号相同的新对象**再放进去：

```java
menu.addToCart(new Goods("G001", "可口可乐", 3.00, 100), 1);
```

购物车里会**多出一条**记录，而不是累加到原来那条。

原因：HashMap 认定「是不是同一个键」靠的是 `hashCode()` 和 `equals()`。`Goods` 没有重写这两个方法，用的就是 Object 的默认实现——**比地址**。两个新对象地址不同，自然被当成两个键。

> 自定义对象当 Map 的键，必须重写 `hashCode` 和 `equals`，否则看起来一样也认不出来。

## List 与 Map 的适用场景

- `List`：适合有顺序、要遍历的场景（商品列表、订单列表）；
- `Map`：适合按键快速取值（用户名找 User、商品找数量）。

## 小结

- 泛型把类型检查从运行期挪到编译期；
- `getOrDefault(key, 0) + 1` 是 Map 计数的惯用写法；
- 自定义对象当键要重写 `hashCode()` / `equals()`。