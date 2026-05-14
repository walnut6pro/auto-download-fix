const DEFAULT_PREFIX = 'http://188.77.0.147:8088/heqms/servlet/DownServlet?fid=';

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('prefixInput');
  const saveBtn = document.getElementById('saveBtn');
  const status = document.getElementById('status');

  chrome.storage.sync.get({ prefix: DEFAULT_PREFIX }, (items) => {
    input.value = items.prefix;
  });

  saveBtn.addEventListener('click', () => {
    const newPrefix = input.value.trim();
    if (!newPrefix) {
      status.textContent = '前缀不能为空';
      return;
    }
    chrome.storage.sync.set({ prefix: newPrefix }, () => {
      status.textContent = '已保存！下次点击将使用新前缀。';
      setTimeout(() => { status.textContent = ''; }, 2000);
    });
  });
});