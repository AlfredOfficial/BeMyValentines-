const noBtn = document.getElementById('no-button');
        const yesBtn = document.getElementById('yes-button');
        const questionScreen = document.getElementById('question-screen');
        const successScreen = document.getElementById('success-screen');
        const headline = document.getElementById('headline');
        const iconContainer = document.getElementById('icon-container');
        
        let yesScale = 1;
        const scaleIncrement = 0.5; // How much to grow each time

        function moveNoButton() {
            // Grow the Yes button
            yesScale += scaleIncrement;
            yesBtn.style.transform = `scale(${yesScale})`;

            // If Yes button gets huge, fade out other elements to make room
            if (yesScale > 3) {
                headline.style.opacity = '0.2';
                iconContainer.style.opacity = '0.2';
            }

            // Move the No button
            const padding = 20;
            const maxX = window.innerWidth - noBtn.offsetWidth - padding;
            const maxY = window.innerHeight - noBtn.offsetHeight - padding;
            
            const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
            const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

            noBtn.style.position = 'fixed';
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
        }

        // Desktop interaction
        noBtn.addEventListener('mouseover', moveNoButton);
        
        // Mobile interaction
        noBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            moveNoButton();
        });

        // Yes button click logic
        yesBtn.addEventListener('click', () => {
            questionScreen.style.display = 'none';
            successScreen.classList.remove('hidden');
            document.body.style.backgroundColor = '#fff0f3';
            startHeartRain();
        });

        function startHeartRain() {
            const symbols = ['❤️', '💖', '💝', '✨'];
            setInterval(() => {
                const heart = document.createElement('div');
                heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
                heart.className = 'heart';
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.top = '100vh';
                heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
                heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
                document.body.appendChild(heart);

                setTimeout(() => heart.remove(), 3000);
            }, 200);
        }