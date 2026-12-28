---
title: Java main 方法与控制台菜单排版
date: 2026-04-08 15:17:00
categories: Java 基础
tags: [Java, 基础语法]
description: 用 System.out.println 打印一个主菜单欢迎界面，聊聊控制台对齐的几种做法和全角符号的坑。
---

「无人超市结算系统」的第一个界面不读输入、不做判断，只是用输出语句在控制台上画出一屏菜单。

## 把菜单打印出来

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("========================================");
        System.out.println("        欢迎使用 无人超市结算系统");
        System.out.println("========================================");
        System.out.println("        1. 用户登录");
        System.out.println("        0. 退出系统");
        System.out.println("========================================");
    }
}
```

`System.out.println()` 输出后自动换行，`System.out.print()` 输出后不换行。

## 控制台怎么对齐

「1. 用户登录」总是偏左，是控制台排版最常见的烦恼。常见做法有三种：

1. **手数空格**——看着直接，其实最不可靠：中文字符占两个宽度，英文占一个，混排根本数不准；
2. **`String.format` 定宽**——用格式串控制宽度和对齐；
3. **循环拼串**——比如把分隔线写成固定 40 个等号：

```java
String line = "=".repeat(40);   // JDK 11+，老版本可以用循环拼
System.out.println(line);
```

## 新手最容易踩的坑：全角符号

代码里的引号、分号、括号都必须是**英文半角**。写成了中文的 `“”` 或 `；`，编译时会报 `illegal character`。

## 思考：菜单打印出来之后

现在菜单只是「打印出来」，用户还不能真正选择。下一步需要：

- 用 `java.util.Scanner` 读取键盘输入；
- 用 `if-else` 或 `switch` 判断用户选了什么；
- 外面再套一层循环，让用户能反复选择。

另外，如果每个菜单前都要加分隔线，到处复制 `println` 不好维护——把分隔线抽成 `printLine()` 方法，或者把整屏菜单写进 `showMenu()`，调用一次出一屏。

## 小结

- `System.out.println` 是控制台输出的基础；
- 对齐别硬数空格，推荐 `String.format` 或循环拼串；
- 代码里的引号、分号一定用半角。