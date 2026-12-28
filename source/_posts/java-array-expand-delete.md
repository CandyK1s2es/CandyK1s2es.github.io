---
title: Java 数组：动态扩容与移位删除
date: 2026-06-09 18:46:00
categories: Java 基础
tags: [Java, 数组]
description: 定长数组的容量和有效长度不是一回事：Arrays.copyOf 扩容、移位删除，以及为什么置空会留下洞。
---

数组在内存里是一块连续的空间，长度一旦创建就固定了。想让 DataStore 存下更多商品、能删掉某个商品，得自己处理扩容和移位。

## 用数组重写 DataStore

```java
public static Goods[] goodsArray = new Goods[10];
public static int goodsCount = 0;   // 当前有效商品数量
```

### 查找：只遍历有效部分

```java
public static Goods findByGoodsId(String goodsId) {
    for (int i = 0; i < goodsCount; i++) {
        if (goodsArray[i].getGoodsId().equals(goodsId)) {
            return goodsArray[i];
        }
    }
    return null;
}
```

### 添加：满了就扩容

```java
public static void addGoods(Goods goods) {
    if (goods == null) return;
    if (goodsCount == goodsArray.length) {
        goodsArray = Arrays.copyOf(goodsArray, goodsArray.length + 10);
        System.out.println("数组已扩容，当前容量：" + goodsArray.length);
    }
    goodsArray[goodsCount++] = goods;
}
```

`Arrays.copyOf(原数组, 新长度)` 会创建一个新数组，把原来的元素复制过去，多出来的位置是 `null`。

### 删除：移位而不是置空

```java
public static boolean deleteGoods(String goodsId) {
    int idx = -1;
    for (int i = 0; i < goodsCount; i++) {
        if (goodsArray[i].getGoodsId().equals(goodsId)) {
            idx = i;
            break;
        }
    }
    if (idx == -1) {
        System.out.println("要删除的商品不存在：" + goodsId);
        return false;
    }
    for (int i = idx; i < goodsCount - 1; i++) {
        goodsArray[i] = goodsArray[i + 1];   // 后面的元素整体前移
    }
    goodsArray[goodsCount - 1] = null;       // 末尾置空
    goodsCount--;
    return true;
}
```

如果只把中间那一位置成 `null` 就完事，后面的元素就「脱节」了：`goodsCount` 还是原来的数，遍历会走到 `null` 上，直接抛 `NullPointerException`。**数组的删除本质是搬家，不是擦掉**；计数和元素必须同步。

## 思考：数组的特点

- **按索引查快**：数组在堆上一次性申请一块连续空间，按索引取值只要「首地址 + 索引 × 元素大小」算一下就到，是常数时间；
- **增删慢**：中间插一个或删一个，后面的元素都要整体后移或前移，元素越多搬得越多；
- 如果长度固定为 10 且不做扩容判断，存第 11 个时会抛 `ArrayIndexOutOfBoundsException`——这是运行期才出现的错，所以扩容判断要写在存之前。

## 小结

| 操作 | 关键 |
| --- | --- |
| 扩容 | `Arrays.copyOf(arr, arr.length + 10)` |
| 删除 | 后面元素前移，末尾置 null，`count--` |
| 遍历 | 用有效长度 `goodsCount`，不是 `arr.length` |