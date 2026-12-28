---
title: Java DAO 数据访问层：分层、判空与 import
date: 2025-09-14 19:52:00
categories: Java 进阶
tags: [Java, DAO, 分层]
description: 在 DataStore 之上再包一层 GoodsDao：业务代码为什么不直接碰数据仓库，data access object 的分层思想。
---

`DataStore` 解决了「大家看同一份数据」，`GoodsDao` 要解决的是另一个问题：**数据怎么来的，不让业务代码知道**。

## 定义 GoodsDao

```java
package com.supermarket.dao;

import com.supermarket.entity.Goods;
import com.supermarket.store.DataStore;

public class GoodsDao {
    // 按编号查询商品
    public Goods findByGoodsId(String id) {
        return DataStore.findByGoodsId(id);
    }
}
```

测试类：

```java
package com.supermarket.test;

import com.supermarket.dao.GoodsDao;
import com.supermarket.entity.Goods;

public class DaoDemo {
    public static void main(String[] args) {
        GoodsDao dao = new GoodsDao();
        String[] ids = {"G002", "G999"};
        for (String id : ids) {
            Goods goods = dao.findByGoodsId(id);
            if (goods != null) {
                System.out.println("商品编号：" + goods.goodsId);
                System.out.println("商品名称：" + goods.goodsName);
                System.out.println("商品单价：" + goods.price);
                System.out.println("商品库存：" + goods.stock);
            } else {
                System.out.println("未找到该商品");
            }
        }
    }
}
```

## 为什么要多「包一层」

`GoodsDao.findByGoodsId` 内部只是调了 `DataStore.findByGoodsId`，看起来多此一举，其实是为了以后好换：

- 现在数据放在内存，将来换成数据库或文件，**只要改 DAO 里的实现**，业务代码一行都不用动；
- 业务层只看 DAO 的方法签名，不关心数据从哪来，职责也更清楚。

**DAO** 的全称是 Data Access Object（数据访问对象）。它的核心思想「分层」解决的是业务和数据搅在一起的问题：分层之后，数据只在一个地方改，业务和数据可以各自演进、各自测试。

## 两个小坑

**坑一：忘了 import**

`GoodsDao` 里用到了 `DataStore`，但它俩在不同包，必须写 `import com.supermarket.store.DataStore;`。漏了 import 编译根本没过，跑的还是上一次的旧 `.class`——结果看起来就像「隔了一层就查不到了」。运行结果和预期不一致时，先确认跑的是不是最新编译的代码。

**坑二：不判空直接点字段**

查 G999 返回的是 `null`，`null` 上没有 `goodsName` 这个字段，一访问就抛 `NullPointerException`，程序直接终止。先判空，查不到走提示分支。

## 小结

- DAO = 数据访问对象，把「如何存取数据」屏蔽在内部；
- 业务代码只依赖 DAO 的方法签名；
- 换存储方式只改 DAO，业务不动；
- 查询结果先判空；跨包记得 import。