const { calculateLifeData } = require('../../utils/date');

Page({
  data: {
    lifeData: {
      birthday: '',
      age: 0,
      totalDays: 30000,
      passedDays: 0,
      remainingDays: 30000,
      percentage: 0,
      years: 0,
      months: 0,
      days: 0
    },
    animatedPassed: 0,
    animatedRemaining: 30000,
    currentIndex: 0,
    inspirations: [
      '今天是你余生中最年轻的一天',
      '你无法控制时间，但可以把握当下',
      '生命不在于长度，而在于深度',
      '每一天都是生命的礼物'
    ],
    navHeight: 0,
    statusBarHeight: 0
  },

  onLoad(options) {
    const systemInfo = wx.getSystemInfoSync();
    const menuButtonInfo = wx.getMenuButtonBoundingClientRect();
    const statusBarHeight = systemInfo.statusBarHeight;
    const navHeight = menuButtonInfo.bottom + (menuButtonInfo.top - statusBarHeight);

    const birthday = options.birthday;
    if (birthday) {
      const lifeData = calculateLifeData(birthday);
      lifeData.percentage = parseFloat(lifeData.percentage.toFixed(1));
      this.setData({ 
        lifeData,
        navHeight,
        statusBarHeight
      });
      this.animateNumbers(lifeData.passedDays, lifeData.remainingDays);
    }
  },

  onSlideChange(e) {
    this.setData({ currentIndex: e.detail.current });
  },

  goToSlide(e) {
    const index = parseInt(e.currentTarget.dataset.index);
    this.setData({ currentIndex: index });
  },

  animateNumbers(targetPassed, targetRemaining) {
    const duration = 1500;
    const startTime = Date.now();
    const startPassed = 0;
    const startRemaining = 30000;
    const diffPassed = targetPassed - startPassed;
    const diffRemaining = targetRemaining - startRemaining;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const animatedPassed = Math.round(startPassed + diffPassed * easeOut);
      const animatedRemaining = Math.round(startRemaining + diffRemaining * easeOut);

      this.setData({
        animatedPassed,
        animatedRemaining
      });

      if (progress < 1) {
        setTimeout(tick, 16);
      }
    };

    tick();
  }
});
