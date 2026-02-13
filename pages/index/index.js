const { calculateLifeData } = require('../../utils/date');
const { saveUserData, getUserData } = require('../../utils/storage');

Page({
  data: {
    age: 25
  },

  onLoad() {
    const savedData = getUserData();
    if (savedData) {
      const data = calculateLifeData(savedData.birthday);
      this.setData({ age: data.age });
    }
  },

  onAgeChange(e) {
    this.setData({ age: e.detail.value });
  },

  onAgeChangeEnd(e) {
    this.setData({ age: e.detail.value });
  },

  start() {
    const birthYear = new Date().getFullYear() - this.data.age;
    const birthday = `${birthYear}-01-01`;
    const data = calculateLifeData(birthday);

    saveUserData({
      birthday,
      lastUpdated: Date.now()
    });

    wx.navigateTo({
      url: `/pages/display/display?birthday=${birthday}`
    });
  }
});
