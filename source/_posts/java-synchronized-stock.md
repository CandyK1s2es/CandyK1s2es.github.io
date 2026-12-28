---
title: Java synchronized：锁对象与解决库存超卖
date: 2026-11-18 19:43:00
categories: Java 进阶
tags: [Java, 多线程, synchronized]
description: 把「判断库存 + 扣减」合并成一个 synchronized 方法，复跑 20 个线程，库存不再为负。
---

超卖的根因是「判断」和「扣减」之间被别的线程插进来了。解决办法：把这两步合成一步，并让同一时刻只有一个线程能进来。

## 在 Goods 里加一个同步方法

```java
public synchronized boolean reduceOne() {
    if (stock > 0) {
        stock--;
        return true;
    }
    return false;
}
```

`synchronized` 修饰实例方法时，锁的是**当前对象（this）**。任何线程要执行它，得先拿到这个 Goods 对象的锁；拿到锁之后从判断到扣减，中间不会被别的线程打断——这叫**原子性**。

## 线程任务改为调用 reduceOne

```java
public class SyncTask implements Runnable {
    private Goods goods;

    public SyncTask(Goods goods) {
        this.goods = goods;
    }

    @Override
    public void run() {
        if (goods.reduceOne()) {
            System.out.println(Thread.currentThread().getName()
                    + " 抢购成功，剩余库存：" + goods.getStock());
        } else {
            System.out.println(Thread.currentThread().getName()
                    + " 抢购失败，库存不足");
        }
    }
}
```

测试类换成 20 个 `SyncTask` 线程，`join` 全部结束后打印最终库存。结果：**库存最小为 0**，不再出现负数。

## synchronized 的三种写法

| 写法 | 锁的对象 |
| --- | --- |
| `synchronized` 修饰实例方法 | this |
| `synchronized` 修饰静态方法 | 类对象（Class） |
| `synchronized (obj) { ... }` | 括号里的对象 |

```java
synchronized (goods) {
    goods.setStock(goods.getStock() - 1);
}
```

## 几个容易搞混的地方

- **打印顺序乱是正常的**：线程调度是随机的，所以「线程-7」可能比「线程-2」先打印；
- **锁的粒度**：锁的范围越大，能进临界区的线程越少，吞吐越低。只把必须同进同出的几行放进同步块就好；
- **锁必须锁同一个对象**：每个线程如果各自 `new Object()` 当锁，等于没锁。

## 小结

- `synchronized` 让同一时刻只有一个线程能进入临界区；
- 把「判断 + 修改」合并成一个原子操作，超卖就消失了；
- 实例方法锁 this，静态方法锁 Class，代码块锁括号里的对象。