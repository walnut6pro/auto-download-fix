(async function() {
  const DEFAULT_PREFIX = 'http://188.77.0.147:8088/heqms/servlet/DownServlet?fid=';
  let prefix = DEFAULT_PREFIX;
  try {
    const result = await chrome.storage.sync.get('prefix');
    if (result && result.prefix) {
      prefix = result.prefix;
    }
  } catch (e) {
    // 读取存储失败，使用默认前缀
  }

  document.addEventListener('click', function(e) {
    const target = e.target.closest('span.nafpage');
    if (!target) return;

    const onclickAttr = target.getAttribute('onclick');
    if (!onclickAttr) return;

    const match = onclickAttr.match(/openFile\s*\(\s*['"]([^'"]+)['"]\s*\)/);
    if (!match) return;

    e.preventDefault();
    e.stopPropagation();

    const fileId = match[1];
    const downloadUrl = prefix + fileId;

    // 通知 background 在新标签页中打开下载链接
    chrome.runtime.sendMessage({ type: 'OPEN_DOWNLOAD', url: downloadUrl });
  }, true);
})();