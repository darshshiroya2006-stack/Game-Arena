const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'games');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const games = {
  'snake.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Cyber Snake</title>
  <style>
    body{margin:0;background:#022c22;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#34d399;user-select:none;}
    #c{border:2px solid #059669;border-radius:16px;box-shadow:0 0 30px rgba(16,185,129,0.3);background:#064e3b;}
    #s{margin-top:12px;font-size:18px;font-weight:bold;letter-spacing:2px;}
  </style>
</head>
<body>
  <canvas id="c" width="400" height="400"></canvas>
  <div id="s">SCORE: <span id="score">0</span></div>
  <script>
    const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('score');
    let s=10,sn=[{x:10,y:10}],f={x:15,y:15},dx=1,dy=0,sc=0,run=true;
    function r(){f.x=Math.floor(Math.random()*38)+1;f.y=Math.floor(Math.random()*38)+1;}
    window.addEventListener('keydown',e=>{
      if((e.key==='ArrowUp'||e.key==='w')&&dy===0){dx=0;dy=-1;}
      if((e.key==='ArrowDown'||e.key==='s')&&dy===0){dx=0;dy=1;}
      if((e.key==='ArrowLeft'||e.key==='a')&&dx===0){dx=-1;dy=0;}
      if((e.key==='ArrowRight'||e.key==='d')&&dx===0){dx=1;dy=0;}
    });
    // touch support
    let tsx=0,tsy=0;
    c.addEventListener('touchstart',e=>{tsx=e.touches[0].clientX;tsy=e.touches[0].clientY;});
    c.addEventListener('touchend',e=>{
      let tx=e.changedTouches[0].clientX-tsx,ty=e.changedTouches[0].clientY-tsy;
      if(Math.abs(tx)>Math.abs(ty)){if(tx>30&&dx===0){dx=1;dy=0;}else if(tx<-30&&dx===0){dx=-1;dy=0;}}
      else{if(ty>30&&dy===0){dx=0;dy=1;}else if(ty<-30&&dy===0){dx=0;dy=-1;}}
    });
    function loop(){
      if(!run)return;
      let h={x:sn[0].x+dx,y:sn[0].y+dy};
      if(h.x<0||h.x>=40||h.y<0||h.y>=40||sn.some(p=>p.x===h.x&&p.y===h.y)){
        run=false;alert('Game Over! Score: '+sc);
        sn=[{x:10,y:10}];dx=1;dy=0;sc=0;sEl.textContent=sc;run=true;
      }
      sn.unshift(h);
      if(h.x===f.x&&h.y===f.y){sc+=10;sEl.textContent=sc;r();}else{sn.pop();}
      x.fillStyle='#064e3b';x.fillRect(0,0,400,400);
      x.fillStyle='#ef4444';x.beginPath();x.arc(f.x*10+5,f.y*10+5,5,0,Math.PI*2);x.fill();
      x.fillStyle='#10b981';sn.forEach((p,i)=>{x.fillRect(p.x*10,p.y*10,9,9);});
      setTimeout(loop,70);
    }
    loop();
  </script>
</body>
</html>`,

  'space-invaders.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Galaxy Invaders</title>
  <style>
    body{margin:0;background:#050515;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#a855f7;user-select:none;}
    #c{border:2px solid #7c3aed;border-radius:16px;box-shadow:0 0 30px rgba(168,85,247,0.3);background:#090920;}
    #s{margin-top:12px;font-size:18px;font-weight:bold;letter-spacing:2px;}
  </style>
</head>
<body>
  <canvas id="c" width="480" height="520"></canvas>
  <div id="s">SCORE: <span id="score">0</span></div>
  <script>
    const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('score');
    let p={x:220,y:480,w:36,h:16},bullets=[],aliens=[],score=0,dir=1,sp=1;
    for(let r=0;r<4;r++){for(let cl=0;cl<7;cl++){aliens.push({x:50+cl*52,y:40+r*36,w:32,h:20,live:true});}}
    window.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='a')p.x=Math.max(10,p.x-20);
      if(e.key==='ArrowRight'||e.key==='d')p.x=Math.min(434,p.x+20);
      if(e.code==='Space')bullets.push({x:p.x+16,y:p.y,vy:-8});
    });
    c.addEventListener('pointerdown',e=>{
      const rect=c.getBoundingClientRect();p.x=Math.min(434,Math.max(10,e.clientX-rect.left-18));
      bullets.push({x:p.x+16,y:p.y,vy:-8});
    });
    function loop(){
      x.fillStyle='#090920';x.fillRect(0,0,480,520);
      // ship
      x.fillStyle='#06b6d4';x.fillRect(p.x,p.y,p.w,p.h);
      x.fillRect(p.x+14,p.y-8,8,8);
      // bullets
      x.fillStyle='#38bdf8';
      for(let i=bullets.length-1;i>=0;i--){
        let b=bullets[i];b.y+=b.vy;x.fillRect(b.x-2,b.y,4,12);
        aliens.forEach(a=>{
          if(a.live&&b.x>a.x&&b.x<a.x+a.w&&b.y>a.y&&b.y<a.y+a.h){
            a.live=false;bullets.splice(i,1);score+=20;sEl.textContent=score;
          }
        });
        if(b&&b.y<0)bullets.splice(i,1);
      }
      // aliens
      let edge=false;
      aliens.forEach(a=>{
        if(a.live){
          x.fillStyle='#c084fc';x.fillRect(a.x,a.y,a.w,a.h);
          x.fillStyle='#fff';x.fillRect(a.x+6,a.y+6,5,5);x.fillRect(a.x+20,a.y+6,5,5);
          a.x+=dir*sp;
          if(a.x>440||a.x<10)edge=true;
        }
      });
      if(edge){dir*=-1;aliens.forEach(a=>{a.y+=12;});}
      if(!aliens.some(a=>a.live)){
        alert('VICTORY! You saved the galaxy!');location.reload();return;
      }
      requestAnimationFrame(loop);
    }
    loop();
  </script>
</body>
</html>`,

  'breakout.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Brick Breaker</title>
  <style>
    body{margin:0;background:#0f172a;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#38bdf8;user-select:none;}
    #c{border:2px solid #38bdf8;border-radius:16px;box-shadow:0 0 30px rgba(56,189,248,0.3);background:#090d16;}
    #s{margin-top:12px;font-size:18px;font-weight:bold;}
  </style>
</head>
<body>
  <canvas id="c" width="480" height="460"></canvas>
  <div id="s">SCORE: <span id="score">0</span></div>
  <script>
    const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('score');
    let pad={x:190,w:100,h:14},ball={x:240,y:300,r:7,vx:4,vy:-4},bricks=[],score=0;
    const colors=['#ef4444','#f97316','#eab308','#10b981','#06b6d4','#8b5cf6'];
    for(let r=0;r<5;r++){for(let cl=0;cl<7;cl++){bricks.push({x:20+cl*64,y:40+r*26,w:56,h:18,c:colors[r],live:true});}}
    window.addEventListener('mousemove',e=>{
      const r=c.getBoundingClientRect();pad.x=Math.max(0,Math.min(380,e.clientX-r.left-pad.w/2));
    });
    c.addEventListener('touchmove',e=>{
      e.preventDefault();const r=c.getBoundingClientRect();pad.x=Math.max(0,Math.min(380,e.touches[0].clientX-r.left-pad.w/2));
    });
    function loop(){
      x.fillStyle='#090d16';x.fillRect(0,0,480,460);
      ball.x+=ball.vx;ball.y+=ball.vy;
      if(ball.x-ball.r<0||ball.x+ball.r>480)ball.vx*=-1;
      if(ball.y-ball.r<0)ball.vy*=-1;
      if(ball.y+ball.r>=420&&ball.x>=pad.x&&ball.x<=pad.x+pad.w&&ball.vy>0){
        ball.vy*=-1;ball.vx=(ball.x-(pad.x+pad.w/2))*0.15;
      }
      if(ball.y>460){alert('Game Over! Score: '+score);location.reload();return;}
      bricks.forEach(b=>{
        if(b.live&&ball.x>b.x&&ball.x<b.x+b.w&&ball.y-ball.r<b.y+b.h&&ball.y+ball.r>b.y){
          b.live=false;ball.vy*=-1;score+=10;sEl.textContent=score;
        }
      });
      // draw paddle
      x.fillStyle='#38bdf8';x.fillRect(pad.x,420,pad.w,pad.h);
      // draw ball
      x.fillStyle='#fff';x.beginPath();x.arc(ball.x,ball.y,ball.r,0,Math.PI*2);x.fill();
      // draw bricks
      bricks.forEach(b=>{if(b.live){x.fillStyle=b.c;x.fillRect(b.x,b.y,b.w,b.h);}});
      requestAnimationFrame(loop);
    }
    loop();
  </script>
</body>
</html>`,

  'pacman.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Pacman Retro</title>
  <style>
    body{margin:0;background:#090d16;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#facc15;user-select:none;}
    #c{border:2px solid #eab308;border-radius:16px;box-shadow:0 0 30px rgba(234,179,8,0.2);background:#030712;}
    #s{margin-top:12px;font-size:18px;font-weight:bold;}
  </style>
</head>
<body>
  <canvas id="c" width="400" height="400"></canvas>
  <div id="s">SCORE: <span id="score">0</span></div>
  <script>
    const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('score');
    let p={x:200,y:200,r:14,dx:0,dy:0,ang:0},dots=[],ghosts=[{x:60,y:60,c:'#ef4444'},{x:340,y:60,c:'#06b6d4'}],score=0;
    for(let r=40;r<=360;r+=40){for(let cl=40;cl<=360;cl+=40){dots.push({x:cl,y:r,eaten:false});}}
    window.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'||e.key==='d'){p.dx=3;p.dy=0;p.ang=0;}
      if(e.key==='ArrowLeft'||e.key==='a'){p.dx=-3;p.dy=0;p.ang=Math.PI;}
      if(e.key==='ArrowUp'||e.key==='w'){p.dx=0;p.dy=-3;p.ang=-Math.PI/2;}
      if(e.key==='ArrowDown'||e.key==='s'){p.dx=0;p.dy=3;p.ang=Math.PI/2;}
    });
    c.addEventListener('pointerdown',e=>{
      const r=c.getBoundingClientRect(),cx=e.clientX-r.left,cy=e.clientY-r.top;
      if(Math.abs(cx-p.x)>Math.abs(cy-p.y)){p.dx=cx>p.x?3:-3;p.dy=0;p.ang=cx>p.x?0:Math.PI;}
      else{p.dy=cy>p.y?3:-3;p.dx=0;p.ang=cy>p.y?Math.PI/2:-Math.PI/2;}
    });
    function loop(){
      p.x=Math.max(16,Math.min(384,p.x+p.dx));p.y=Math.max(16,Math.min(384,p.y+p.dy));
      dots.forEach(d=>{
        if(!d.eaten&&Math.hypot(p.x-d.x,p.y-d.y)<16){d.eaten=true;score+=10;sEl.textContent=score;}
      });
      ghosts.forEach(g=>{
        g.x+=p.x>g.x?1:-1;g.y+=p.y>g.y?1:-1;
        if(Math.hypot(p.x-g.x,p.y-g.y)<20){alert('Ghost Caught You! Score: '+score);location.reload();}
      });
      x.fillStyle='#030712';x.fillRect(0,0,400,400);
      // dots
      x.fillStyle='#fef08a';dots.forEach(d=>{if(!d.eaten){x.beginPath();x.arc(d.x,d.y,4,0,Math.PI*2);x.fill();}});
      // pacman
      x.fillStyle='#eab308';x.beginPath();
      x.arc(p.x,p.y,p.r,p.ang+0.25*Math.PI,p.ang+1.75*Math.PI);x.lineTo(p.x,p.y);x.fill();
      // ghosts
      ghosts.forEach(g=>{
        x.fillStyle=g.c;x.beginPath();x.arc(g.x,g.y,12,0,Math.PI*2);x.fill();
      });
      requestAnimationFrame(loop);
    }
    loop();
  </script>
</body>
</html>`,

  'tetris.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Neon Tetris</title>
  <style>
    body{margin:0;background:#090d16;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#06b6d4;user-select:none;}
    #c{border:2px solid #06b6d4;border-radius:12px;background:#0b0f19;box-shadow:0 0 30px rgba(6,182,212,0.2);}
    #s{margin-top:12px;font-size:18px;font-weight:bold;}
  </style>
</head>
<body>
  <canvas id="c" width="240" height="400"></canvas>
  <div id="s">LINES: <span id="lines">0</span></div>
  <script>
    const c=document.getElementById('c'),x=c.getContext('2d'),lEl=document.getElementById('lines');
    const cols=12,rows=20,size=20,grid=Array.from({length:rows},()=>Array(cols).fill(0));
    const shapes=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]]];
    const colors=['#06b6d4','#eab308','#a855f7','#f97316','#3b82f6'];
    let pShape=shapes[0],pCol=colors[0],px=4,py=0,lines=0;
    function collide(sx,sy,sh){
      for(let r=0;r<sh.length;r++){
        for(let cl=0;cl<sh[r].length;cl++){
          if(sh[r][cl]){
            let gx=sx+cl,gy=sy+r;
            if(gx<0||gx>=cols||gy>=rows||(gy>=0&&grid[gy][gx]))return true;
          }
        }
      }
      return false;
    }
    function spawn(){
      const idx=Math.floor(Math.random()*shapes.length);
      pShape=shapes[idx];pCol=colors[idx];px=4;py=0;
      if(collide(px,py,pShape)){alert('Game Over! Lines: '+lines);location.reload();}
    }
    function lock(){
      for(let r=0;r<pShape.length;r++){
        for(let cl=0;cl<pShape[r].length;cl++){
          if(pShape[r][cl]&&py+r>=0)grid[py+r][px+cl]=pCol;
        }
      }
      for(let r=rows-1;r>=0;r--){
        if(grid[r].every(v=>v!==0)){
          grid.splice(r,1);grid.unshift(Array(cols).fill(0));lines++;lEl.textContent=lines;r++;
        }
      }
      spawn();
    }
    window.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'&&!collide(px-1,py,pShape))px--;
      if(e.key==='ArrowRight'&&!collide(px+1,py,pShape))px++;
      if(e.key==='ArrowDown'&&!collide(px,py+1,pShape))py++;
      if(e.key==='ArrowUp'){
        const rotated=pShape[0].map((_,i)=>pShape.map(row=>row[i]).reverse());
        if(!collide(px,py,rotated))pShape=rotated;
      }
    });
    setInterval(()=>{if(!collide(px,py+1,pShape)){py++;}else{lock();}},450);
    function draw(){
      x.fillStyle='#0b0f19';x.fillRect(0,0,240,400);
      for(let r=0;r<rows;r++){
        for(let cl=0;cl<cols;cl++){
          if(grid[r][cl]){x.fillStyle=grid[r][cl];x.fillRect(cl*size,r*size,size-1,size-1);}
        }
      }
      x.fillStyle=pCol;
      for(let r=0;r<pShape.length;r++){
        for(let cl=0;cl<pShape[r].length;cl++){
          if(pShape[r][cl])x.fillRect((px+cl)*size,(py+r)*size,size-1,size-1);
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  </script>
</body>
</html>`,

  'tictactoe.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Tic Tac Toe 2P</title>
  <style>
    body{margin:0;background:#090d16;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#38bdf8;user-select:none;}
    #g{display:grid;grid-template-columns:repeat(3,90px);gap:8px;background:#1e293b;padding:8px;border-radius:16px;}
    .c{width:90px;height:90px;background:#090d16;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:900;cursor:pointer;}
    .x{color:#06b6d4;} .o{color:#f43f5e;}
    #s{margin-bottom:16px;font-size:20px;font-weight:bold;}
  </style>
</head>
<body>
  <div id="s">TURN: <span id="turn" class="x">X</span></div>
  <div id="g"></div>
  <script>
    const g=document.getElementById('g'),tEl=document.getElementById('turn');
    let b=Array(9).fill(''),turn='X',active=true;
    for(let i=0;i<9;i++){
      const el=document.createElement('div');el.className='c';
      el.addEventListener('click',()=>{
        if(!active||b[i]!=='')return;
        b[i]=turn;el.textContent=turn;el.className='c '+(turn==='X'?'x':'o');
        const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
        for(let w of wins){
          if(b[w[0]]&&b[w[0]]===b[w[1]]&&b[w[0]]===b[w[2]]){
            alert('Winner: Player '+turn+'!');active=false;location.reload();return;
          }
        }
        if(!b.includes('')){alert('Draw Game!');location.reload();return;}
        turn=turn==='X'?'O':'X';tEl.textContent=turn;tEl.className=turn==='X'?'x':'o';
      });
      g.appendChild(el);
    }
  </script>
</body>
</html>`,

  'minesweeper.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Minesweeper</title>
  <style>
    body{margin:0;background:#0f172a;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#f8fafc;user-select:none;}
    #b{display:grid;grid-template-columns:repeat(8,36px);gap:4px;background:#1e293b;padding:8px;border-radius:12px;}
    .c{width:36px;height:36px;background:#334155;border-radius:6px;display:flex;align-items:center;justify-content:center;font-weight:bold;cursor:pointer;}
    .c.rev{background:#090d16;}
    #s{margin-bottom:12px;font-size:16px;font-weight:bold;}
  </style>
</head>
<body>
  <div id="s">MINES: 10 | Left-click: Reveal, Right-click: Flag</div>
  <div id="b"></div>
  <script>
    const bEl=document.getElementById('b'),w=8,h=8,mines=10;
    let grid=[],revealed=0;
    for(let i=0;i<w*h;i++)grid.push({mine:false,rev:false,flag:false,cnt:0});
    let mCount=0;
    while(mCount<mines){
      let r=Math.floor(Math.random()*w*h);
      if(!grid[r].mine){grid[r].mine=true;mCount++;}
    }
    for(let r=0;r<h;r++){
      for(let c=0;c<w;c++){
        if(grid[r*w+c].mine)continue;
        let cnt=0;
        for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
          let nr=r+dr,nc=c+dc;
          if(nr>=0&&nr<h&&nc>=0&&nc<w&&grid[nr*w+nc].mine)cnt++;
        }
        grid[r*w+c].cnt=cnt;
      }
    }
    grid.forEach((cell,i)=>{
      const el=document.createElement('div');el.className='c';
      el.addEventListener('click',()=>{
        if(cell.flag||cell.rev)return;
        if(cell.mine){alert('BOOM! Game Over!');location.reload();return;}
        cell.rev=true;el.classList.add('rev');
        if(cell.cnt>0)el.textContent=cell.cnt;
        revealed++;
        if(revealed===w*h-mines){alert('Congratulations! You cleared the minefield!');location.reload();}
      });
      el.addEventListener('contextmenu',e=>{
        e.preventDefault();if(cell.rev)return;
        cell.flag=!cell.flag;el.textContent=cell.flag?'🚩':'';
      });
      bEl.appendChild(el);
    });
  </script>
</body>
</html>`,

  'racing.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Cyber Racer</title>
  <style>
    body{margin:0;background:#090d16;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#ef4444;user-select:none;}
    #c{border:2px solid #ef4444;border-radius:16px;box-shadow:0 0 30px rgba(239,68,68,0.3);background:#1e293b;}
    #s{margin-top:12px;font-size:18px;font-weight:bold;}
  </style>
</head>
<body>
  <canvas id="c" width="360" height="500"></canvas>
  <div id="s">DISTANCE: <span id="score">0</span>m</div>
  <script>
    const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('score');
    let car={x:155,y:400,w:45,h:75},obs=[],score=0,speed=6;
    window.addEventListener('keydown',e=>{
      if((e.key==='ArrowLeft'||e.key==='a')&&car.x>40)car.x-=40;
      if((e.key==='ArrowRight'||e.key==='d')&&car.x<270)car.x+=40;
    });
    c.addEventListener('pointerdown',e=>{
      const r=c.getBoundingClientRect();if(e.clientX-r.left<180&&car.x>40)car.x-=40;else if(car.x<270)car.x+=40;
    });
    function loop(){
      score++;sEl.textContent=score;
      if(score%200===0)speed+=0.5;
      if(Math.random()<0.04){
        obs.push({x:45+Math.floor(Math.random()*4)*65,y:-80,w:42,h:70,c:Math.random()>0.5?'#0284c7':'#eab308'});
      }
      x.fillStyle='#1e293b';x.fillRect(0,0,360,500);
      // road lanes
      x.strokeStyle='#cbd5e1';x.setLineDash([20,20]);
      x.beginPath();x.moveTo(120,0);x.lineTo(120,500);x.moveTo(240,0);x.lineTo(240,500);x.stroke();
      // player car
      x.fillStyle='#ef4444';x.fillRect(car.x,car.y,car.w,car.h);
      x.fillStyle='#090d16';x.fillRect(car.x+6,car.y+15,car.w-12,20);
      // obstacles
      for(let i=obs.length-1;i>=0;i--){
        let o=obs[i];o.y+=speed;
        x.fillStyle=o.c;x.fillRect(o.x,o.y,o.w,o.h);
        if(car.x<o.x+o.w&&car.x+car.w>o.x&&car.y<o.y+o.h&&car.y+car.h>o.y){
          alert('CRASH! Distance: '+score+'m');location.reload();return;
        }
        if(o.y>500)obs.splice(i,1);
      }
      requestAnimationFrame(loop);
    }
    loop();
  </script>
</body>
</html>`,

  'memory.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Memory Match</title>
  <style>
    body{margin:0;background:#1e1b4b;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#a5b4fc;user-select:none;}
    #g{display:grid;grid-template-columns:repeat(4,70px);gap:10px;}
    .c{width:70px;height:70px;background:#312e81;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:32px;cursor:pointer;border:2px solid #4338ca;}
    .rev{background:#4338ca;}
    #s{margin-bottom:16px;font-size:18px;font-weight:bold;}
  </style>
</head>
<body>
  <div id="s">MATCHES: <span id="m">0</span> / 8</div>
  <div id="g"></div>
  <script>
    const g=document.getElementById('g'),mEl=document.getElementById('m');
    const icons=['💎','🎮','🚀','⭐','🔥','🍕','🎉','⚡'];
    let deck=[...icons,...icons].sort(()=>Math.random()-0.5),first=null,second=null,matches=0,lock=false;
    deck.forEach((ic,i)=>{
      const el=document.createElement('div');el.className='c';el.textContent='❓';
      el.addEventListener('click',()=>{
        if(lock||el.textContent!=='❓')return;
        el.textContent=ic;el.classList.add('rev');
        if(!first){first={el,ic};}else{
          second={el,ic};lock=true;
          if(first.ic===second.ic){
            matches++;mEl.textContent=matches;first=null;second=null;lock=false;
            if(matches===8)alert('Well Done! Memory Master!');
          }else{
            setTimeout(()=>{first.el.textContent='❓';first.el.classList.remove('rev');second.el.textContent='❓';second.el.classList.remove('rev');first=null;second=null;lock=false;},700);
          }
        }
      });
      g.appendChild(el);
    });
  </script>
</body>
</html>`,

  'sudoku.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Sudoku Zen</title>
  <style>
    body{margin:0;background:#0f172a;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#38bdf8;user-select:none;}
    #b{display:grid;grid-template-columns:repeat(9,34px);gap:2px;background:#38bdf8;padding:4px;border-radius:8px;}
    .c{width:34px;height:34px;background:#1e293b;color:#f8fafc;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:16px;cursor:pointer;}
    .c.fixed{color:#38bdf8;}
    #n{margin-top:16px;display:flex;gap:6px;}
    .nb{width:32px;height:32px;background:#0284c7;color:#fff;border:none;border-radius:6px;font-weight:bold;cursor:pointer;}
  </style>
</head>
<body>
  <div id="b"></div>
  <div id="n"></div>
  <script>
    const b=document.getElementById('b'),n=document.getElementById('n');
    let sel=null;
    const puzzle="530070000600195000098000060800060003400803001700020006060000280000419005000080079";
    for(let i=0;i<81;i++){
      const c=document.createElement('div');c.className='c';
      if(puzzle[i]!=='0'){c.textContent=puzzle[i];c.classList.add('fixed');}
      else{c.addEventListener('click',()=>{document.querySelectorAll('.c').forEach(e=>e.style.background='#1e293b');c.style.background='#0369a1';sel=c;});}
      b.appendChild(c);
    }
    for(let d=1;d<=9;d++){
      const btn=document.createElement('button');btn.className='nb';btn.textContent=d;
      btn.addEventListener('click',()=>{if(sel)sel.textContent=d;});
      n.appendChild(btn);
    }
  </script>
</body>
</html>`,

  'connect4.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Connect Four 2P</title>
  <style>
    body{margin:0;background:#090d16;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#60a5fa;user-select:none;}
    #b{display:grid;grid-template-columns:repeat(7,46px);gap:6px;background:#2563eb;padding:12px;border-radius:16px;box-shadow:0 0 30px rgba(37,99,235,0.3);}
    .c{width:46px;height:46px;background:#090d16;border-radius:50%;cursor:pointer;}
    .r{background:#ef4444 !important;} .y{background:#eab308 !important;}
    #s{margin-bottom:12px;font-size:20px;font-weight:bold;}
  </style>
</head>
<body>
  <div id="s">TURN: <span id="t" style="color:#ef4444;">RED</span></div>
  <div id="b"></div>
  <script>
    const bEl=document.getElementById('b'),tEl=document.getElementById('t'),cols=7,rows=6;
    let b=Array.from({length:rows},()=>Array(cols).fill(null)),turn='red';
    for(let r=0;r<rows;r++){for(let cl=0;cl<cols;cl++){
      const el=document.createElement('div');el.className='c';
      el.addEventListener('click',()=>{
        for(let row=rows-1;row>=0;row--){
          if(!b[row][cl]){
            b[row][cl]=turn;
            document.querySelectorAll('.c')[row*cols+cl].classList.add(turn==='red'?'r':'y');
            turn=turn==='red'?'yellow':'red';tEl.textContent=turn.toUpperCase();
            tEl.style.color=turn==='red'?'#ef4444':'#eab308';
            break;
          }
        }
      });
      bEl.appendChild(el);
    }}
  </script>
</body>
</html>`,

  'asteroids.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Asteroids Blast</title>
  <style>
    body{margin:0;background:#050510;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#38bdf8;user-select:none;}
    #c{border:2px solid #38bdf8;border-radius:16px;box-shadow:0 0 30px rgba(56,189,248,0.2);background:#050510;}
    #s{margin-top:12px;font-size:18px;font-weight:bold;}
  </style>
</head>
<body>
  <canvas id="c" width="450" height="450"></canvas>
  <div id="s">ROCKS DESTROYED: <span id="score">0</span></div>
  <script>
    const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('score');
    let ship={x:225,y:225,r:12,a:0,vx:0,vy:0},bullets=[],rocks=[],score=0;
    for(let i=0;i<5;i++){rocks.push({x:Math.random()*450,y:Math.random()*450,r:24+Math.random()*12,vx:(Math.random()-0.5)*2,vy:(Math.random()-0.5)*2});}
    window.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='a')ship.a-=0.15;
      if(e.key==='ArrowRight'||e.key==='d')ship.a+=0.15;
      if(e.key==='ArrowUp'||e.key==='w'){ship.vx+=Math.cos(ship.a)*0.6;ship.vy+=Math.sin(ship.a)*0.6;}
      if(e.code==='Space')bullets.push({x:ship.x,y:ship.y,vx:Math.cos(ship.a)*8,vy:Math.sin(ship.a)*8});
    });
    c.addEventListener('pointerdown',()=>{bullets.push({x:ship.x,y:ship.y,vx:Math.cos(ship.a)*8,vy:Math.sin(ship.a)*8});});
    function loop(){
      ship.x=(ship.x+ship.vx+450)%450;ship.y=(ship.y+ship.vy+450)%450;
      ship.vx*=0.98;ship.vy*=0.98;
      x.fillStyle='#050510';x.fillRect(0,0,450,450);
      // ship
      x.strokeStyle='#38bdf8';x.lineWidth=2;x.beginPath();
      x.moveTo(ship.x+Math.cos(ship.a)*15,ship.y+Math.sin(ship.a)*15);
      x.lineTo(ship.x+Math.cos(ship.a+2.5)*12,ship.y+Math.sin(ship.a+2.5)*12);
      x.lineTo(ship.x+Math.cos(ship.a-2.5)*12,ship.y+Math.sin(ship.a-2.5)*12);
      x.closePath();x.stroke();
      // bullets
      x.fillStyle='#fff';
      for(let i=bullets.length-1;i>=0;i--){
        let b=bullets[i];b.x+=b.vx;b.y+=b.vy;x.fillRect(b.x-2,b.y-2,4,4);
        rocks.forEach((rk,ri)=>{
          if(Math.hypot(b.x-rk.x,b.y-rk.y)<rk.r){
            rocks.splice(ri,1);bullets.splice(i,1);score++;sEl.textContent=score;
            if(rocks.length<3)rocks.push({x:Math.random()*450,y:Math.random()*450,r:25,vx:(Math.random()-0.5)*2,vy:(Math.random()-0.5)*2});
          }
        });
      }
      // rocks
      x.strokeStyle='#94a3b8';
      rocks.forEach(rk=>{
        rk.x=(rk.x+rk.vx+450)%450;rk.y=(rk.y+rk.vy+450)%450;
        x.beginPath();x.arc(rk.x,rk.y,rk.r,0,Math.PI*2);x.stroke();
      });
      requestAnimationFrame(loop);
    }
    loop();
  </script>
</body>
</html>`,

  'speedtyper.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Speed Typer</title>
  <style>
    body{margin:0;background:#090d16;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:monospace;color:#10b981;user-select:none;}
    #w{font-size:42px;font-weight:bold;margin-bottom:20px;letter-spacing:4px;}
    #i{padding:10px 20px;font-size:24px;border:2px solid #10b981;border-radius:12px;background:#0f172a;color:#fff;outline:none;text-align:center;}
    #s{margin-top:20px;font-size:18px;}
  </style>
</head>
<body>
  <div id="w">READY</div>
  <input id="i" placeholder="Type here..." autofocus />
  <div id="s">WORDS TYPED: <span id="score">0</span></div>
  <script>
    const wEl=document.getElementById('w'),iEl=document.getElementById('i'),sEl=document.getElementById('score');
    const words=['poki','arcade','gamepad','winner','action','puzzle','canvas','hyper','cyber','laser','turbo','matrix','strike','dragon','speed'];
    let score=0;
    function next(){wEl.textContent=words[Math.floor(Math.random()*words.length)];iEl.value='';}
    iEl.addEventListener('input',()=>{
      if(iEl.value.trim().toLowerCase()===wEl.textContent.toLowerCase()){
        score++;sEl.textContent=score;next();
      }
    });
    next();
  </script>
</body>
</html>`,

  'flappy.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"><title>Flappy Neon</title>
  <style>
    body{margin:0;background:#022c22;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#facc15;user-select:none;}
    #c{border:2px solid #10b981;border-radius:16px;box-shadow:0 0 30px rgba(16,185,129,0.3);background:#064e3b;}
    #s{margin-top:12px;font-size:18px;font-weight:bold;}
  </style>
</head>
<body>
  <canvas id="c" width="360" height="480"></canvas>
  <div id="s">SCORE: <span id="score">0</span></div>
  <script>
    const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('score');
    let b={y:200,vy:0},pipes=[],score=0;
    function jump(){b.vy=-6.5;}
    window.addEventListener('keydown',e=>{if(e.code==='Space')jump();});
    c.addEventListener('pointerdown',jump);
    function loop(){
      b.vy+=0.35;b.y+=b.vy;
      if(Math.random()<0.02){
        let topH=60+Math.random()*160;
        pipes.push({x:360,top:topH,bot:topH+130,passed:false});
      }
      x.fillStyle='#064e3b';x.fillRect(0,0,360,480);
      // bird
      x.fillStyle='#facc15';x.beginPath();x.arc(80,b.y,14,0,Math.PI*2);x.fill();
      // pipes
      for(let i=pipes.length-1;i>=0;i--){
        let p=pipes[i];p.x-=2.5;
        x.fillStyle='#10b981';
        x.fillRect(p.x,0,50,p.top);
        x.fillRect(p.x,p.bot,50,480-p.bot);
        if(!p.passed&&p.x<80){p.passed=true;score++;sEl.textContent=score;}
        if(p.x<80+14&&p.x+50>80-14&&(b.y-14<p.top||b.y+14>p.bot)){
          alert('Game Over! Score: '+score);location.reload();return;
        }
        if(p.x<-50)pipes.splice(i,1);
      }
      if(b.y>480||b.y<0){alert('Game Over! Score: '+score);location.reload();return;}
      requestAnimationFrame(loop);
    }
    loop();
  </script>
</body>
</html>`
};

for (const [name, content] of Object.entries(games)) {
  fs.writeFileSync(path.join(dir, name), content.trim());
}

console.log('Successfully generated ' + Object.keys(games).length + ' games in public/games!');
