document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const countDisplay = document.getElementById('count');
    const kataaMsg = document.getElementById('kataa');
    const floatingNames = document.getElementById('floatingNames');
    const fireworks = document.getElementById('fireworks');
    
    // Variables
    let noCount = 0;
    const maxCount = 3;
    let isYesClicked = false;
    
    // ====== 1. CREATE FLOATING "NASERIAN" TEXTS ======
    function createFloatingNames() {
        for (let i = 0; i < 18; i++) {
            setTimeout(() => {
                const name = document.createElement('div');
                name.className = 'floating-name';
                name.textContent = 'Naserian';
                
                // Random position
                name.style.left = Math.random() * 100 + 'vw';
                name.style.top = Math.random() * 100 + 'vh';
                
                // Random color
                const colors = ['#ff1493', '#00ffff', '#ffff00', '#00ff00', '#ff69b4', '#ffffff'];
                name.style.color = colors[Math.floor(Math.random() * colors.length)];
                
                // Random size
                name.style.fontSize = (Math.random() * 30 + 25) + 'px';
                
                // Random animation
                name.style.animationDuration = (Math.random() * 20 + 20) + 's';
                name.style.animationDelay = Math.random() * 10 + 's';
                
                floatingNames.appendChild(name);
            }, i * 200);
        }
    }
    
    // ====== 2. CREATE FIREWORKS ======
    function createFirework(x, y) {
        const firework = document.createElement('div');
        firework.className = 'firework';
        
        // Random color
        const colors = ['#ff1493', '#ff69b4', '#ffff00', '#00ffff', '#00ff00'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Position
        firework.style.left = x + 'px';
        firework.style.top = y + 'px';
        firework.style.backgroundColor = color;
        firework.style.boxShadow = `0 0 20px ${color}`;
        
        fireworks.appendChild(firework);
        
        // Create explosion particles
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createParticle(x, y, color);
            }, i * 30);
        }
        
        // Remove firework after 1.5 seconds
        setTimeout(() => {
            if (firework.parentNode) {
                firework.remove();
            }
        }, 1500);
    }
    
    function createParticle(x, y, color) {
        const particle = document.createElement('div');
        particle.className = 'firework';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.backgroundColor = color;
        particle.style.width = '4px';
        particle.style.height = '4px';
        
        fireworks.appendChild(particle);
        
        // Animate particle
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        let posX = x;
        let posY = y;
        let opacity = 1;
        
        function animate() {
            posX += Math.cos(angle) * speed;
            posY += Math.sin(angle) * speed;
            opacity -= 0.03;
            
            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                if (particle.parentNode) {
                    particle.remove();
                }
            }
        }
        
        animate();
    }
    
    // Random background fireworks
    function startBackgroundFireworks() {
        setInterval(() => {
            if (!isYesClicked && Math.random() > 0.7) {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                createFirework(x, y);
            }
        }, 3000);
    }
    
    // ====== 3. NO BUTTON LOGIC ======
    noBtn.addEventListener('click', function() {
        if (isYesClicked) return; // Don't allow clicks after YES
        
        noCount++;
        countDisplay.textContent = noCount;
        
        // Create click effect
        createButtonEffect(noBtn);
        
        if (noCount >= maxCount) {
            // "kataa baas" mode
            noBtn.disabled = true;
            noBtn.innerHTML = '<i class="fas fa-ban"></i> kataa baas! 😂';
            noBtn.style.background = 'linear-gradient(135deg, #ff0000, #8b0000, #ff0000)';
            noBtn.style.transform = 'scale(0.95)';
            noBtn.style.boxShadow = '0 0 30px #ff0000';
            noBtn.style.cursor = 'not-allowed';
            
            // Show kataa message
            kataaMsg.classList.remove('hidden');
            
            // Create explosion effect
            createExplosionEffect(noBtn);
            
            // Play sound (optional)
            try {
                const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-cartoon-falling-whistle-392.mp3');
                audio.volume = 0.3;
                audio.play();
            } catch (e) {}
            
        } else {
            // Move button randomly
            const maxMove = 150;
            const x = Math.random() * maxMove * 2 - maxMove;
            const y = Math.random() * maxMove * 2 - maxMove;
            const rotate = Math.random() * 60 - 30;
            
            noBtn.style.transform = `translate(${x}px, ${y}px) rotate(${rotate}deg)`;
            
            // Change text
            const responses = [
                "Are you sure? 😢",
                "Think again! 💔",
                "Pretty please? 🥺",
                "My heart! 💔",
                "Try YES instead! 😉",
                "Don't do this! 😭"
            ];
            noBtn.innerHTML = `<i class="fas fa-heart-broken"></i> ${responses[Math.floor(Math.random() * responses.length)]}`;
            
            // Change color
            const colors = ['#ff1493', '#8a2be2', '#4b0082', '#dc143c', '#ff4081'];
            noBtn.style.background = `linear-gradient(135deg, ${colors[noCount % colors.length]}, #4b0082, ${colors[noCount % colors.length]})`;
            
            // Reset position after 1 second
            setTimeout(() => {
                if (noCount < maxCount) {
                    noBtn.style.transform = '';
                }
            }, 1000);
            
            // Mini explosion
            createMiniExplosion(noBtn);
        }
    });
    
    function createButtonEffect(button) {
        const rect = button.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Create ripple effect
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const ripple = document.createElement('div');
                ripple.style.position = 'fixed';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.style.width = '5px';
                ripple.style.height = '5px';
                ripple.style.borderRadius = '50%';
                ripple.style.backgroundColor = '#ff1493';
                ripple.style.zIndex = '1000';
                ripple.style.pointerEvents = 'none';
                
                document.body.appendChild(ripple);
                
                // Animate ripple
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 60 + 40;
                const targetX = x + Math.cos(angle) * distance;
                const targetY = y + Math.sin(angle) * distance;
                
                ripple.animate([
                    { transform: 'scale(1)', opacity: 1 },
                    { transform: 'scale(0)', opacity: 0 }
                ], {
                    duration: 600,
                    easing: 'ease-out'
                });
                
                ripple.style.left = targetX + 'px';
                ripple.style.top = targetY + 'px';
                
                setTimeout(() => {
                    if (ripple.parentNode) ripple.remove();
                }, 600);
            }, i * 50);
        }
    }
    
    function createMiniExplosion(button) {
        const rect = button.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createFirework(x, y);
            }, i * 100);
        }
    }
    
    function createExplosionEffect(button) {
        const rect = button.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Big explosion
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                createFirework(x, y);
            }, i * 50);
        }
    }
    
    // ====== 4. YES BUTTON LOGIC ======
    yesBtn.addEventListener('click', function() {
        if (isYesClicked) return;
        isYesClicked = true;
        
        // Celebration effects
        yesBtn.innerHTML = '<i class="fas fa-heart"></i> YAY! 🎉💖🎊';
        yesBtn.style.background = 'linear-gradient(135deg, #00ff00, #00cc00, #00ff00)';
        yesBtn.style.transform = 'scale(1.15)';
        yesBtn.style.boxShadow = '0 0 50px #00ff00';
        yesBtn.disabled = true;
        
        // Disable NO button
        noBtn.disabled = true;
        
        // Create heart explosion
        createHeartExplosion();
        
        // Massive fireworks celebration
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                createFirework(x, y);
            }, i * 80);
        }
        
        // Play celebration sound
        try {
            const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-happy-crowd-laugh-464.mp3');
            audio.volume = 0.4;
            audio.play();
        } catch (e) {}
        
        // Redirect to confession page after 2.5 seconds
        setTimeout(() => {
            window.location.href = 'confession.html';
        }, 2500);
    });
    
    function createHeartExplosion() {
        const hearts = ['❤️', '💖', '💕', '💘', '💝', '💓', '💗', '💞'];
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        for (let i = 0; i < 40; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.position = 'fixed';
                heart.style.left = centerX + 'px';
                heart.style.top = centerY + 'px';
                heart.style.fontSize = (Math.random() * 40 + 25) + 'px';
                heart.style.zIndex = '1000';
                heart.style.pointerEvents = 'none';
                heart.style.textShadow = '0 0 15px currentColor';
                
                document.body.appendChild(heart);
                
                // Animate heart
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 300 + 200;
                const targetX = centerX + Math.cos(angle) * distance;
                const targetY = centerY + Math.sin(angle) * distance;
                const rotation = Math.random() * 720;
                
                heart.animate([
                    { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
                    { transform: `translate(${targetX - centerX}px, ${targetY - centerY}px) scale(0) rotate(${rotation}deg)`, opacity: 0 }
                ], {
                    duration: 1800,
                    easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
                }).onfinish = () => {
                    if (heart.parentNode) heart.remove();
                };
            }, i * 50);
        }
    }
    
    // ====== 5. INITIALIZE ======
    createFloatingNames();
    startBackgroundFireworks();
    
    // Initial fireworks
    setTimeout(() => {
        for (let i = 0; i < 5; i++) {
            createFirework(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }
    }, 1000);
});