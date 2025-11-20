// 背景画像のパララックス効果用の初期化
document.querySelector('.hero')?.style.setProperty('--scroll-offset', '0px');

// スムーズスクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// トラックの3Dアニメーション強化
const truck3d = document.getElementById('truck3d');
let mouseX = 0;
let mouseY = 0;
let animationX = 0;
let animationY = 0;
let baseX = 0;
let baseY = 0;
let time = 0;

// ベースの自動移動アニメーション
function baseAnimation() {
    time += 0.02;
    baseX = Math.sin(time) * 50;
    baseY = Math.cos(time * 0.7) * 10;
}

// マウス追従アニメーション
document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
});

// スムーズな追従アニメーション
function animateTruck() {
    baseAnimation();
    animationX += (mouseX - animationX) * 0.1;
    animationY += (mouseY - animationY) * 0.1;
    
    if (truck3d) {
        // ベースアニメーション + マウス追従
        truck3d.style.transform = `
            translateX(${baseX + animationX}px) 
            translateY(${baseY + animationY}px) 
            rotateY(${(baseX + animationX) * 0.2}deg) 
            rotateX(${-(baseY + animationY) * 0.2}deg)
        `;
    }
    requestAnimationFrame(animateTruck);
}

animateTruck();

// 天気情報の取得と表示
const WEATHER_API_KEY = 'YOUR_API_KEY'; // OpenWeatherMap APIキーを設定してください
const CITY = 'Kagoshima,jp';
const WEATHER_API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${WEATHER_API_KEY}&units=metric&lang=ja`;

// 天気情報を取得する関数
async function fetchWeather() {
    const weatherWidget = document.getElementById('weatherWidget');
    const weatherLoading = document.getElementById('weatherLoading');
    const weatherIcon = document.getElementById('weatherIcon');
    const temperature = document.getElementById('temperature');
    const humidity = document.getElementById('humidity');
    const weatherDescription = document.getElementById('weatherDescription');

    // APIキーが設定されていない場合の処理
    if (WEATHER_API_KEY === 'YOUR_API_KEY') {
        // デモ用のダミーデータを表示
        displayDemoWeather();
        return;
    }

    try {
        weatherLoading.classList.add('show');
        
        const response = await fetch(WEATHER_API_URL);
        
        if (!response.ok) {
            throw new Error('天気情報の取得に失敗しました');
        }
        
        const data = await response.json();
        
        // 天気情報を表示
        const temp = Math.round(data.main.temp);
        const hum = data.main.humidity;
        const iconCode = data.weather[0].icon;
        const description = data.weather[0].description;
        
        temperature.textContent = temp;
        humidity.textContent = hum;
        weatherDescription.textContent = description;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        weatherIcon.alt = description;
        
        weatherLoading.classList.remove('show');
        
        // アニメーション効果
        weatherWidget.style.animation = 'weatherFadeIn 0.5s ease-out';
        
    } catch (error) {
        console.error('天気情報の取得エラー:', error);
        weatherLoading.textContent = '天気情報を取得できませんでした';
        displayDemoWeather();
    }
}

// デモ用の天気情報を表示（APIキーがない場合）
function displayDemoWeather() {
    const weatherIcon = document.getElementById('weatherIcon');
    const temperature = document.getElementById('temperature');
    const humidity = document.getElementById('humidity');
    const weatherDescription = document.getElementById('weatherDescription');
    const weatherLoading = document.getElementById('weatherLoading');
    
    // デモデータ
    const demoData = {
        temp: 22,
        hum: 65,
        icon: '01d',
        description: '晴れ'
    };
    
    temperature.textContent = demoData.temp;
    humidity.textContent = demoData.hum;
    weatherDescription.textContent = demoData.description;
    weatherIcon.src = `https://openweathermap.org/img/wn/${demoData.icon}@2x.png`;
    weatherIcon.alt = demoData.description;
    
    weatherLoading.classList.remove('show');
    
    // デモモードのメッセージを表示
    const demoMessage = document.createElement('div');
    demoMessage.className = 'weather-demo-message';
    demoMessage.textContent = '※デモモード（APIキーを設定してください）';
    demoMessage.style.cssText = 'font-size: 0.7rem; color: #666; text-align: center; margin-top: 0.5rem;';
    document.getElementById('weatherWidget').appendChild(demoMessage);
}

// ページ読み込み時に天気情報を取得
window.addEventListener('load', () => {
    fetchWeather();
    // 30分ごとに天気情報を更新
    setInterval(fetchWeather, 30 * 60 * 1000);
});

// おみくじ機能
const omikujiButton = document.getElementById('omikujiButton');
const omikujiResultInner = document.getElementById('omikujiResultInner');

// おみくじの結果データ
const omikujiResults = [
    {
        type: '大吉',
        class: 'daikichi',
        messages: [
            '今日は最高の一日になりそうです！',
            '運気が上昇中！新しいチャンスが訪れます',
            '引越しも順調に進みそうです',
            'すべてが良い方向に向かいます'
        ]
    },
    {
        type: '中吉',
        class: 'chukichi',
        messages: [
            '今日は良い日になりそうです',
            '運気は良好です。積極的に行動を',
            '引越しの準備も順調に進みます',
            '努力が実を結ぶ日です'
        ]
    },
    {
        type: '小吉',
        class: 'shokichi',
        messages: [
            '穏やかな一日になりそうです',
            '小さな幸運が訪れます',
            '引越しも無事に進みます',
            '平穏な日々が続きます'
        ]
    },
    {
        type: '吉',
        class: 'kichi',
        messages: [
            '順調な一日になりそうです',
            '運気は安定しています',
            '引越しも問題なく進みます',
            '着実に前進できます'
        ]
    },
    {
        type: '末吉',
        class: 'suekichi',
        messages: [
            '少し注意が必要ですが、大丈夫です',
            '慎重に行動すれば良い結果が',
            '引越しも丁寧に準備すれば安心です',
            '小さな努力が大切です'
        ]
    },
    {
        type: '凶',
        class: 'kyo',
        messages: [
            '今日は慎重に行動しましょう',
            '無理をせず、安全第一で',
            '引越しの準備は念入りに',
            '来週には運気が回復します'
        ]
    }
];

// おみくじを引く関数
function drawOmikuji() {
    // ボタンを無効化
    omikujiButton.disabled = true;
    omikujiButton.style.opacity = '0.6';
    
    // アニメーション効果（シャッフル）
    let shuffleCount = 0;
    const shuffleInterval = setInterval(() => {
        const randomResult = omikujiResults[Math.floor(Math.random() * omikujiResults.length)];
        omikujiResultInner.innerHTML = `
            <div class="omikuji-fortune">
                <div class="omikuji-fortune-type ${randomResult.class}">${randomResult.type}</div>
            </div>
        `;
        shuffleCount++;
        
        if (shuffleCount >= 10) {
            clearInterval(shuffleInterval);
            
            // 最終結果を決定
            const finalResult = omikujiResults[Math.floor(Math.random() * omikujiResults.length)];
            const randomMessage = finalResult.messages[Math.floor(Math.random() * finalResult.messages.length)];
            
            setTimeout(() => {
                omikujiResultInner.innerHTML = `
                    <div class="omikuji-fortune">
                        <div class="omikuji-fortune-type ${finalResult.class}">${finalResult.type}</div>
                        <div class="omikuji-fortune-message">${randomMessage}</div>
                    </div>
                `;
                
                // ボタンを再有効化
                setTimeout(() => {
                    omikujiButton.disabled = false;
                    omikujiButton.style.opacity = '1';
                }, 500);
            }, 200);
        }
    }, 100);
}

// おみくじボタンのイベントリスナー
if (omikujiButton) {
    omikujiButton.addEventListener('click', drawOmikuji);
}

// スクロールアニメーション
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.classList.remove('hidden');
        }
    });
}, observerOptions);

// アニメーション対象要素を監視
document.querySelectorAll('.service-card, .feature-item, .stat-item').forEach(el => {
    el.classList.add('hidden');
    observer.observe(el);
});

// カウントアップアニメーション
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// 統計数値のカウントアップ
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const statNumber = entry.target.querySelector('.stat-number');
            const target = parseInt(statNumber.getAttribute('data-target'));
            animateCounter(statNumber, target);
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(stat => {
    statObserver.observe(stat);
});

// フォーム送信処理
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 送信アニメーション
        const submitButton = contactForm.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        submitButton.textContent = '送信中...';
        submitButton.disabled = true;
        
        // アニメーション効果
        submitButton.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            submitButton.textContent = '送信完了！';
            submitButton.style.background = '#4CAF50';
            submitButton.style.transform = 'scale(1)';
            
            // フォームリセット
            setTimeout(() => {
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.style.background = '';
                submitButton.disabled = false;
            }, 2000);
        }, 1000);
    });
}

// ヘッダーのスクロール効果
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    // 背景画像のパララックス効果
    const hero = document.querySelector('.hero');
    if (hero && currentScroll < window.innerHeight) {
        const parallaxSpeed = currentScroll * 0.5;
        hero.style.setProperty('--scroll-offset', `${parallaxSpeed}px`);
    }
    
    lastScroll = currentScroll;
});

// サービスカードのホバーアニメーション強化
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.05) rotateY(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
    });
});

// パーティクルアニメーション（背景装飾）
function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 5 + 2 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = 'rgba(255, 235, 59, 0.5)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.pointerEvents = 'none';
    particle.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out infinite`;
    particle.style.zIndex = '1';
    
    document.querySelector('.hero').appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 5000);
}

// パーティクルを定期的に生成
setInterval(createParticle, 1000);

// ページロード時のアニメーション
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// トラックの追加アニメーション（定期的に動きを変える）
setInterval(() => {
    if (truck3d) {
        truck3d.style.animation = 'none';
        setTimeout(() => {
            truck3d.style.animation = '';
        }, 10);
    }
}, 10000);

// お問い合わせボタンのクリックイベント
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// ウィンドウリサイズ時の調整
window.addEventListener('resize', () => {
    // レスポンシブ調整が必要な場合の処理
    resizeCanvas();
});

// 落書き機能（Canvas API）
const drawingContainer = document.getElementById('drawingContainer');
const drawingCanvas = document.getElementById('drawingCanvas');
const drawingToggle = document.getElementById('drawingToggle');
const drawingClear = document.getElementById('drawingClear');
const drawingColor = document.getElementById('drawingColor');
const drawingSize = document.getElementById('drawingSize');
const drawingSizeValue = document.getElementById('drawingSizeValue');
const drawingIconButton = document.getElementById('drawingIconButton');

let isDrawing = false;
let isDrawingMode = false;
let ctx = null;

// Canvasの初期化
function initCanvas() {
    if (!drawingCanvas) return;
    
    ctx = drawingCanvas.getContext('2d');
    resizeCanvas();
    
    // 描画スタイルの初期設定
    ctx.strokeStyle = drawingColor.value;
    ctx.lineWidth = drawingSize.value;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
}

// Canvasのサイズを調整
function resizeCanvas() {
    if (!drawingCanvas) return;
    
    const rect = drawingCanvas.getBoundingClientRect();
    drawingCanvas.width = window.innerWidth;
    drawingCanvas.height = window.innerHeight;
    
    // 高DPIディスプレイ対応
    const dpr = window.devicePixelRatio || 1;
    const rect2 = drawingCanvas.getBoundingClientRect();
    
    drawingCanvas.width = rect2.width * dpr;
    drawingCanvas.height = rect2.height * dpr;
    
    if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.strokeStyle = drawingColor.value;
        ctx.lineWidth = drawingSize.value;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
    }
}

// 描画開始
function startDrawing(e) {
    if (!isDrawingMode) return;
    
    isDrawing = true;
    const rect = drawingCanvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    
    e.preventDefault();
}

// 描画中
function draw(e) {
    if (!isDrawing || !isDrawingMode) return;
    
    const rect = drawingCanvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    
    e.preventDefault();
}

// 描画終了
function stopDrawing(e) {
    if (!isDrawing) return;
    
    isDrawing = false;
    ctx.beginPath();
    
    e.preventDefault();
}

// 落書きモードの切り替え関数
function toggleDrawingMode() {
    isDrawingMode = !isDrawingMode;
    drawingContainer.classList.toggle('active', isDrawingMode);
    
    if (drawingToggle) {
        drawingToggle.classList.toggle('active', isDrawingMode);
        
        // ボタンのテキストとアイコンを更新
        const penText = drawingToggle.querySelector('.pen-text');
        const penStatus = document.getElementById('penStatus');
        
        if (isDrawingMode) {
            penText.textContent = 'ペン ON';
            if (penStatus) {
                penStatus.textContent = 'ON';
                penStatus.classList.add('active');
            }
            drawingCanvas.style.cursor = 'crosshair';
        } else {
            penText.textContent = 'ペン OFF';
            if (penStatus) {
                penStatus.textContent = 'OFF';
                penStatus.classList.remove('active');
            }
            drawingCanvas.style.cursor = 'default';
            isDrawing = false; // 描画を停止
        }
    }
    
    // アイコンボタンの状態を更新
    if (drawingIconButton) {
        drawingIconButton.classList.toggle('active', isDrawingMode);
    }
    
    if (isDrawingMode) {
        resizeCanvas();
    }
}

// 落書きモードの切り替え
if (drawingToggle) {
    drawingToggle.addEventListener('click', toggleDrawingMode);
}

// アイコンボタンで落書きモードを開く
if (drawingIconButton) {
    drawingIconButton.addEventListener('click', () => {
        if (!isDrawingMode) {
            toggleDrawingMode();
        }
    });
}

// キャンバスのクリア
if (drawingClear) {
    drawingClear.addEventListener('click', () => {
        if (ctx) {
            ctx.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
        }
    });
}

// 色の変更
function updateColor(color) {
    if (ctx) {
        ctx.strokeStyle = color;
    }
    if (drawingColor) {
        drawingColor.value = color;
    }
    const currentColorDisplay = document.getElementById('currentColorDisplay');
    if (currentColorDisplay) {
        currentColorDisplay.style.background = color;
    }
    // プリセットボタンのアクティブ状態を更新
    document.querySelectorAll('.color-preset').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-color') === color) {
            btn.classList.add('active');
        }
    });
}

if (drawingColor) {
    drawingColor.addEventListener('change', (e) => {
        updateColor(e.target.value);
    });
}

// プリセットカラーボタン
document.querySelectorAll('.color-preset').forEach(btn => {
    btn.addEventListener('click', () => {
        const color = btn.getAttribute('data-color');
        updateColor(color);
    });
});

// 現在の色表示を初期化
if (drawingColor) {
    updateColor(drawingColor.value);
}

// 線の太さの変更
if (drawingSize) {
    drawingSize.addEventListener('input', (e) => {
        const size = e.target.value;
        if (ctx) {
            ctx.lineWidth = size;
        }
        if (drawingSizeValue) {
            drawingSizeValue.textContent = size + 'px';
        }
    });
}

// マウスイベント
if (drawingCanvas) {
    drawingCanvas.addEventListener('mousedown', startDrawing);
    drawingCanvas.addEventListener('mousemove', draw);
    drawingCanvas.addEventListener('mouseup', stopDrawing);
    drawingCanvas.addEventListener('mouseout', stopDrawing);
    
    // タッチイベント（モバイル対応）
    drawingCanvas.addEventListener('touchstart', startDrawing);
    drawingCanvas.addEventListener('touchmove', draw);
    drawingCanvas.addEventListener('touchend', stopDrawing);
    drawingCanvas.addEventListener('touchcancel', stopDrawing);
}

// ページ読み込み時にCanvasを初期化
window.addEventListener('load', () => {
    initCanvas();
    
    // トレーラー画像の読み込みエラー処理
    const trailerImage = document.getElementById('trailerImage');
    if (trailerImage) {
        trailerImage.addEventListener('error', function() {
            // 画像が読み込めない場合、トレーラーらしい画像URLにフォールバック
            this.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&auto=format&fit=crop';
            // または、別のトレーラー画像URLを使用
            // this.src = 'https://example.com/trailer.jpg';
        });
    }
});

// リサイズ時にCanvasを再調整
window.addEventListener('resize', () => {
    if (isDrawingMode) {
        resizeCanvas();
    }
});

