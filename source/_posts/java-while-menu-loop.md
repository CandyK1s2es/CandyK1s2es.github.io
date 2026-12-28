---
title: Java 流程控制：while(true) 主菜单循环与 if-else 分支
date: 2026-08-03 14:14:00
categories: Java 基础
tags: [Java, 流程控制]
description: 用 while(true) 包住菜单、用 Scanner 读取选择、用 if-else 分支处理，并让 0 正确退出循环。
---

一个能用的命令行菜单，结构其实就三层：**循环包住界面，界面里读输入，输入后走分支**。

## 菜单循环的基本框架

```java
import java.util.Scanner;

public class Main2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (true) {
            System.out.println("=========================");
            System.out.println("欢迎使用无人超市结算系统");
            System.out.println("=========================");
            System.out.println("1. 用户登录");
            System.out.println("0. 退出系统");
            System.out.print("请输入选项：");

            int choice = sc.nextInt();
            if (choice == 1) {
                System.out.println("进入登录页面...");
            } else if (choice == 0) {
                System.out.println("欢迎下次光临，再见！");
                break;
            } else {
                System.out.println("选择无效，请重新输入！");
            }
        }
        sc.close();
    }
}
```

三个要点：

- `while (true)` 是死循环，靠里面的 `break` 退出；
- `break` 只能在循环或 switch 里用，它会立刻结束当前这一层循环；
- 输入非法选项时输出提示，下一轮循环会重新显示菜单，自然形成「一直提示直到合法」。

## while(true) 与 while(choice != 0) 的区别

也可以不用 `while(true)`，把条件写在循环头上：

```java
int choice = -1;
while (choice != 0) {
    // 显示菜单，读入 choice
}
```

区别在于：

- `while (true)`：先无条件进入循环，靠 `break` 退出；
- `while (choice != 0)`：进循环前先判断一次，所以 `choice` 必须先初始化；要是初始值碰巧是 0，一次都不会执行。

## Scanner 的两个坑

**坑一：`nextInt()` 与 `nextLine()` 混用**

`nextInt()` 只读取数字，不读走数字后面的回车。若后面再调用 `nextLine()`，它读到的就是一个空串。解决办法是统一用 `nextLine()` 再配合 `Integer.parseInt`：

```java
int choice = Integer.parseInt(sc.nextLine().trim());
```

或者在 `nextInt()` 之后手动 `sc.nextLine()` 把换行符吃掉。

**坑二：输入的不是数字**

用户输入 `abc` 时，`nextInt()` 会抛出 `InputMismatchException`，程序直接退出。稳妥的做法：

```java
String line = sc.nextLine().trim();
try {
    int choice = Integer.parseInt(line);
} catch (NumberFormatException e) {
    System.out.println("请输入数字！");
}
```

## 小结

- 主菜单 = `while` + 输出 + 读输入 + `if-else`；
- 退出用 `break`，也可以把条件放在 `while` 的括号里；
- `nextInt()` 与 `nextLine()` 不要混用；输入的字符串可能不是数字，要处理。