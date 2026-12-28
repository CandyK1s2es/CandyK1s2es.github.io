---
title: Java 字符串与 StringBuilder：订单清单的拼接与解析
date: 2026-12-20 23:32:00
categories: Java 基础
tags: [Java, 字符串, StringBuilder]
description: 用 StringBuilder 拼订单清单、用 UUID 生成订单号、用 SimpleDateFormat 格式化时间，再把清单字符串解析回来。
---

## 生成订单：StringBuilder + UUID + 时间格式化

商品清单的格式约定为 `商品名*数量(单价)`，多个商品用逗号分隔：

```
可口可乐*2(3.0),农夫山泉*1(2.0)
```

```java
public Order saveOrder() {
    if (cartCount == 0) {
        System.out.println("购物车为空，无法生成订单");
        return null;
    }
    StringBuilder sb = new StringBuilder();
    double total = 0;
    for (int i = 0; i < cartCount; i++) {
        CartItem item = cart[i];
        if (i > 0) sb.append(",");
        sb.append(item.getGoods().getGoodsName())
          .append("*").append(item.getNum())
          .append("(").append(item.getGoods().getPrice()).append(")");
        total += item.getSubtotal();
    }
    String orderId = UUID.randomUUID().toString();
    String createTime = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date());

    Order order = new Order(orderId, username == null ? "顾客" : username,
            sb.toString(), total, OrderStatus.SETTLED);
    order.setCreateTime(createTime);
    order.printOrder("订单已保存");
    System.out.println("下单时间：" + createTime);
    clearCart();
    return order;
}
```

- `UUID.randomUUID().toString()`：生成全局唯一的订单号；
- `new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date())`：把当前时间格式化成字符串。

## 解析订单清单

把上面的字符串拆回来：先按逗号拆，再对每一段用 `indexOf` 和 `substring` 解析出名称、数量、单价。

```java
public void parseOrderInfo(String goodsInfo) {
    if (goodsInfo == null || goodsInfo.isEmpty()) {
        System.out.println("订单清单为空");
        return;
    }
    String[] parts = goodsInfo.split(",");
    for (String part : parts) {
        int starIdx = part.indexOf("*");
        int leftIdx = part.indexOf("(");
        int rightIdx = part.lastIndexOf(")");
        if (starIdx <= 0 || leftIdx <= starIdx || rightIdx <= leftIdx) {
            System.out.println("格式错误，无法解析：" + part);
            continue;
        }
        String name = part.substring(0, starIdx);
        int num = Integer.parseInt(part.substring(starIdx + 1, leftIdx));
        double price = Double.parseDouble(part.substring(leftIdx + 1, rightIdx));
        System.out.println("商品：" + name + "|数量：" + num + "|单价：" + price);
    }
}
```

## 为什么用 StringBuilder 而不是 +

- `String` 是不可变对象：每次 `+` 拼接都会新建一个对象，循环里用 `+` 会造出一堆临时对象；
- `StringBuilder` 内部是可扩容的数组，`append` 是往自己身上加，返回的还是它自己。

用 `+` 拼接时，编译器会临时建一个 `StringBuilder`，`append` 完再 `toString`——循环里这么干开销就大了。

## 这个格式的隐患

如果商品名本身包含逗号（比如「可乐,大瓶」），`split(",")` 会把它拆成两段，后面解析全错。更安全的做法：

- 换一个不会出现在商品名里的分隔符（比如 `|`）；
- 或者做转义；
- 或者直接用 JSON 这类有结构定义的格式。

## 小结

- 循环拼字符串用 `StringBuilder`；
- `UUID` 生成订单号，`SimpleDateFormat` 格式化时间；
- `split` + `indexOf` + `substring` 可以解析自定义格式，但要先想清楚分隔符会不会出现在内容里。