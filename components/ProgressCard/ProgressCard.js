Component({
  properties: {
    data: {
      type: Object,
      value: {
        percentage: 0,
        passedDays: 0,
        remainingDays: 30000
      }
    }
  },

  data: {
    circumference: 0,
    dashOffset: 0
  },

  lifetimes: {
    attached() {
      this.updateProgress();
    }
  },

  observers: {
    'data.percentage': function() {
      this.updateProgress();
    }
  },

  methods: {
    updateProgress() {
      const percentage = this.properties.data.percentage || 0;
      const circumference = 2 * Math.PI * 100;
      const dashOffset = circumference * (1 - percentage / 100);
      this.setData({ circumference, dashOffset });
    }
  }
});
