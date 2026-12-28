---
title: Java 多态与向上转型：一行 menu.start() 打出两套菜单
date: 2026-09-05 19:24:00
categories: Java 面向对象
tags: [Java, 多态, 向上转型]
description: 在 BaseMenu 里加 start()，用父类引用指向子类对象：编译看左边，运行看右边，这就是多态。
---

在 `BaseMenu` 里加一个 `start()` 方法，把「显示菜单 → 读选择 → 处理」的循环统一起来，然后登录分发的地方只写一行 `menu.start()`。

## BaseMenu 增加 start()

```java
public void start() {
    while (true) {
        showMenu();                    // 调用的是子类重写后的版本
        int choice = readInt("操作编号");
        if (choice == 0) {
            System.out.println("正在退出菜单...");
            break;
        }
        handleChoice(choice);
    }
}
```

## 改造分发逻辑

```java
public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    BaseMenu menu = login(sc);
    if (menu != null) {
        menu.start();
    }
    sc.close();
}

public static BaseMenu login(Scanner sc) {
    // 管理员账号密码正确 → return new AdminMenu(sc);
    // 普通顾客 → return new CustomerMenu(sc);
    // 用户名或密码错误 → return null;
}
```

改造前是直接 `new AdminMenu(sc).start()` 或 `new CustomerMenu(sc).start()`；改造后：

```java
BaseMenu menu = new AdminMenu(sc);
menu.start();
```

同一个 `menu.start()` 调用，管理员跑出管理员菜单，顾客跑出顾客菜单。

## 向上转型

`BaseMenu menu = new AdminMenu(sc);` 右边创建的是子类对象，左边却用父类声明——把子类对象赋给父类引用，叫**向上转型**，是自动完成的。

它的优点：

- 调用方只依赖 `BaseMenu`，写一次 `menu.start()` 就能跑两套菜单；
- 以后要加一个「店长菜单」，只要它也继承 BaseMenu，分发那行代码一行都不用改。

## 动态绑定：编译看左边，运行看右边

- **编译期**：只按引用类型 `BaseMenu` 检查有没有 `start()` 这个方法；
- **运行期**：JVM 看堆里真实的对象类型，去找它重写过的 `showMenu()`。

这种机制叫**动态绑定**（运行时绑定），体现的就是多态：同一句调用，不同对象有不同表现。

## 两个容易迷糊的点

1. **父类引用看不到子类特有的方法**。`menu` 声明成 `BaseMenu` 之后，只能调用 BaseMenu 里有的方法；要用 AdminMenu 自己新增的方法，得先向下转型：`((AdminMenu) menu).showMenu()`。
2. **验证真实类型**：`System.out.println(menu.getClass().getName());` 可以打印出运行时它到底是什么类。

## 小结

- 向上转型：`父类 引用 = new 子类();`；
- 动态绑定：编译看左边（能不能调），运行看右边（实际调哪个）；
- 多态让分发逻辑只依赖抽象，加新角色不用改旧代码。