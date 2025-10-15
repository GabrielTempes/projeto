// Máscaras simples (CPF, telefone, CEP)
function maskInput(el, type) {
    let v = el.value.replace(/\D/g, '');
    if (type === 'cpf') el.value = v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4').slice(0, 14);
    if (type === 'phone') el.value = v.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3').slice(0, 15);
    if (type === 'cep') el.value = v.replace(/(\d{5})(\d{3})/, '$1-$2').slice(0, 9);
}

// Form validation display
function showError(input, msg) {
    input.setCustomValidity(msg);
    input.reportValidity();
}

document.addEventListener('DOMContentLoaded', () => {
    // attach masks
    document.querySelectorAll('[data-mask]').forEach(el => {
        el.addEventListener('input', () => maskInput(el, el.getAttribute('data-mask')));
    });

    // newsletter localStorage
    const newsForm = document.getElementById('newsletter-form');
    if (newsForm) {
        newsForm.addEventListener('submit', e => {
            e.preventDefault();
            const email = newsForm.querySelector('input[type=email]').value;
            if (!email) { showError(newsForm.querySelector('input[type=email]'), 'Preencha o email'); return; }
            localStorage.setItem('newsletter', email);
            alert('Inscrito na newsletter: ' + email);
            newsForm.reset();
        });
    }

    // gallery lazy load
    const lazyImgs = document.querySelectorAll('img[data-src]');
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                io.unobserve(img);
            }
        });
    }, { rootMargin: '50px' });
    lazyImgs.forEach(i => io.observe(i));

    // charts
    drawCharts();
});

// Simple canvas charts
function drawCharts() {
    // pizza - recursos por projeto
    const pizza = document.getElementById('chart-pie');
    if (pizza && pizza.getContext) {
        const ctx = pizza.getContext('2d');
        const data = [40, 25, 20, 15];
        const colors = ['#0b6b52', '#2ca58d', '#7bd3b3', '#cdefe6'];
        let total = data.reduce((a, b) => a + b, 0);
        let start = 0;
        data.forEach((v, i) => {
            const slice = (v / total) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(100, 75);
            ctx.arc(100, 75, 60, start, start + slice);
            ctx.closePath();
            ctx.fillStyle = colors[i];
            ctx.fill();
            start += slice;
        });
    }

    // linha - voluntários ao longo do tempo
    const line = document.getElementById('chart-line');
    if (line && line.getContext) {
        const ctx = line.getContext('2d');
        const points = [5, 8, 12, 20, 28, 35, 50];
        ctx.beginPath();
        ctx.moveTo(10, 80 - points[0]);
        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(10 + i * 30, 80 - points[i]);
        }
        ctx.strokeStyle = '#0b6b52';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    // barras - impacto por região
    const bar = document.getElementById('chart-bar');
    if (bar && bar.getContext) {
        const ctx = bar.getContext('2d');
        const values = [30, 50, 20, 40];
        values.forEach((v, i) => {
            ctx.fillStyle = '#0b6b52';
            ctx.fillRect(10 + i * 50, 100 - v, 30, v);
        });
    }
}