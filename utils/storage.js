const STORAGE_KEY = 'thirty_thousand_days_user_data';

function saveUserData(data) {
  try {
    wx.setStorageSync(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('保存数据失败:', e);
  }
}

function getUserData() {
  try {
    const data = wx.getStorageSync(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('读取数据失败:', e);
  }
  return null;
}

function clearUserData() {
  try {
    wx.removeStorageSync(STORAGE_KEY);
  } catch (e) {
    console.error('清除数据失败:', e);
  }
}

module.exports = {
  saveUserData,
  getUserData,
  clearUserData
};
