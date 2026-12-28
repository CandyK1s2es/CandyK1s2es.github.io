---
title: Java 内部类：购物车条目 CartItem 与 this$0
date: 2026-07-15 11:36:00
categories: Java 面向对象
tags: [Java, 内部类]
description: 在 CustomerMenu 里定义成员内部类 CartItem：它凭什么能访问外部类的私有属性，静态内部类又差在哪。
---

购物车里的「一条条目」只服务于 `CustomerMenu`，外面用不着。这种小结构最适合写成内部类。

## 成员内部类 CartItem

```java
public class CustomerMenu extends BaseMenu {
    private CartItem[] cart = new CartItem[50];
    private int cartCount = 0;

    public class CartItem {
        private Goods goods;
        private int num;

        public CartItem(Goods goods, int num) {
            this.goods = goods;
            this.num = num;
        }

        public double getSubtotal() {
            return goods.getPrice() * num;
        }

        public Goods getGoods() { return goods; }
        public int getNum() { return num; }
        public void setNum(int num) { this.num = num; }
    }
}
```

## 加入购物车

```java
public void addToCart(Goods goods, int num) {
    if (goods == null || num <= 0) {
        System.out.println("商品不存在或者数量不合法");
        return;
    }
    for (int i = 0; i < cartCount; i++) {
        if (cart[i].getGoods().getGoodsId().equals(goods.getGoodsId())) {
            cart[i].setNum(cart[i].getNum() + num);
            System.out.println("已累加：" + goods.getGoodsName() + "，当前数量：" + cart[i].getNum());
            return;
        }
    }
    if (cartCount >= cart.length) {
        System.out.println("购物车已满");
        return;
    }
    cart[cartCount++] = new CartItem(goods, num);
    System.out.println("已加入购物车：" + goods.getGoodsName() + "x" + num);
}
```

## 内部类能访问外部类的私有属性？

能。`CartItem` 里可以直接写 `CustomerMenu.this.username`，甚至直接写 `username`。

这是编译器干的：它给内部类加了一个指向外部类对象的隐藏引用，字节码里叫 `this$0`。访问外部成员就是顺着这个引用找过去的。用 `javap` 看内部类的字段，能看到这个引用。

## 静态内部类差在哪

给 `CartItem` 加上 `static` 变成静态内部类后，它**不持有外部类的实例引用**，编译时就拿不到 `this$0`，用它访问 `username` 会报「无法从静态上下文中引用非静态变量」。除非在方法里传一个 `CustomerMenu` 对象进来。

## 外部怎么创建内部类对象

非静态内部类要先有外部类对象，语法是：

```java
CustomerMenu menu = new CustomerMenu(sc);
CustomerMenu.CartItem item = menu.new CartItem(goods, 2);
```

所以在实际代码里，通常是给外部类提供一个方法（如 `addToCart`）内部去 new，外部只管调方法。

## 小结

- 成员内部类依附于外部类对象，能访问外部类的私有成员（靠隐藏引用 `this$0`）；
- 静态内部类不持有外部实例，不能直接访问外部实例变量；
- 外部创建非静态内部类：`外部对象.new 内部类()`。