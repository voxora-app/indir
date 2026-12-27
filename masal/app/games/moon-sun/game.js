
        const canvas = document.getElementById('gameCanvas');
        const ctx = canvas.getContext('2d');

        // Enlarged Dimensions for better gameplay area
        const width = 400;
        const height = 560;
        canvas.width = width;
        canvas.height = height;

        let currentLevel = 0;
        let jumps = 0;
        let levelComplete = false;
        let particles = [];
        let ambientStars = [];
        let clouds = [];
        let fruitDrops = []; 
        let airplanes = [];
        let globalTimer = 0;
let gamePaused=false;

const airplaneArt = new Image();
airplaneArt.src = '/games/moon-sun/plane.png';
let flightDirection = -1;
const planeMessages = [
 'Hayallerinin peşinden git!',
 'Gülümse, yeni bir gün başladı!',
 'Bir kitap, bin güzel macera!',
 'Paylaşınca mutluluk çoğalır.',
 'Kendine inan, yapabilirsin!',
 'Doğayı sev, çiçekler gülsün.',
 'Bugün kime yardım edelim?',
 'Birlikte oynamak ne güzel!',
 'Su içmeyi unutma, minik dost!',
 'Tatlı rüyalar, güzel yarınlar!'
];
function flightLayout(plane){
 const direction=plane.direction<0?-1:1,w=92,h=92*793/1983,bw=232,bh=43;
 const tailX=plane.x-direction*w*.44, nearX=tailX-direction*19;
 return {direction,w,h,bw,bh,tailX,nearX,bannerX:direction===1?nearX-bw:nearX,bannerY:plane.y-bh/2};
}
function wrapBannerText(context,text,maxWidth){
 const words=text.split(/\s+/),lines=[];let line='';
 for(const word of words){const candidate=line?line+' '+word:word;
  if(line&&context.measureText(candidate).width>maxWidth){lines.push(line);line=word;}else line=candidate;
 }
 if(line)lines.push(line);
 return lines;
}
function drawAirplane(plane){
 const box=flightLayout(plane),{direction,w,h,bw,bh,tailX,nearX,bannerX,bannerY}=box;
 ctx.save();
 // The tail pulls the leading edge. Only the aircraft sprite is mirrored.
 ctx.strokeStyle='#e6d1a9';ctx.lineWidth=1.4;ctx.beginPath();
 ctx.moveTo(tailX,plane.y);ctx.lineTo(nearX,plane.y-bh*.32);
 ctx.moveTo(tailX,plane.y);ctx.lineTo(nearX,plane.y+bh*.32);ctx.stroke();
 ctx.save();ctx.translate(plane.x,plane.y);ctx.scale(direction,1);
 if(airplaneArt.complete&&airplaneArt.naturalWidth)ctx.drawImage(airplaneArt,-w/2,-h/2,w,h);
 else {ctx.fillStyle='#ffd35d';ctx.beginPath();ctx.ellipse(0,0,41,10,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#f79751';ctx.fillRect(-10,-14,34,7);ctx.fillRect(-34,-16,7,18);}
 ctx.restore();
 ctx.shadowColor='#0003';ctx.shadowBlur=4;ctx.fillStyle='#fff9e9';
 ctx.beginPath();ctx.moveTo(bannerX,bannerY+3);
 if(direction===1){ctx.lineTo(bannerX+bw,bannerY);ctx.lineTo(bannerX+bw,bannerY+bh);ctx.lineTo(bannerX,bannerY+bh-3);ctx.lineTo(bannerX+12,plane.y);}
 else {ctx.lineTo(bannerX+bw,bannerY);ctx.lineTo(bannerX+bw-12,plane.y);ctx.lineTo(bannerX+bw,bannerY+bh);ctx.lineTo(bannerX,bannerY+bh-3);}
 ctx.closePath();ctx.fill();ctx.shadowBlur=0;ctx.lineWidth=1.2;ctx.strokeStyle='#f2c67d';ctx.stroke();
 ctx.font='800 13px "Trebuchet MS", sans-serif';
 let lines=wrapBannerText(ctx,plane.text,bw-28);
 if(lines.length>2){ctx.font='800 11px "Trebuchet MS", sans-serif';lines=wrapBannerText(ctx,plane.text,bw-28);}
 ctx.fillStyle='#654262';ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='ltr';
 const firstY=plane.y-(lines.length-1)*7;
 lines.forEach((line,i)=>ctx.fillText(line,bannerX+bw/2,firstY+i*14));
 ctx.restore();
}


        let audioCtx = null;
        function playLaunchMelody(noteIndex) {
            try {
                if (!audioCtx) {
                    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                }
                if (audioCtx.state === 'suspended') {
                    audioCtx.resume();
                }
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                
                const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
                osc.frequency.setValueAtTime(notes[noteIndex % notes.length], audioCtx.currentTime);
                osc.type = 'triangle';

                gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);

                osc.connect(gain);
                gain.connect(audioCtx.destination);

                osc.start();
                osc.stop(audioCtx.currentTime + 0.45);
            } catch (e) {}
        }

        function playFruitSound() {
            try {
                if (!audioCtx) return;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(300, audioCtx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.15);

                gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);

                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start();
                osc.stop(audioCtx.currentTime + 0.15);
            } catch (e) {}
        }

        for (let i = 0; i < 45; i++) {
            ambientStars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.8 + 0.5,
                alpha: Math.random(),
                speed: Math.random() * 0.015 + 0.003,
                fadingOut: Math.random() > 0.5
            });
        }

        for (let i = 0; i < 5; i++) {
            clouds.push({
                x: Math.random() * width,
                y: Math.random() * (height * 0.7) + 30,
                speed: Math.random() * 0.25 + 0.08,
                size: Math.random() * 30 + 40
            });
        }

        let player = {
            x: 55,
            y: 440,
            radius: 20,
            vx: 0,
            vy: 0,
            isGrounded: false,
            squashX: 1,
            squashY: 1,
            rotation: 0,
            blinkTimer: 0,
            isBlinking: false
        };

        let isAiming = false;
        let aimStartX = 0;
        let aimStartY = 0;
        let aimCurrentX = 0;
        let aimCurrentY = 0;

        const levels = [
            {
                spawn: { x: 55, y: 460 },
                platforms: [
                    { x: 0, y: 500, w: 400, h: 60, color: '#6366f1' },
                    { x: 110, y: 360, w: 140, h: 22, color: '#a855f7' },
                    { x: 240, y: 230, w: 120, h: 22, color: '#a855f7' }
                ],
                goal: { x: 285, y: 150, w: 45, h: 45 }
            },
            {
                spawn: { x: 55, y: 460 },
                platforms: [
                    { x: 0, y: 500, w: 400, h: 60, color: '#6366f1' },
                    { x: 80, y: 350, w: 100, h: 22, color: '#ec4899' },
                    { x: 210, y: 250, w: 100, h: 22, color: '#ec4899' },
                    { x: 60, y: 145, w: 100, h: 22, color: '#ec4899' }
                ],
                goal: { x: 90, y: 80, w: 45, h: 45 }
            },
            {
                spawn: { x: 50, y: 460 },
                platforms: [
                    { x: 0, y: 500, w: 400, h: 60, color: '#6366f1' },
                    { x: 130, y: 390, w: 85, h: 22, color: '#f59e0b' },
                    { x: 20, y: 280, w: 85, h: 22, color: '#f59e0b' },
                    { x: 200, y: 185, w: 95, h: 22, color: '#f59e0b' },
                    { x: 90, y: 110, w: 85, h: 22, color: '#f59e0b' }
                ],
                goal: { x: 110, y: 45, w: 45, h: 45 }
            },
            {
                spawn: { x: 55, y: 460 },
                platforms: [
                    { x: 0, y: 500, w: 400, h: 60, color: '#3b82f6' },
                    { x: 150, y: 370, w: 70, h: 20, color: '#06b6d4' },
                    { x: 240, y: 260, w: 70, h: 20, color: '#06b6d4' },
                    { x: 90, y: 185, w: 70, h: 20, color: '#06b6d4' },
                    { x: 210, y: 110, w: 75, h: 20, color: '#06b6d4' }
                ],
                goal: { x: 225, y: 50, w: 45, h: 45 }
            },
            {
                spawn: { x: 55, y: 460 },
                platforms: [
                    { x: 0, y: 500, w: 400, h: 60, color: '#8b5cf6' },
                    { x: 90, y: 390, w: 75, h: 20, color: '#ec4899' },
                    { x: 220, y: 310, w: 75, h: 20, color: '#ec4899' },
                    { x: 60, y: 220, w: 75, h: 20, color: '#ec4899' },
                    { x: 190, y: 145, w: 75, h: 20, color: '#ec4899' },
                    { x: 290, y: 80, w: 60, h: 20, color: '#ec4899' }
                ],
                goal: { x: 298, y: 20, w: 45, h: 45 }
            },
            {
                spawn: { x: 50, y: 460 },
                platforms: [
                    { x: 0, y: 500, w: 400, h: 60, color: '#10b981' },
                    { x: 140, y: 375, w: 60, h: 18, color: '#f59e0b' },
                    { x: 45, y: 285, w: 60, h: 18, color: '#f59e0b' },
                    { x: 230, y: 230, w: 60, h: 18, color: '#f59e0b' },
                    { x: 110, y: 150, w: 65, h: 18, color: '#f59e0b' },
                    { x: 250, y: 90, w: 60, h: 18, color: '#f59e0b' }
                ],
                goal: { x: 258, y: 30, w: 45, h: 45 }
            },
            {
                spawn: { x: 50, y: 460 },
                platforms: [
                    { x: 0, y: 500, w: 400, h: 60, color: '#4f46e5' },
                    { x: 100, y: 400, w: 50, h: 18, color: '#06b6d4' },
                    { x: 210, y: 330, w: 50, h: 18, color: '#06b6d4' },
                    { x: 80, y: 250, w: 50, h: 18, color: '#06b6d4' },
                    { x: 200, y: 175, w: 50, h: 18, color: '#06b6d4' },
                    { x: 70, y: 105, w: 50, h: 18, color: '#06b6d4' },
                    { x: 260, y: 70, w: 50, h: 18, color: '#06b6d4' }
                ],
                goal: { x: 265, y: 15, w: 45, h: 45 }
            },
            {
                spawn: { x: 45, y: 460 },
                platforms: [
                    { x: 0, y: 500, w: 400, h: 60, color: '#9333ea' },
                    { x: 120, y: 395, w: 48, h: 16, color: '#db2777' },
                    { x: 230, y: 325, w: 48, h: 16, color: '#db2777' },
                    { x: 60, y: 255, w: 48, h: 16, color: '#db2777' },
                    { x: 170, y: 185, w: 48, h: 16, color: '#db2777' },
                    { x: 280, y: 120, w: 48, h: 16, color: '#db2777' },
                    { x: 110, y: 65, w: 50, h: 16, color: '#db2777' }
                ],
                goal: { x: 112, y: 10, w: 45, h: 45 }
            }
        ];

        function initGame() {
 globalTimer=0;isAiming=false;particles=[];
            const lvl = levels[currentLevel];
            player.x = lvl.spawn.x;
            player.y = lvl.spawn.y;
            player.vx = 0;
            player.vy = 0;
            player.isGrounded = false;
            player.rotation = 0;
            jumps = 0;
            levelComplete = false;
            fruitDrops = [];
            airplanes = [];
            document.getElementById('jumps-count').innerText = jumps;
            document.getElementById('level-indicator').innerText = `Bölüm ${currentLevel + 1} / ${levels.length}`;
            document.getElementById('win-modal').classList.add('opacity-0', 'pointer-events-none');
        }

        function addParticles(x, y, color) {
            for (let i = 0; i < 16; i++) {
                particles.push({
                    x: x,
                    y: y,
                    vx: (Math.random() - 0.5) * 9,
                    vy: (Math.random() - 0.5) * 9,
                    radius: Math.random() * 5 + 2,
                    color: color,
                    alpha: 1,
                    decay: 0.03
                });
            }
        }

        function triggerVictoryCelebration() {
            for (let i = 0; i < 70; i++) {
                particles.push({
                    x: width / 2,
                    y: height / 2,
                    vx: (Math.random() - 0.5) * 12,
                    vy: (Math.random() - 0.5) * 12,
                    radius: Math.random() * 8 + 3,
                    color: ['#fef08a', '#ec4899', '#38bdf8', '#4ade80', '#f43f5e', '#a855f7'][Math.floor(Math.random() * 6)],
                    alpha: 1,
                    decay: 0.012,
                    isFlower: true
                });
            }
        }

        function getTouchPos(e) {
            const rect = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            return {
                x: (clientX - rect.left)*width/rect.width,
                y: (clientY - rect.top)*height/rect.height
            };
        }

        
function launchAim(){
 if(!isAiming||gamePaused)return;
 isAiming=false;
 const dx=aimStartX-aimCurrentX,dy=aimStartY-aimCurrentY;
 player.vx=dx*.22;player.vy=dy*.22;
 const speed=Math.hypot(player.vx,player.vy);
 if(speed>15){player.vx=player.vx/speed*15;player.vy=player.vy/speed*15;}
 if(Math.abs(player.vx)>.8||Math.abs(player.vy)>.8){
  jumps++;document.getElementById('jumps-count').innerText=jumps;
  player.isGrounded=false;playLaunchMelody(jumps);addParticles(player.x,player.y,'#fef08a');player.squashX=.65;player.squashY=1.5;
 }
}
let activePointer=null;
canvas.addEventListener('pointerdown',e=>{
 if(gamePaused||levelComplete||activePointer!==null)return;
 const pos=getTouchPos(e);
 if(Math.hypot(pos.x-player.x,pos.y-player.y)<60&&player.isGrounded){
  activePointer=e.pointerId;canvas.setPointerCapture(e.pointerId);
  isAiming=true;aimStartX=player.x;aimStartY=player.y;aimCurrentX=pos.x;aimCurrentY=pos.y;e.preventDefault();
 }
});
canvas.addEventListener('pointermove',e=>{
 if(e.pointerId!==activePointer||!isAiming||gamePaused)return;
 const pos=getTouchPos(e);aimCurrentX=pos.x;aimCurrentY=pos.y;e.preventDefault();
});
canvas.addEventListener('pointerup',e=>{if(e.pointerId!==activePointer)return;activePointer=null;launchAim();});
for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{isAiming=false;activePointer=null;});
function update() {
            globalTimer++;

            player.blinkTimer++;
            if (player.blinkTimer > 180) {
                player.isBlinking = true;
                if (player.blinkTimer > 195) {
                    player.isBlinking = false;
                    player.blinkTimer = 0;
                }
            }

            // Clean, Horizontal Airplanes with perfectly spanned banners & spaced timing (No crowding)
            
if(globalTimer===90||globalTimer%1000===0){
 flightDirection*=-1;
 airplanes.push({x:flightDirection===1?-80:width+80,y:55+Math.random()*120,speed:flightDirection*.68,
 direction:flightDirection,text:planeMessages[Math.floor(Math.random()*planeMessages.length)]});
}
for (let i = airplanes.length - 1; i >= 0; i--) {
                airplanes[i].x += airplanes[i].speed;
                if (airplanes[i].direction === 1 && airplanes[i].x > width + 380) {
                    airplanes.splice(i, 1);
                } else if (airplanes[i].direction === -1 && airplanes[i].x < -380) {
                    airplanes.splice(i, 1);
                }
            }

            for (let cloud of clouds) {
                cloud.x += cloud.speed;
                if (cloud.x > width + 60) {
                    cloud.x = -60;
                    cloud.y = Math.random() * (height * 0.7) + 30;
                }
            }

            if (Math.random() < 0.025) {
                const fruitsList = ['🍌', '🍓', '🍉', '🍎', '🍇', '🍍', '🍊'];
                fruitDrops.push({
                    x: Math.random() * (width - 40) + 20,
                    y: -30,
                    vy: Math.random() * 1.8 + 1.2,
                    emoji: fruitsList[Math.floor(Math.random() * fruitsList.length)],
                    size: 22
                });
            }

            for (let i = fruitDrops.length - 1; i >= 0; i--) {
                fruitDrops[i].y += fruitDrops[i].vy;
                
                if (Math.hypot(player.x - fruitDrops[i].x, player.y - fruitDrops[i].y) < player.radius + fruitDrops[i].size/2) {
                    playFruitSound();
                    player.vx += (Math.random() - 0.5) * 6;
                    player.vy -= 3;
                    addParticles(fruitDrops[i].x, fruitDrops[i].y, '#fef08a');
                    fruitDrops.splice(i, 1);
                    continue;
                }

                if (fruitDrops[i].y > height + 30) {
                    fruitDrops.splice(i, 1);
                }
            }

            const lvl = levels[currentLevel];

            if (!levelComplete) {
                if (!player.isGrounded) {
                    player.vy += 0.42;
                    player.x += player.vx;
                    player.y += player.vy;
                    player.rotation += player.vx * 0.03;

                    if (player.x - player.radius < 0) {
                        player.x = player.radius;
                        player.vx *= -0.6;
                    }
                    if (player.x + player.radius > width) {
                        player.x = width - player.radius;
                        player.vx *= -0.6;
                    }

                    for (let plat of lvl.platforms) {
                        if (
                            player.x + player.radius > plat.x &&
                            player.x - player.radius < plat.x + plat.w &&
                            player.y + player.radius >= plat.y &&
                            player.y - player.radius < plat.y + plat.h &&
                            player.vy > 0
                        ) {
                            player.y = plat.y - player.radius;
                            player.vy = 0;
                            player.vx *= 0.82;
                            player.isGrounded = true;
                            player.rotation = 0;
                            
                            player.squashX = 1.35;
                            player.squashY = 0.65;
                            addParticles(player.x, player.y + player.radius, plat.color);
                            break;
                        }
                    }

                    if (player.y > height + 50) {
                        initGame();
                    }
                } else {
                    player.vx *= 0.75;
                    if (Math.abs(player.vx) < 0.1) player.vx = 0;
                }

                player.squashX += (1 - player.squashX) * 0.15;
                player.squashY += (1 - player.squashY) * 0.15;

                const goal = lvl.goal;
                if (
                    player.x > goal.x &&
                    player.x < goal.x + goal.w &&
                    player.y > goal.y &&
                    player.y < goal.y + goal.h
                ) {
                    levelComplete = true;
                    triggerVictoryCelebration();
                    setTimeout(() => {
                        document.getElementById('win-modal').classList.remove('opacity-0', 'pointer-events-none');
                    }, 400);
                }
            }
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            for (let star of ambientStars) {
                if (star.fadingOut) {
                    star.alpha -= star.speed;
                    if (star.alpha <= 0.1) star.fadingOut = false;
                } else {
                    star.alpha += star.speed;
                    if (star.alpha >= 0.95) star.fadingOut = true;
                }
                ctx.save();
                ctx.globalAlpha = star.alpha;
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            for (let cloud of clouds) {
                ctx.save();
                ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
                ctx.beginPath();
                ctx.arc(cloud.x, cloud.y, cloud.size, 0, Math.PI * 2);
                ctx.arc(cloud.x + cloud.size * 0.6, cloud.y - cloud.size * 0.2, cloud.size * 0.7, 0, Math.PI * 2);
                ctx.arc(cloud.x + cloud.size * 1.2, cloud.y, cloud.size * 0.8, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            for(const plane of airplanes)drawAirplane(plane);
const lvl = levels[currentLevel];

            // 1. Enhanced Platform Styling (More beautiful, organic shapes)
            for (let plat of lvl.platforms) {
                ctx.save();
                ctx.fillStyle = plat.color;
                ctx.shadowColor = plat.color;
                ctx.shadowBlur = 14;
                ctx.beginPath();
                ctx.roundRect(plat.x, plat.y, plat.w, plat.h, 12);
                ctx.fill();

                // Decorative top highlight bar on platform
                ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
                ctx.beginPath();
                ctx.roundRect(plat.x + 4, plat.y + 2, plat.w - 8, 4, 3);
                ctx.fill();
                ctx.restore();
            }

            // 2. Goal / Sun
            const goal = lvl.goal;
            const sunCenterX = goal.x + goal.w / 2;
            const sunCenterY = goal.y + goal.h / 2;

            ctx.save();
            const sunGrad = ctx.createRadialGradient(sunCenterX, sunCenterY, 5, sunCenterX, sunCenterY, 40);
            sunGrad.addColorStop(0, '#fef08a');
            sunGrad.addColorStop(0.6, '#f59e0b');
            sunGrad.addColorStop(1, 'transparent');
            ctx.fillStyle = sunGrad;
            ctx.beginPath();
            ctx.arc(sunCenterX, sunCenterY, 40, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#f59e0b';
            ctx.shadowColor = '#fbbf24';
            ctx.shadowBlur = 24;
            ctx.beginPath();
            ctx.arc(sunCenterX, sunCenterY, goal.w / 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            ctx.fillStyle = '#78350f';
            ctx.beginPath();
            ctx.arc(sunCenterX - 6, sunCenterY - 3, 3, 0, Math.PI * 2);
            ctx.arc(sunCenterX + 6, sunCenterY - 3, 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(sunCenterX, sunCenterY + 3, 6, 0, Math.PI);
            ctx.stroke();

            const waveOffset = Math.sin(globalTimer * 0.1) * 6;
            ctx.font = '16px sans-serif';
            ctx.fillText('👋', sunCenterX + 18, sunCenterY + waveOffset);
            ctx.restore();

            // 3. Falling Fruits
            for (let fruit of fruitDrops) {
                ctx.save();
                ctx.font = `${fruit.size}px sans-serif`;
                ctx.fillText(fruit.emoji, fruit.x - fruit.size/2, fruit.y + fruit.size/2);
                ctx.restore();
            }

            // 4. Aiming Slingshot
            if (isAiming) {
                ctx.save();
                const pullX = player.x + (aimStartX - aimCurrentX);
                const pullY = player.y + (aimStartY - aimCurrentY);

                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 3;
                ctx.setLineDash([4, 6]);
                ctx.beginPath();
                ctx.moveTo(player.x, player.y);
                ctx.lineTo(pullX, pullY);
                ctx.stroke();

                ctx.strokeStyle = '#fef08a';
                ctx.lineWidth = 5;
                ctx.setLineDash([]);
                ctx.shadowColor = '#f59e0b';
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.moveTo(player.x, player.y);
                ctx.lineTo(aimCurrentX, aimCurrentY);
                ctx.stroke();
                ctx.restore();
            }

            // 5. Particles & Celebration Flowers
            for (let i = particles.length - 1; i >= 0; i--) {
                let p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.alpha -= p.decay;
                if (p.alpha <= 0) {
                    particles.splice(i, 1);
                    continue;
                }
                ctx.save();
                ctx.globalAlpha = p.alpha;
                if (p.isFlower) {
                    ctx.font = '18px sans-serif';
                    ctx.fillText(['🌸', '🌻', '🌷', '🌺', '✨'][i % 5], p.x, p.y);
                } else {
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }

            // 6. Character (Ay Dede)
            ctx.save();
            ctx.translate(player.x, player.y);
            ctx.rotate(player.rotation);
            ctx.scale(player.squashX, player.squashY);

            ctx.shadowColor = '#fef08a';
            ctx.shadowBlur = 24;
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(6, -3, player.radius * 0.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            ctx.fillStyle = '#ffffff';
            if (player.isBlinking) {
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(-6, -3);
                ctx.lineTo(-2, -3);
                ctx.stroke();
            } else {
                ctx.beginPath();
                ctx.arc(-4, -2, 3, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#1e1b4b';
                ctx.beginPath();
                ctx.arc(-4, -2, 1.2, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(-4, 3, 3, 0, Math.PI);
            ctx.stroke();

            ctx.restore();
        }

        
let lastTick=0,accumulator=0;
function gameLoop(now){
 if(!lastTick)lastTick=now;
 const delta=Math.min(100,now-lastTick);lastTick=now;
 if(!gamePaused){accumulator+=delta;while(accumulator>=1000/60){update();accumulator-=1000/60;}draw();}
 else accumulator=0;
 requestAnimationFrame(gameLoop);
}
function resetGame() {
            initGame();draw();
        }

        function nextLevel() {
            currentLevel = (currentLevel + 1) % levels.length;
            initGame();
        }

        window.onload = () => {
 fitGame();
            initGame();
            requestAnimationFrame(gameLoop);
        };
    
function fitGame(){
 const area=document.querySelector('.play-space');
 const scale=Math.max(.05,Math.min((area.clientWidth-12)/400,(area.clientHeight-12)/560));
 document.querySelector('.board').style.width=(400*scale)+'px';
 document.querySelector('.board').style.height=(560*scale)+'px';
 canvas.style.width=(400*scale)+'px';canvas.style.height=(560*scale)+'px';
}
function setPaused(value){
 gamePaused=value;isAiming=false;activePointer=null;
 document.body.classList.toggle('is-paused',value);
 if(value)audioCtx?.suspend();else audioCtx?.resume().catch(()=>{});
 document.querySelector('[data-local-pause]').textContent=value?'▶ Devam et':'Ⅱ Duraklat';
 parent.postMessage({type:value?'masal-game-paused':'masal-game-running'},'*');
}
window.MBGameRuntime={pause:()=>setPaused(true),resume:()=>setPaused(false),reset:()=>{initGame();draw();}};
window.addEventListener('message',e=>{
 if(e.source!==parent||e.data?.type!=='masal-game-display')return;
 const action=e.data.action;
 if(action==='pause'||action==='stop')setPaused(true);
 if(action==='resume')setPaused(false);
 if(action==='restart'){initGame();setPaused(false);}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPaused(true);});
document.querySelector('[data-local-pause]').onclick=()=>setPaused(!gamePaused);
document.querySelector('[data-replay]').onclick=()=>{initGame();setPaused(false);};
window.addEventListener('resize',fitGame);window.visualViewport?.addEventListener('resize',fitGame);
window.addEventListener('load',()=>parent.postMessage({type:'masal-game-screen-ready'},'*'));
