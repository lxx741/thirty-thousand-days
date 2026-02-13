Component({
  properties: {
    data: {
      type: Object,
      value: {
        passedDays: 0,
        totalDays: 30000
      }
    }
  },

  data: {
    COLS: 50,
    ROWS: 600, // 50 * 600 = 30000
    cellSize: 5,
    cellGap: 2,
    isReady: false,
    canvasStyleWidth: '100%',
    canvasStyleHeight: '0px'
  },

  lifetimes: {
    attached() {
      // Use a longer delay to ensure layout is finished
      setTimeout(() => {
        this.initCanvas();
      }, 300);
    }
  },

  observers: {
    'data.passedDays': function() {
      if (this.isReady) {
        this.drawGrid();
      }
    }
  },

  methods: {
    initCanvas() {
      const query = this.createSelectorQuery();
      query.select('#gridCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (res[0] && res[0].node) {
            const canvas = res[0].node;
            const ctx = canvas.getContext('2d');
            const dpr = wx.getSystemInfoSync().pixelRatio;

            // Calculate dimensions
            const { COLS, ROWS, cellSize, cellGap } = this.data;
            const padding = 10;
            const canvasWidth = COLS * (cellSize + cellGap) + padding * 2;
            const canvasHeight = ROWS * (cellSize + cellGap) + padding * 2;

            canvas.width = canvasWidth * dpr;
            canvas.height = canvasHeight * dpr;
            ctx.scale(dpr, dpr);

            this.canvas = canvas;
            this.ctx = ctx;
            this.canvasWidth = canvasWidth;
            this.canvasHeight = canvasHeight;
            this.isReady = true;

            // Update canvas style height to match content
            this.setData({
              canvasStyleHeight: `${canvasHeight}px`,
              canvasStyleWidth: `${canvasWidth}px`
            });

            this.drawGrid();
          }
        });
    },

    drawGrid() {
      if (!this.isReady || !this.ctx) return;

      const passedDays = this.properties.data.passedDays || 0;
      const { COLS, ROWS, cellSize, cellGap } = this.data;
      const ctx = this.ctx;
      const padding = 10;

      ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);

      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const cellIndex = row * COLS + col;
          if (cellIndex >= 30000) break;

          const x = col * (cellSize + cellGap) + padding;
          const y = row * (cellSize + cellGap) + padding;

          if (cellIndex < passedDays) {
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha = 1.0;
          } else {
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha = 0.15; // Lower alpha for unpassed days for better contrast
          }

          ctx.beginPath();
          ctx.rect(x, y, cellSize, cellSize);
          ctx.fill();
        }
      }
    }
  }
});
