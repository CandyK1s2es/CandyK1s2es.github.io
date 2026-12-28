---
title: Java 继承与抽象类：用 BaseMenu 重构两个菜单
date: 2026-12-08 11:21:00
categories: Java 面向对象
tags: [Java, 继承, 抽象类]
description: 管理员菜单和顾客菜单长得几乎一样，把重复的读输入、校验逻辑提到抽象父类 BaseMenu，子类只负责自己的那一屏字。
---

两个菜单（管理员、顾客）里都有读输入、校验数字的逻辑，长得几乎一样，差别只在打印的那几行字。把公共部分提上去，就是继承。

## 抽象父类 BaseMenu

```java
package com.supermarket.menu;

import java.util.Scanner;

public abstract class BaseMenu {
    protected Scanner sc;

    public BaseMenu(Scanner sc) {
        this.sc = sc;
    }

    public int readInt(String fieldName) {
        while (true) {
            System.out.print("请输入" + fieldName + "：");
            String line = sc.nextLine().trim();
            try {
                return Integer.parseInt(line);
            } catch (NumberFormatException e) {
                System.out.println("输入格式错误，请输入整数");
            }
        }
    }

    public double readDouble(String fieldName) {
        while (true) {
            System.out.print("请输入" + fieldName + "：");
            String line = sc.nextLine().trim();
            try {
                return Double.parseDouble(line);
            } catch (NumberFormatException e) {
                System.out.println("输入格式错误，请输入数字");
            }
        }
    }

    public abstract void showMenu();   // 子类必须实现
}
```

## 子类：AdminMenu 与 CustomerMenu

```java
package com.supermarket.menu;

import java.util.Scanner;

public class AdminMenu extends BaseMenu {
    public AdminMenu(Scanner sc) {
        super(sc);
    }

    @Override
    public void showMenu() {
        System.out.println("========管理员菜单========");
        System.out.println("1. 商品入库");
        System.out.println("2. 商品上架/下架");
        System.out.println("3. 查询商品库存");
        System.out.println("4. 查看订单记录");
        System.out.println("0. 返回上级");
        System.out.println("========================");
    }
}
```

```java
public class CustomerMenu extends BaseMenu {
    public CustomerMenu(Scanner sc) {
        super(sc);
    }

    @Override
    public void showMenu() {
        System.out.println("========顾客菜单========");
        System.out.println("1. 扫码结算");
        System.out.println("2. 查询商品信息");
        System.out.println("3. 查看我的订单");
        System.out.println("0. 返回");
        System.out.println("=======================");
    }
}
```

## 几个关键规则

1. **抽象类不能被 new**：`new BaseMenu(sc)` 编译直接报错——它还有没实现的方法，Java 不允许创建这种「半成品」对象。
2. **子类必须实现所有抽象方法**：普通类继承抽象类，没实现 `showMenu()` 会报 `AdminMenu is not abstract and does not override abstract method showMenu()`。要么实现，要么子类自己也声明成 abstract。
3. **父类只有带参构造时，子类必须手写 `super(sc)`**：子类构造方法第一行默认会隐式调用 `super()`，而父类没有无参构造，编译器找不到可调用的就报错；得显式写 `super(sc)` 把 Scanner 交给父类。

## 小结

- 继承把公共的读输入、校验逻辑提到父类，子类只管自己那一屏字；
- 抽象方法是一份「必须完成的清单」，子类不实现编译不过；
- 父类没有无参构造时，子类构造方法要显式 `super(参数)`。