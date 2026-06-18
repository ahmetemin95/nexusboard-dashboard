/* ============================================
   NEXUSBOARD — Dashboard JavaScript
   Charts, Sidebar, Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ========== SIDEBAR TOGGLE (Mobile) ==========
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    const sidebarClose = document.getElementById('sidebarClose');
    const overlay = document.getElementById('sidebarOverlay');

    function openSidebar() {
        sidebar.classList.add('open');
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        sidebar.classList.remove('open');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', openSidebar);
    sidebarClose.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);

    // ========== NAV ITEM ACTIVE STATE ==========
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            closeSidebar();
        });
    });

    // ========== CHART COLORS ==========
    const chartColors = {
        accent: '#6366f1',
        accentLight: '#818cf8',
        green: '#10b981',
        blue: '#3b82f6',
        purple: '#8b5cf6',
        yellow: '#f59e0b',
        cyan: '#06b6d4',
        red: '#ef4444',
        gridLine: 'rgba(255,255,255,0.04)',
        textMuted: '#71717a'
    };

    // ========== REVENUE CHART ==========
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        const gradient = revenueCtx.getContext('2d');
        const gradientFill = gradient.createLinearGradient(0, 0, 0, 280);
        gradientFill.addColorStop(0, 'rgba(99, 102, 241, 0.25)');
        gradientFill.addColorStop(1, 'rgba(99, 102, 241, 0)');

        const gradientFill2 = gradient.createLinearGradient(0, 0, 0, 280);
        gradientFill2.addColorStop(0, 'rgba(16, 185, 129, 0.15)');
        gradientFill2.addColorStop(1, 'rgba(16, 185, 129, 0)');

        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'Revenue 2026',
                        data: [32000, 36000, 34500, 41000, 44200, 48256],
                        borderColor: chartColors.accent,
                        backgroundColor: gradientFill,
                        borderWidth: 2.5,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: chartColors.accent,
                        pointBorderColor: '#16161a',
                        pointBorderWidth: 2,
                        pointRadius: 0,
                        pointHoverRadius: 6
                    },
                    {
                        label: 'Revenue 2025',
                        data: [28000, 30000, 29500, 35000, 37800, 39200],
                        borderColor: chartColors.green,
                        backgroundColor: gradientFill2,
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 5,
                        borderDash: [5, 5]
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        align: 'end',
                        labels: {
                            color: chartColors.textMuted,
                            font: { size: 11, family: 'Inter' },
                            boxWidth: 12,
                            boxHeight: 3,
                            padding: 16,
                            usePointStyle: false
                        }
                    },
                    tooltip: {
                        backgroundColor: '#1c1c21',
                        titleColor: '#fafafa',
                        bodyColor: '#a1a1aa',
                        borderColor: '#2a2a30',
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        titleFont: { size: 12, weight: 600 },
                        bodyFont: { size: 12 },
                        displayColors: true,
                        boxWidth: 8,
                        boxHeight: 8,
                        boxPadding: 4,
                        callbacks: {
                            label: function(ctx) {
                                return ' $' + ctx.parsed.y.toLocaleString();
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: chartColors.gridLine, drawBorder: false },
                        ticks: { color: chartColors.textMuted, font: { size: 11 } },
                        border: { display: false }
                    },
                    y: {
                        grid: { color: chartColors.gridLine, drawBorder: false },
                        ticks: {
                            color: chartColors.textMuted,
                            font: { size: 11 },
                            callback: v => '$' + (v/1000) + 'K'
                        },
                        border: { display: false },
                        beginAtZero: false
                    }
                }
            }
        });
    }

    // ========== CATEGORY DOUGHNUT CHART ==========
    const categoryCtx = document.getElementById('categoryChart');
    if (categoryCtx) {
        const categoryData = [
            { label: 'Electronics', value: 35, color: chartColors.accent },
            { label: 'Clothing', value: 25, color: chartColors.green },
            { label: 'Software', value: 22, color: chartColors.purple },
            { label: 'Services', value: 18, color: chartColors.yellow }
        ];

        new Chart(categoryCtx, {
            type: 'doughnut',
            data: {
                labels: categoryData.map(d => d.label),
                datasets: [{
                    data: categoryData.map(d => d.value),
                    backgroundColor: categoryData.map(d => d.color),
                    borderColor: '#16161a',
                    borderWidth: 3,
                    hoverOffset: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '72%',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#1c1c21',
                        titleColor: '#fafafa',
                        bodyColor: '#a1a1aa',
                        borderColor: '#2a2a30',
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(ctx) {
                                return ' ' + ctx.parsed + '%';
                            }
                        }
                    }
                }
            }
        });

        // Build custom legend
        const legendContainer = document.getElementById('categoryLegend');
        categoryData.forEach(item => {
            const el = document.createElement('div');
            el.className = 'legend-item';
            el.innerHTML = `
                <div class="legend-left">
                    <div class="legend-dot" style="background:${item.color}"></div>
                    <span class="legend-label">${item.label}</span>
                </div>
                <span class="legend-value">${item.value}%</span>
            `;
            legendContainer.appendChild(el);
        });
    }

    // ========== SPARKLINE MINI CHARTS ==========
    function createSparkline(containerId, data, color) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const canvas = document.createElement('canvas');
        canvas.width = container.offsetWidth || 200;
        canvas.height = 40;
        container.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min || 1;
        const stepX = w / (data.length - 1);

        // Gradient
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, color);
        grad.addColorStop(1, 'transparent');

        // Path
        ctx.beginPath();
        ctx.moveTo(0, h);
        data.forEach((val, i) => {
            const x = i * stepX;
            const y = h - ((val - min) / range) * h * 0.8;
            if (i === 0) ctx.lineTo(x, y);
            else {
                const prevX = (i - 1) * stepX;
                const prevY = h - ((data[i - 1] - min) / range) * h * 0.8;
                const cpx = (prevX + x) / 2;
                ctx.bezierCurveTo(cpx, prevY, cpx, y, x, y);
            }
        });
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
    }

    createSparkline('sparkRevenue', [32, 36, 34, 41, 44, 48], chartColors.green);
    createSparkline('sparkOrders', [180, 210, 195, 230, 250, 245], chartColors.blue);
    createSparkline('sparkCustomers', [40, 55, 52, 70, 85, 95], chartColors.purple);
    createSparkline('sparkConversion', [3.8, 3.6, 3.5, 3.4, 3.3, 3.2], chartColors.yellow);

    // ========== CHART PERIOD TOGGLE ==========
    const chartFilters = document.querySelectorAll('.chart-filter');
    chartFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            chartFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // ========== ANIMATE STAT CARD VALUES ==========
    const statValues = document.querySelectorAll('.stat-card-value');
    const observerOptions = { threshold: 0.5 };

    const valueObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent.trim();

                // Parse value
                let prefix = '';
                let suffix = '';
                let target = 0;
                let decimals = 0;

                if (text.startsWith('$')) {
                    prefix = '$';
                    const numStr = text.replace(/[$,]/g, '');
                    target = parseFloat(numStr);
                    decimals = 0;
                } else if (text.endsWith('%')) {
                    suffix = '%';
                    target = parseFloat(text);
                    decimals = 2;
                } else {
                    const numStr = text.replace(/,/g, '');
                    target = parseFloat(numStr);
                    decimals = 0;
                }

                // Animate
                let current = 0;
                const steps = 50;
                const increment = target / steps;
                let step = 0;

                const timer = setInterval(() => {
                    step++;
                    const progress = step / steps;
                    const eased = 1 - Math.pow(1 - progress, 3);
                    current = eased * target;

                    if (step >= steps) {
                        current = target;
                        clearInterval(timer);
                    }

                    let display = '';
                    if (decimals > 0) {
                        display = prefix + current.toFixed(decimals) + suffix;
                    } else {
                        display = prefix + Math.round(current).toLocaleString() + suffix;
                    }

                    el.textContent = display;
                }, 30);

                valueObserver.unobserve(el);
            }
        });
    }, observerOptions);

    statValues.forEach(v => valueObserver.observe(v));

    // ========== TABLE ROW HOVER ANIMATION ==========
    const tableRows = document.querySelectorAll('.data-table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('click', () => {
            row.style.transition = 'background 0.15s ease';
        });
    });

});
