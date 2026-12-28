---
title: Java final 关键字：常量、不可变引用与 final 类
date: 2025-10-02 19:42:00
categories: Java 基础
tags: [Java, final]
description: final 修饰变量、方法、类分别是什么效果；final 锁的是引用不是内容；为什么 DataStore 要配 private 构造加 final。
---

`final` 是「最终」的意思，放在不同位置效果不同。

## 1. final 修饰变量：常量

```java
public class MainMenu {
    public static final String ADMIN_USER = "admin";
    public static final String ADMIN_PASS = "admin123";
}
```

- 基本类型：值一旦赋值就不能再改；
- 引用类型：**锁的是引用**——这个变量不能再指向别的对象，但对象内部的属性照样能改。

```java
public static final List<String> L = new ArrayList<>();
L.add("a");        // ✅ 可以，改的是对象内容
// L = new ArrayList<>();   // ❌ 报错：无法为最终变量赋值
```

想让对象内容也不可变，得把它设计成不可变类（字段全 final、不提供 setter）。

## 2. final 修饰方法：不能被子类重写

```java
public final void printInfo() { ... }
```

子类想 `@Override` 这个方法会编译报错。

## 3. final 修饰类：不能被继承

```java
public final class DataStore { ... }
```

写了 `class MyStore extends DataStore` 会直接报错：DataStore 是 final 的，不能被继承。

## 为什么 DataStore 要 private 构造 + final

```java
public final class DataStore {
    private DataStore() {}
    // 全部 static 成员...
}
```

- `private` 构造方法：外部 new 不出来，保证全系统只有类里预置的那一份数据；
- `final` 修饰类：别的类继承不了，防止通过继承覆盖或篡改它的静态数据。

两个一起用，等于把这个数据仓库彻底锁死成唯一而且不可派生。

## 小结

| 位置 | 效果 |
| --- | --- |
| `final` 变量 | 只能赋值一次；引用类型锁的是引用 |
| `final` 方法 | 不能被重写 |
| `final` 类 | 不能被继承 |