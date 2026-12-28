---
title: Java 成员变量的默认值与 User 实体类
date: 2026-06-28 21:11:00
categories: Java 面向对象
tags: [Java, 类与对象]
description: 用 User 实体类认识成员变量的默认值、构造方法与直接访问字段，顺带对比局部变量的差别。
---

`User` 是「顾客账号」实体类，用来保存用户编号、用户名和密码。

## 定义 User 类

```java
public class User {
    public int userId;
    public String username;
    public String password;

    public User() {}

    public User(String username, String password) {
        this.username = username;
        this.password = password;
    }
}
```

测试类：

```java
public class UserTest {
    public static void main(String[] args) {
        User user = new User("xiaoming", "123456");
        System.out.println("用户编号：" + user.userId);   // 0
        System.out.println("用户名：" + user.username);   // xiaoming
        System.out.println("密码：" + user.password);     // 123456

        user.username = "xiaohong";
        System.out.println("修改后的用户名：" + user.username);
    }
}
```

注意 `userId` 没有显式赋值，输出的却是 `0`。

## 成员变量的默认值

成员变量在 `new` 对象时会自动被赋予默认值：

| 类型 | 默认值 |
| --- | --- |
| 整型（byte / short / int / long） | 0 |
| 浮点（float / double） | 0.0 |
| boolean | false |
| char | `'\u0000'` |
| 引用类型（String、数组、对象） | null |

**局部变量没有这个待遇**：方法里的局部变量不赋值就直接使用，编译会报错。

## 思考题速答

1. **`this.username = username` 两边分别指什么？** 等号右边是构造方法的参数（局部变量），左边加了 `this` 才是当前对象的成员变量。省略 `this` 两边都指参数，对象的 `username` 还是 `null`。
2. **构造方法可以反复调用吗？** 不能。构造方法只在 `new` 时由系统调用一次，之后没法写「对象名.构造方法()」。要给已有对象重新赋值，得另外写 set 方法。

## 小结

- 成员变量有默认值（0、0.0、false、null），局部变量没有；
- 带参构造用来在创建对象时完成初始化；
- 同名赋值写 `this.`，字段默认值可以帮你验证赋值到底有没有生效。