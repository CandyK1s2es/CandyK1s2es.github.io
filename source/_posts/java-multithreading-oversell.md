---
title: Java 多线程：20 个线程抢 10 件库存的超卖复现
date: 2026-03-22 09:52:00
categories: Java 进阶
tags: [Java, 多线程]
description: 用 Runnable 写结算任务、启动 20 个线程同时抢 10 件库存，复现超卖；顺带说清竞态条件和 sleep 的作用。
---

同一件库存 10 的商品，20 个收银线程同时去扣减，不加任何同步会怎样？

## 多线程基础：Thread 与 Runnable

- 实现 `Runnable` 接口、重写 `run()`：定义「线程要做什么」；
- 用 `new Thread(runnable).start()` 启动线程；
- `t.join()`：等这条线程跑完再继续往下走。

## 结算任务 SettlementTask

```java
package com.supermarket.thread;

import com.supermarket.entity.Goods;
import com.supermarket.store.DataStore;

public class SettlementTask implements Runnable {
    private Goods goods;

    public SettlementTask(Goods goods) {
        this.goods = goods;
    }

    @Override
    public void run() {
        if (goods.getStock() > 0) {
            try {
                Thread.sleep(10);   // 放大并发窗口
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            goods.setStock(goods.getStock() - 1);
            System.out.println(Thread.currentThread().getName()
                    + " 抢购成功，剩余库存：" + goods.getStock());
        } else {
            System.out.println(Thread.currentThread().getName()
                    + " 抢购失败，库存不足");
        }
    }
}
```

## 20 个线程抢 10 件

```java
package com.supermarket.test;

import com.supermarket.entity.Goods;
import com.supermarket.store.DataStore;
import com.supermarket.thread.SettlementTask;

public class OverSellTest {
    public static void main(String[] args) throws InterruptedException {
        DataStore.init();   // 库存被重置为 10
        Goods g001 = DataStore.findByGoodsId("G001");
        System.out.println("抢购开始前库存：" + g001.getStock());

        Thread[] threads = new Thread[20];
        for (int i = 0; i < threads.length; i++) {
            threads[i] = new Thread(new SettlementTask(g001), "线程-" + i);
            threads[i].start();
        }
        for (Thread t : threads) {
            t.join();
        }
        System.out.println("抢购结束，最终库存：" + g001.getStock());
    }
}
```

实际跑出来，最终库存是 **-3** 之类的小于 0 的值——比 10 件多卖了好几件。

## 为什么超卖

**竞态条件**：多个线程同时读写同一份库存。

1. 线程 A 判断 `getStock() > 0`（此时库存为 1），进入 if；
2. 还没扣减，线程 B 也判断 `getStock() > 0`（也是 1），进入 if；
3. A、B 分别执行 `setStock(stock - 1)`，各自写回 0……

两个线程都认为「还有货」，扣减次数就超过了库存。

`Thread.sleep(10)` 的作用就是**放大时间窗口**：判断和扣减之间隔一会儿，其他线程有机会插进来。

根因：`getStock()` 和 `setStock()` 是两个独立操作，**不是原子操作**。

## 小结

- `implements Runnable` + `new Thread(...).start()` 是启动线程最基本的方式；
- 多个线程读写同一份共享数据会出现竞态条件；
- `sleep` 让人为拉长窗口，更容易复现。