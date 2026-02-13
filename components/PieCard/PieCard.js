Component({
  properties: {
    data: {
      type: Object,
      value: {
        passedDays: 0,
        percentage: 0
      }
    }
  },

  data: {
    remainingPercent: 100,
    isReady: false
  },

  lifetimes: {
    attached() {
      setTimeout(() => {
        this.initCanvas();
      }, 100);
    }
  },

  observers: {
    'data.percentage': function() {
      this.updateProgress();
      this.drawPie();
    }
  },

  methods: {
    initCanvas() {
      const query = this.createSelectorQuery();
      query.select('#pieCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (res[0] && res[0].node) {
            const canvas = res[0].node;
            const ctx = canvas.getContext('2d');
            const dpr = wx.getSystemInfoSync().pixelRatio;

            const size = res[0].width;
            canvas.width = size * dpr;
            canvas.height = size * dpr;
            ctx.scale(dpr, dpr);

            this.canvas = canvas;
            this.ctx = ctx;
            this.canvasSize = size;
            this.isReady = true;

            this.drawPie();
          }
        });
    },

    updateProgress() {
      const percentage = this.properties.data.percentage || 0;
      const remainingPercent = (100 - percentage).toFixed(1);
      this.setData({ remainingPercent });
    },

    drawPie() {
      if (!this.isReady || !this.ctx) return;

      const percentage = this.properties.data.percentage || 0;
      const ctx = this.ctx;
      const size = this.canvasSize;
      const center = size / 2;
      const radius = size * 0.4;
      const lineWidth = size * 0.15;

      ctx.clearRect(0, 0, size, size);

      // Background circle
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = lineWidth;
      ctx.stroke();

      // Progress circle
      const startAngle = -0.5 * Math.PI;
      const endAngle = startAngle + (percentage / 100) * 2 * Math.PI;

      ctx.beginPath();
      ctx.arc(center, center, radius, startAngle, endAngle);
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }
});
