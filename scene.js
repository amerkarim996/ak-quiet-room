(function () {
  var W = 0, H = 0, SP = null, dust = [], snow = [], win = null;
  function init(S) {
    W = S.W; H = S.H; SP = AK.glow('rgba(255,236,200,1)', 26);
    var ww = Math.min(W * .42, 420), wh = ww * 1.15;
    win = { x: W * .5 - ww / 2, y: H * .5 - wh / 2, w: ww, h: wh };
    dust = []; snow = [];
    for (var i = 0; i < 90; i++) dust.push({ x: win.x + Math.random() * win.w, y: win.y + Math.random() * win.h, r: .5 + Math.random() * 1.3, ph: Math.random() * 6.3 });
    for (var j = 0; j < 90; j++) snow.push({ x: win.x + Math.random() * win.w, y: win.y + Math.random() * win.h, r: .6 + Math.random() * 1.6, v: 8 + Math.random() * 26, ph: Math.random() * 6.3 });
  }
  function resize(w, h) { W = w; H = h; init({ W: w, H: h }); }
  function frame(c, S) {
    var t = S.t, p = S.p;
    var now = new Date();
    var hour = now.getHours() + now.getMinutes() / 60;
    var day = Math.sin((hour - 6) / 24 * 6.2832) * .5 + .5;
    var warm = Math.max(0, Math.sin((hour - 8) / 24 * 6.2832));
    var col = [255, Math.round(180 + 60 * day), Math.round(140 + 100 * warm)];
    var g = c.createRadialGradient(win.x + win.w / 2, win.y + win.h / 2, 10, win.x + win.w / 2, win.y + win.h / 2, win.w * 1.6);
    g.addColorStop(0, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + (.16 + day * .22) + ')');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save();
    c.beginPath(); c.rect(win.x, win.y, win.w, win.h); c.clip();
    c.fillStyle = 'rgba(6,10,20,.85)'; c.fillRect(win.x, win.y, win.w, win.h);
    c.globalCompositeOperation = 'lighter';
    for (var j = 0; j < snow.length; j++) {
      var s = snow[j];
      s.y += s.v * S.dt / 1000 * (1 + p); s.x += Math.sin(t * .7 + s.ph) * 8 * S.dt / 1000;
      if (s.y > win.y + win.h) { s.y = win.y - 6; s.x = win.x + Math.random() * win.w; }
      c.globalAlpha = .25; c.drawImage(SP, s.x - s.r * 3, s.y - s.r * 3, s.r * 6, s.r * 6);
      c.globalAlpha = .55; c.fillStyle = '#eaf2ff';
      c.beginPath(); c.arc(s.x, s.y, s.r * .4, 0, 6.2832); c.fill();
    }
    c.globalCompositeOperation = 'source-over';
    c.restore();
    c.strokeStyle = 'rgba(255,255,255,.10)'; c.lineWidth = 2;
    c.strokeRect(win.x, win.y, win.w, win.h);
    c.beginPath(); c.moveTo(win.x + win.w / 2, win.y); c.lineTo(win.x + win.w / 2, win.y + win.h);
    c.moveTo(win.x, win.y + win.h * .5); c.lineTo(win.x + win.w, win.y + win.h * .5); c.stroke();
    c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < dust.length; i++) {
      var d = dust[i];
      d.x += Math.sin(t * .3 + d.ph) * 4 * S.dt / 1000; d.y += Math.cos(t * .24 + d.ph) * 3 * S.dt / 1000;
      c.globalAlpha = .16 + .18 * Math.abs(Math.sin(t * .5 + d.ph));
      c.drawImage(SP, d.x - d.r * 5, d.y - d.r * 5, d.r * 10, d.r * 10);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
