---
title: Java Scanner 输入与字符串比较：模拟登录的两个坑
date: 2026-06-17 20:33:00
categories: Java 基础
tags: [Java, Scanner, 字符串]
description: 用 Scanner 读用户名和密码做模拟登录，重点讲清 == 与 equals 的区别、trim() 与常量放前面的写法。
---

在「进入登录页面」之后，用 `Scanner` 读用户名和密码，再和固定的管理员账号比对，就是一个最小可用的登录校验。

## 代码

```java
import java.util.Scanner;

public class LoginDemo {
    private String adminUser = "admin";
    private String adminPass = "admin123";

    public void login() {
        Scanner sc = new Scanner(System.in);
        System.out.print("请输入用户名：");
        String username = sc.nextLine();
        System.out.print("请输入密码：");
        String password = sc.nextLine();

        if (adminUser.equals(username) && adminPass.equals(password)) {
            System.out.println("管理员登录成功！");
        } else {
            System.out.println("用户名或密码错误！");
        }
    }
}
```

## 坑一：字符串比较必须用 equals，不能用 ==

- `==` 比较的是**两个变量是不是指向同一个对象**（地址）；
- `equals()` 是 String 重写过的方法，比较的是**字符内容**。

`"admin"` 这个字面量和键盘输入的 `"admin"` 是两个不同的对象，地址不同，`==` 会返回 `false`。所以比较字符串一律用 `equals()`。

写完顺序也有讲究，常量放前面：

```java
if ("admin".equals(username)) { ... }   // 推荐
if (username.equals("admin")) { ... }   // username 为 null 时会空指针
```

## 坑二：前后空格会让比较失败

`equals` 是逐字符比较，空格也算一个字符。`" admin "` 和 `"admin"` 不相等。注册和登录两边都要做 `trim()`：

```java
String username = sc.nextLine().trim();
```

如果比较总是失败，把实际值打印出来照一下最省事：

```java
System.out.println("[" + username + "]");
```

方括号能帮你看到那些看不见的空格或换行。

## 补充：登录循环的安全退出

如果用户一直输错，外层又是 `while (true)` 且没有退出分支，程序会一直转下去。安全的做法是：

- 留一个明确的退出选项（比如输入 0 返回上一级）；
- 加错误计数，连续错三次就退回主菜单。

## 小结

- 字符串比较用 `equals()`，常量写在前面防空指针；
- 输入先 `trim()` 去首尾空格；
- 比较失败先打印实际值，比猜快得多。