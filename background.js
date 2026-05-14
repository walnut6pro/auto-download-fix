const DEFAULT_PREFIX = 'http://188.77.0.147:8088/heqms/servlet/DownServlet?fid=';

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get({ prefix: DEFAULT_PREFIX }, (items) => {
    if (!items.prefix) {
      chrome.storage.sync.set({ prefix: DEFAULT_PREFIX });
    }
  });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'OPEN_DOWNLOAD' && message.url) {
    chrome.tabs.create({ url: message.url });
  }
});