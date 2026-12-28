'use strict';

const { stripHTML } = require('hexo-util');

/**
 * 全站搜索索引：/search.json
 * 字段：title / url / date / time / categories / tags / content（纯文本摘要）
 */
hexo.extend.generator.register('site-search-index', function (locals) {
  const root = hexo.config.root || '/';
  const posts = locals.posts.sort('-date');
  const data = posts.map(function (post) {
    const raw = stripHTML(post.content || '').replace(/\s+/g, ' ').trim();
    return {
      title: post.title,
      url: root + post.path,
      date: post.date.format('YYYY-MM-DD'),
      time: post.date.valueOf(),
      categories: post.categories ? post.categories.toArray().map(function (c) { return c.name; }) : [],
      tags: post.tags ? post.tags.toArray().map(function (t) { return t.name; }) : [],
      content: raw.slice(0, 600)
    };
  });

  return {
    path: 'search.json',
    data: JSON.stringify(data)
  };
});
