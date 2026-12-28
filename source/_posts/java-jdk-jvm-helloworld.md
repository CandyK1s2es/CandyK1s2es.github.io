---
title: Java 起步：JDK、JRE、JVM 与第一个 HelloWorld
date: 2026-04-24 08:50:00
categories: Java 基础
tags: [Java, 环境搭建]
description: JDK/JRE/JVM 三者的关系、PATH 与 JAVA_HOME 怎么配、javac 编译与 java 运行，以及 main 方法为什么那样写。
---

## JDK、JRE、JVM 是什么关系

刚学 Java 最容易搞混这三个缩写，其实它们是层层包含的：

- **JDK**（Java Development Kit）：开发工具包，包含 JRE 加上编译器 `javac` 等开发工具；
- **JRE**（Java Runtime Environment）：运行环境，包含 JVM 加核心类库；
- **JVM**（Java Virtual Machine）：真正执行字节码的那一层。

所以装了 JDK 就不用再单独装 JRE。

「一次编写，到处运行」真正负责跨平台的是 **JVM**：`javac` 只负责把 `.java` 编译成与平台无关的字节码 `.class`，把字节码翻译成当前系统机器指令的是 JVM。每个系统上装各自的 JVM，字节码本身不用改。

## 配环境变量：PATH 与 JAVA_HOME

装完 JDK 后，命令行敲 `java -version` 提示「不是内部或外部命令」，问题通常出在环境变量：

- `JAVA_HOME`：指向 JDK 的安装根目录（比如 `C:\Program Files\Java\jdk1.8.0_333`）；
- `PATH`：加上 `%JAVA_HOME%\bin`，这样在任何目录下都能调到 `javac` 和 `java`。

两个坑记录一下：

1. 如果 PATH 指到了 `jre\bin`，会出现「有 java、没有 javac」——因为 `javac` 只在 JDK 的 `bin` 里；
2. 改完环境变量**必须重新打开命令行窗口**才会生效。

验证安装成功：

```bash
java -version
javac -version
```

两条命令都能看到版本号就说明环境配好了。

## 第一个程序：HelloWorld

```java
public class HelloWorld {
    // main 方法是 Java 程序的入口
    public static void main(String[] args) {
        System.out.println("这是我的第一个 Java 程序！");
    }
}
```

编译与运行（两步是分开的）：

```bash
javac HelloWorld.java   # 生成 HelloWorld.class 字节码
java HelloWorld         # 运行，输出文字
```

## 几个一定要注意的规则

- **public 类的类名必须和文件名完全一致**（包括大小写）。把 `public class HelloWorld` 改成 `Hello` 而文件名不改，`javac` 会直接报 `class Hello is public, should be declared in a file named Hello.java`。
- **main 方法的签名是固定的**：`public static void main(String[] args)`，JVM 按这个签名找入口，少写 `String[] args` 就报找不到 main 方法。
- `String[] args` 用来接收命令行参数：执行 `java HelloWorld abc 123` 时，`args[0]` 是 `"abc"`，`args[1]` 是 `"123"`。
- 注释：`// 单行注释`，`/* 多行注释 */`；新手最容易踩的坑是把引号、分号打成中文全角符号，编译会报 `illegal character`。

## 小结

| 名词 | 一句话 |
| --- | --- |
| JDK | 开发工具包，带 `javac` |
| JRE | 运行环境，带类库 |
| JVM | 执行字节码，跨平台的关键 |
| `javac 文件名.java` | 编译，生成 `.class` |
| `java 类名` | 运行 |