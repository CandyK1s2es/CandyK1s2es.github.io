/* 生成后补一个 .nojekyll，避免 GitHub Pages 用 Jekyll 处理我们的目录 */
hexo.extend.filter.register('after_generate', function () {
  var fs = require('fs');
  var path = require('path');
  var target = path.join(hexo.public_dir, '.nojekyll');
  try { fs.writeFileSync(target, ''); } catch (e) { /* 忽略 */ }
});
