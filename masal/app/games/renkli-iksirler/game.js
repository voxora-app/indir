
        const canvas = document.getElementById('gameCanvas');
        const ctx = canvas.getContext('2d');

        const width = 390;
        const height = 540;
        canvas.width = width;
        canvas.height = height;

        let currentLevel = 0;
        let moves = 0;
        let tubes = [];
        let selectedTubeIndex = null;
        let particles = [];
        let bottleGlowEffects = [];
        let backgroundStars = [];
        let backgroundBalloons = [];
        let levelComplete = false;
        let gamePaused=false,winTimer=0;
let musicPlaying = false;
        let musicInterval = null;

        let audioCtx = null;
        function initAudio() {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
        }

        // Initialize background stars and balloons for rich celebration atmosphere
        for (let i = 0; i < 40; i++) {
            backgroundStars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2.2 + 0.8,
                alpha: Math.random(),
                speed: Math.random() * 0.02 + 0.005,
                fading: Math.random() > 0.5
            });
        }

        for (let i = 0; i < 6; i++) {
            backgroundBalloons.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.6,
                vy: -Math.random() * 0.8 - 0.4,
                radius: Math.random() * 16 + 12,
                emoji: ['🎈', '🌟', '💖', '⭐', '🦄'][Math.floor(Math.random() * 5)]
            });
        }

        function playSound(type = 'select') {
            try {
                initAudio();
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                
                if (type === 'select') {
                    osc.frequency.setValueAtTime(320, audioCtx.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(480, audioCtx.currentTime + 0.1);
                    gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
                    osc.start();
                    osc.stop(audioCtx.currentTime + 0.1);
                } else if (type === 'drop') {
                    osc.frequency.setValueAtTime(520, audioCtx.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(240, audioCtx.currentTime + 0.15);
                    gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
                    osc.start();
                    osc.stop(audioCtx.currentTime + 0.15);
                } else if (type === 'win') {
                    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
                    notes.forEach((freq, idx) => {
                        const o = audioCtx.createOscillator();
                        const g = audioCtx.createGain();
                        o.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.08);
                        o.type = 'triangle';
                        g.gain.setValueAtTime(0.25, audioCtx.currentTime + idx * 0.08);
                        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.08 + 0.35);
                        o.connect(g);
                        g.connect(audioCtx.destination);
                        o.start(audioCtx.currentTime + idx * 0.08);
                        o.stop(audioCtx.currentTime + idx * 0.08 + 0.35);
                    });
                }
                osc.connect(gain);
                gain.connect(audioCtx.destination);
            } catch (e) {}
        }

        // Extremely immersive, upbeat melody loop
        function toggleMusic() {
if(!musicPlaying&&parent!==window)parent.postMessage({type:"masal-game-audio-request",enabled:true},"*");
            musicPlaying = !musicPlaying;
            document.getElementById('music-status').innerText = musicPlaying ? 'Açık' : 'Kapalı';
            
            if (musicPlaying) {
                initAudio();
                const melody = [
                    261.63, 329.63, 392.00, 523.25, 
                    440.00, 392.00, 329.63, 293.66,
                    349.23, 440.00, 523.25, 659.25,
                    523.25, 440.00, 392.00, 329.63
                ];
                let noteIdx = 0;
                musicInterval = setInterval(() => {
                    if (!musicPlaying) return;
                    try {
                        const osc = audioCtx.createOscillator();
                        const gain = audioCtx.createGain();
                        osc.type = noteIdx % 4 === 0 ? 'triangle' : 'sine';
                        osc.frequency.setValueAtTime(melody[noteIdx], audioCtx.currentTime);
                        
                        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
                        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.28);
                        
                        osc.connect(gain);
                        gain.connect(audioCtx.destination);
                        osc.start();
                        osc.stop(audioCtx.currentTime + 0.28);
                        noteIdx = (noteIdx + 1) % melody.length;
                    } catch(e) {}
                }, 280);
            } else {
                if (musicInterval) clearInterval(musicInterval);
            }
        }

        const ballColors = [
            { id: 1, name: 'Kırmızı', main: '#ef4444', glow: '#f87171', shadow: '#991b1b' },
            { id: 2, name: 'Mavi', main: '#3b82f6', glow: '#60a5fa', shadow: '#1e40af' },
            { id: 3, name: 'Yeşil', main: '#10b981', glow: '#34d399', shadow: '#065f46' },
            { id: 4, name: 'Sarı', main: '#f59e0b', glow: '#fbbf24', shadow: '#b45309' },
            { id: 5, name: 'Mor', main: '#8b5cf6', glow: '#a78bfa', shadow: '#5b21b6' },
            { id: 6, name: 'Turuncu', main: '#f97316', glow: '#fb923c', shadow: '#c2410c' }
        ];

        const levels = [
            {
                tubes: [
                    [1, 2, 3, 1],
                    [3, 1, 2, 2],
                    [2, 3, 1, 3],
                    [],
                    []
                ]
            },
            {
                tubes: [
                    [1, 2, 3, 4],
                    [4, 3, 2, 1],
                    [2, 1, 4, 3],
                    [3, 4, 1, 2],
                    [],
                    []
                ]
            },
            {
                tubes: [
                    [1, 2, 3, 4],
                    [5, 1, 2, 3],
                    [4, 5, 1, 2],
                    [3, 4, 5, 1],
                    [2, 3, 4, 5],
                    [],
                    []
                ]
            },
            {
                tubes: [
                    [1, 3, 2, 5],
                    [2, 4, 1, 3],
                    [3, 5, 4, 2],
                    [4, 1, 5, 1],
                    [5, 2, 3, 4],
                    [],
                    []
                ]
            }
        ];

        function initGame() {
clearTimeout(winTimer);particles=[];
            const lvl = levels[currentLevel];
            tubes = JSON.parse(JSON.stringify(lvl.tubes));
            moves = 0;
            selectedTubeIndex = null;
            levelComplete = false;
            bottleGlowEffects = [];
            document.getElementById('moves-count').innerText = moves;
            document.getElementById('level-indicator').innerText = `SEVİYE ${currentLevel + 1}`;
            document.getElementById('score-count').innerText = `0/${tubes.filter(t=>t.length>0).length}`;
            document.getElementById('win-modal').classList.add('opacity-0', 'pointer-events-none');
        }

        function addParticles(x, y, color) {
            for (let i = 0; i < 14; i++) {
                particles.push({
                    x: x,
                    y: y,
                    vx: (Math.random() - 0.5) * 7,
                    vy: (Math.random() - 0.5) * 7,
                    radius: Math.random() * 4 + 2,
                    color: color,
                    alpha: 1,
                    decay: 0.04
                });
            }
        }

        // Şişe Yerleşim Düzeni (Grid)
        function getBottleLayout() {
            const numTubes = tubes.length;
            const cols = numTubes <= 5 ? numTubes : Math.ceil(numTubes / 2);
            const rows = numTubes <= 5 ? 1 : 2;
            
            const bottleWidth = 52;
            const bottleHeight = 180;
            const spacingX = 22;
            const spacingY = 32;

            let layout = [];
            
            if (rows === 1) {
                const totalWidth = cols * bottleWidth + (cols - 1) * spacingX;
                const startX = (width - totalWidth) / 2;
                const startY = (height - bottleHeight) / 2 + 10;

                for (let i = 0; i < numTubes; i++) {
                    layout.push({
                        x: startX + i * (bottleWidth + spacingX),
                        y: startY,
                        w: bottleWidth,
                        h: bottleHeight
                    });
                }
            } else {
                const topCount = Math.ceil(numTubes / 2);
                const bottomCount = numTubes - topCount;
                
                const topWidth = topCount * bottleWidth + (topCount - 1) * spacingX;
                const startXTop = (width - topWidth) / 2;
                
                const bottomWidth = bottomCount * bottleWidth + (bottomCount - 1) * spacingX;
                const startXBottom = (width - bottomWidth) / 2;

                const startY = (height - (bottleHeight * 2 + spacingY)) / 2 + 10;

                for (let i = 0; i < topCount; i++) {
                    layout.push({
                        x: startXTop + i * (bottleWidth + spacingX),
                        y: startY,
                        w: bottleWidth,
                        h: bottleHeight
                    });
                }
                for (let i = 0; i < bottomCount; i++) {
                    layout.push({
                        x: startXBottom + i * (bottleWidth + spacingX),
                        y: startY + bottleHeight + spacingY,
                        w: bottleWidth,
                        h: bottleHeight
                    });
                }
            }
            return layout;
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

        function handleCanvasClick(e) {
            if (levelComplete||gamePaused) return;
            const pos = getTouchPos(e);
            const layout = getBottleLayout();

            let clickedTubeIndex = -1;
            for (let i = 0; i < layout.length; i++) {
                const t = layout[i];
                if (pos.x >= t.x - 12 && pos.x <= t.x + t.w + 12 && pos.y >= t.y - 25 && pos.y <= t.y + t.h + 15) {
                    clickedTubeIndex = i;
                    break;
                }
            }

            if (clickedTubeIndex === -1) return;

            if (selectedTubeIndex === null) {
                if (tubes[clickedTubeIndex].length > 0) {
                    selectedTubeIndex = clickedTubeIndex;
                    playSound('select');
                }
            } else {
                if (selectedTubeIndex === clickedTubeIndex) {
                    selectedTubeIndex = null;
                } else {
                    const sourceTube = tubes[selectedTubeIndex];
                    const targetTube = tubes[clickedTubeIndex];

                    const ballToMove = sourceTube[sourceTube.length - 1];
                    const canMove = targetTube.length === 0 || (targetTube.length < 4 && targetTube[targetTube.length - 1] === ballToMove);

                    if (canMove) {
                        sourceTube.pop();
                        targetTube.push(ballToMove);
                        moves++;
                        document.getElementById('moves-count').innerText = moves;
                        playSound('drop');

                        // Şişeye parlama efekti ekle
                        const targetLayout = layout[clickedTubeIndex];
                        bottleGlowEffects.push({
                            x: targetLayout.x + targetLayout.w / 2,
                            y: targetLayout.y + targetLayout.h / 2,
                            alpha: 1.0,
                            radius: 35
                        });

                        addParticles(targetLayout.x + targetLayout.w / 2, targetLayout.y + targetLayout.h - (targetTube.length * 36), ballColors.find(b => b.id === ballToMove).main);

                        selectedTubeIndex = null;
                        checkWinCondition();
                    } else {
                        selectedTubeIndex = clickedTubeIndex;
                        playSound('select');
                    }
                }
            }
        }

        canvas.addEventListener('pointerdown',e=>{if(e.isPrimary===false)return;e.preventDefault();handleCanvasClick(e);});
function checkWinCondition() {
            let won = true;
            let completedCount = 0;
            for (let tube of tubes) {
                if (tube.length > 0) {
                    if (tube.length !== 4) {
                        won = false;
                    } else {
                        const firstColor = tube[0];
                        let isUniform = true;
                        for (let color of tube) {
                            if (color !== firstColor) {
                                isUniform = false;
                                won = false;
                                break;
                            }
                        }
                        if (isUniform) completedCount++;
                    }
                }
            }
            document.getElementById('score-count').innerText = `${completedCount}/${tubes.filter(t=>t.length>0).length}`;

            if (won) {
                levelComplete = true;
                playSound('win');
                winTimer=setTimeout(() => {
                    if(!levelComplete)return;
                    document.getElementById('win-modal').classList.remove('opacity-0', 'pointer-events-none');
                }, 400);
            }
        }

        function update() {
            for (let i = bottleGlowEffects.length - 1; i >= 0; i--) {
                let g = bottleGlowEffects[i];
                g.alpha -= 0.04;
                g.radius += 0.8;
                if (g.alpha <= 0) {
                    bottleGlowEffects.splice(i, 1);
                }
            }

            // Update background shooting stars and balloons
            for (let b of backgroundBalloons) {
                b.x += b.vx;
                b.y += b.vy;
                if (b.y < -30) {
                    b.y = height + 30;
                    b.x = Math.random() * width;
                }
                if (b.x < -30) b.x = width + 30;
                if (b.x > width + 30) b.x = -30;
            }
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            // Draw sparkling canvas stars
            for (let star of backgroundStars) {
                if (star.fading) {
                    star.alpha -= star.speed;
                    if (star.alpha <= 0.1) star.fading = false;
                } else {
                    star.alpha += star.speed;
                    if (star.alpha >= 0.95) star.fading = true;
                }
                ctx.save();
                ctx.globalAlpha = star.alpha;
                ctx.fillStyle = '#fef08a';
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            const layout = getBottleLayout();

            // 1. Şişeleri ve İçindeki Topları Çiz (Refined Glass Aesthetics)
            for (let i = 0; i < tubes.length; i++) {
                const t = layout[i];
                const isSelected = selectedTubeIndex === i;
                const tube = tubes[i];

                ctx.save();
                let offsetY = isSelected ? -16 : 0;

                ctx.fillStyle = 'rgba(15, 8, 4, 0.75)';
                ctx.beginPath();
                ctx.roundRect(t.x, t.y + offsetY, t.w, t.h, [14, 14, 30, 30]);
                ctx.fill();

                const ballRadius = 21;
                const startY = t.y + t.h - 22 + offsetY;

                for (let j = 0; j < tube.length; j++) {
                    const colorId = tube[j];
                    const colConfig = ballColors.find(b => b.id === colorId);
                    const ballY = startY - (j * 38);
                    const ballX = t.x + t.w / 2;

                    ctx.save();
                    const grad = ctx.createRadialGradient(ballX - 6, ballY - 6, 2, ballX, ballY, ballRadius);
                    grad.addColorStop(0, colConfig.glow);
                    grad.addColorStop(0.7, colConfig.main);
                    grad.addColorStop(1, colConfig.shadow);

                    ctx.fillStyle = grad;
                    ctx.shadowColor = colConfig.main;
                    ctx.shadowBlur = 12;
                    ctx.beginPath();
                    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }

                // Gorgeous Bottle Outline with realistic curved gloss
                ctx.strokeStyle = isSelected ? '#fbbf24' : 'rgba(255, 255, 255, 0.55)';
                ctx.lineWidth = isSelected ? 4.5 : 3;
                ctx.beginPath();
                ctx.moveTo(t.x + 9, t.y + offsetY);
                ctx.lineTo(t.x + t.w - 9, t.y + offsetY);
                ctx.lineTo(t.x + 12, t.y + 22 + offsetY);
                ctx.lineTo(t.x + 4, t.y + 35 + offsetY);
                ctx.lineTo(t.x + 4, t.y + t.h - 18 + offsetY);
                ctx.quadraticCurveTo(t.x + 4, t.y + t.h + offsetY, t.x + 18, t.y + t.h + offsetY);
                ctx.lineTo(t.x + t.w - 18, t.y + t.h + offsetY);
                ctx.quadraticCurveTo(t.x + t.w - 4, t.y + t.h + offsetY, t.x + t.w - 4, t.y + t.h - 18 + offsetY);
                ctx.lineTo(t.x + t.w - 4, t.y + 35 + offsetY);
                ctx.lineTo(t.x + t.w - 12, t.y + 22 + offsetY);
                ctx.closePath();
                ctx.stroke();

                // Glass Reflection Highlight
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(t.x + 8, t.y + 40 + offsetY);
                ctx.lineTo(t.x + 8, t.y + t.h - 25 + offsetY);
                ctx.stroke();

                ctx.restore();
            }

            for (let g of bottleGlowEffects) {
                ctx.save();
                ctx.globalAlpha = g.alpha;
                ctx.strokeStyle = '#fef08a';
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.arc(g.x, g.y, g.radius, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }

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
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        
let lastTick=0,elapsed=0;
function gameLoop(now){if(!lastTick)lastTick=now;const dt=Math.min(100,now-lastTick);lastTick=now;if(!gamePaused){elapsed+=dt;while(elapsed>=1000/60){update();elapsed-=1000/60;}draw();}else elapsed=0;requestAnimationFrame(gameLoop);}
function resetGame() {
            initGame();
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
    
function stopMusic(){if(musicInterval)clearInterval(musicInterval);musicInterval=null;musicPlaying=false;document.getElementById('music-status').innerText='Kapalı';}
function fitGame(){const area=document.querySelector('.play-space'),scale=Math.max(.05,Math.min((area.clientWidth-16)/390,(area.clientHeight-16)/540));const board=document.querySelector('.board');board.style.width=(390*scale)+'px';board.style.height=(540*scale)+'px';canvas.style.width=(390*scale)+'px';canvas.style.height=(540*scale)+'px';}
function setPaused(value){gamePaused=value;document.body.classList.toggle('is-paused',value);document.querySelector('[data-local-pause]').textContent=value?'▶ Devam et':'Ⅱ Duraklat';if(value){stopMusic();audioCtx?.suspend();}parent.postMessage({type:value?'masal-game-paused':'masal-game-running'},'*');}
window.MBGameRuntime={pause:()=>setPaused(true),resume:()=>setPaused(false),reset:()=>{stopMusic();initGame();draw();}};
window.addEventListener('message',e=>{if(e.source!==parent)return;const data=e.data;if(data?.type==='masal-audio-control'&&(data.volume===0||data.action==='stop'))stopMusic();if(data?.type!=='masal-game-display')return;if(['pause','stop'].includes(data.action))setPaused(true);if(data.action==='resume')setPaused(false);if(data.action==='restart'){stopMusic();initGame();setPaused(false);}});
document.querySelector('[data-local-pause]').onclick=()=>setPaused(!gamePaused);
document.querySelector('[data-replay]').onclick=()=>{stopMusic();initGame();setPaused(false);};
window.addEventListener('resize',fitGame);window.visualViewport?.addEventListener('resize',fitGame);
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPaused(true);});
window.addEventListener('load',()=>parent.postMessage({type:'masal-game-screen-ready'},'*'));
