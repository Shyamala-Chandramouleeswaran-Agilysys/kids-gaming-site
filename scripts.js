document.addEventListener('DOMContentLoaded', () => {
    // Fetch and apply data from JSON files
    Promise.all([
        fetch('data/branding.json').then(res => res.json()),
        fetch('data/theme.json').then(res => res.json()),
        fetch('data/games.json').then(res => res.json())
    ]).then(([{ brand }, theme, gamesData]) => {
        applyBranding(brand);
        applyTheme(theme);
        populateGames(gamesData.games);
        startCountdown(gamesData.countdownTarget);
        document.getElementById('tagline').textContent = gamesData.tagline;
    });

    function applyBranding(branding) {
        document.getElementById('logo').src = branding.logo.title;
        document.getElementById('favicon').href = branding.logo.favicon;
        document.getElementById('slogan').textContent = branding.slogan;
        
        const contactInfo = document.getElementById('contact-info');
        contactInfo.innerHTML = `<p>Email: ${branding.email} | Phone: ${branding.mobile}</p>`;
        
        const socialMedia = document.getElementById('social-media');
        let socialLinks = '';
        for (const platform in branding.socialMedia) {
            socialLinks += `<a href="${branding.socialMedia[platform]}" target="_blank">${platform}</a> `;
        }
        socialMedia.innerHTML = socialLinks;
    }

    function applyTheme(theme) {
        const root = document.documentElement;
        root.style.setProperty('--primary-color', theme.colors.primary);
        root.style.setProperty('--accent-color', theme.colors.accent);
        root.style.setProperty('--bg-color', theme.colors.background);
        root.style.setProperty('--text-color', theme.colors.text);
        if (theme.font.url) {
            const fontLink = document.createElement('link');
            fontLink.href = theme.font.url;
            fontLink.rel = 'stylesheet';
            document.head.appendChild(fontLink);
        }
        root.style.setProperty('--font-family', theme.font.family);
    }

    function populateGames(games) {
        const gamesContainer = document.getElementById('games-container');
        games.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            card.innerHTML = `
                <img src="${game.thumb}" alt="${game.name}">
                <h4>${game.name}</h4>
                <p>${game.description}</p>
                <p>Difficulty: ${game.difficulty}</p>
                <a href="${game.url}" class="btn">Play Now</a>
            `;
            gamesContainer.appendChild(card);
        });
    }

    function startCountdown(targetDate) {
        const timer = document.getElementById('timer');
        const countDownDate = new Date(targetDate).getTime();

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = countDownDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            timer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s `;

            if (distance < 0) {
                clearInterval(interval);
                timer.innerHTML = "EXPIRED";
            }
        }, 1000);
    }
    // TODO: student exercise - Implement a search/filter function for the games list.
});
