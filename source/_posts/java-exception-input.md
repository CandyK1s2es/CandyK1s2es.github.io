---
title: Java 异常处理：让用户输入不再让程序崩溃
date: 2026-09-06 23:26:00
categories: Java 进阶
tags: [Java, 异常]
description: 用 try-catch 包住 Integer.parseInt：捕获 NumberFormatException，循环重试，直到读到合法输入。
---

用户可能输入字母当数量、输入小数当整数。不处理的话程序直接红一片退出。这一篇用 `try-catch` 把输入兜住。

## 健壮的数字输入

```java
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
```

思路：`while (true)` 不断重试，`try` 里解析成功就 `return`，失败被 `catch` 接住并提示，循环继续。

## 不写 try-catch 会怎样

`NumberFormatException` 是运行时异常，编译阶段不会提醒。一旦输错，异常会一路往上抛，抛到 `main` 就由 JVM 打印堆栈并终止程序——用户看到一大片红字，前面填的数据也白填了。

## 只打印一句就够了吗

```java
catch (NumberFormatException e) {
    e.printStackTrace();   // 这只是把错打出来，等于什么都没处理
}
```

等于把错误吞掉了。该重试的就重试，该提示用户重新输入的就提示，该往上抛的还得抛。

## Exception 与 RuntimeException

- **RuntimeException**（非受检异常）：编译器不强制捕获，但不管的话会终止线程；
- **Exception** 里其余的受检异常：必须捕获或者继续 `throws`，否则编译不通过。

## finally

不管有没有异常都会执行的块，适合放「关资源、恢复状态」的代码：

```java
try {
    // 可能出错的代码
} catch (Exception e) {
    // 处理
} finally {
    // 一定执行
}
```

## 小结

- 所有来自用户的输入都不能信，转换处要兜住；
- `try-catch` + `while` 重试是读取数字的标准写法；
- `catch` 里别只 `printStackTrace`，要给出下一步动作。