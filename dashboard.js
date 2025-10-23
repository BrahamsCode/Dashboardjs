// ============================================
// DATOS SIMULADOS DEL DASHBOARD
// ============================================

const dashboardData = {
    stats: {
        visitors: { value: 23, change: -0.7 },
        repeaters: { value: 16, change: -1.0 },
        newCustomers: { value: 7, change: 0 },
        totalSales: { value: 45670, change: 0.8 },
        averageTicket: { value: 5670, change: 0.6 }
    },
    
    salesTrend: {
        labels: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        datasets: [
            {
                label: '売上A',
                data: [15000, 18000, 12000, 20000, 15000, 25000, 22000, 30000, 28000, 35000],
                color: '#ff9999'
            },
            {
                label: '売上B',
                data: [10000, 15000, 18000, 16000, 20000, 18000, 22000, 25000, 28000, 30000],
                color: '#99dd99'
            },
            {
                label: '売上C',
                data: [8000, 12000, 10000, 14000, 12000, 16000, 18000, 20000, 22000, 25000],
                color: '#9999ff'
            }
        ]
    },
    
    ageDistribution: [
        { label: '10代', count: 3, percentage: 13 },
        { label: '20代', count: 5, percentage: 22 },
        { label: '30代', count: 7, percentage: 30 },
        { label: '40代', count: 2, percentage: 9 },
        { label: '50代', count: 3, percentage: 13 },
        { label: '60代以上', count: 3, percentage: 13 }
    ],
    
    menuComposition: {
        labels: ['カット', 'カラー', 'パーマ', 'トリートメント', 'その他'],
        data: [29, 25, 20, 15, 11],
        colors: ['#2196F3', '#4CAF50', '#FF9800', '#F44336', '#9E9E9E']
    },
    
    productCategories: {
        labels: ['シャンプー', 'トリートメント', 'カラー剤', 'スタイリング剤', 'ヘアオイル', 'ヘアマスク'],
        data: [26.2, 20, 16.5, 14, 12.3, 11],
        colors: ['#2196F3', '#4CAF50', '#FF9800', '#F44336', '#9C27B0', '#00BCD4'],
        stats: {
            totalProducts: 7,
            totalSales: 226,
            averagePrice: 2270,
            growthRate: 3
        }
    },
    
    repeatNewTrend: {
        labels: ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'],
        repeaters: [6, 8, 5, 6, 7, 11],
        newCustomers: [4, 9, 10, 5, 6, 9]
    },
    
    staffRanking: [
        { rank: 1, name: '山田 花子', sales: 65100, customers: 5, average: 12100 },
        { rank: 2, name: '鈴木 太郎', sales: 25100, customers: 3, average: 5100 },
        { rank: 3, name: '田中 太郎', sales: 5100, customers: 2, average: 2550 },
        { rank: 4, name: '佐藤 健太', sales: 0, customers: 0, average: 0 },
        { rank: 5, name: '', sales: 0, customers: 0, average: 0 }
    ]
};

// ============================================
// CONFIGURACIÓN DE CHART.JS
// ============================================

Chart.defaults.font.family = "'Hiragino Kaku Gothic ProN', 'Meiryo', sans-serif";
Chart.defaults.color = '#666';

let charts = {
    salesTrend: null,
    menuPie: null,
    productPie: null,
    repeatNew: null
};

// ============================================
// INICIALIZACIÓN DE GRÁFICOS
// ============================================

function initCharts() {
    // Gráfico de tendencia de ventas
    const salesCtx = document.getElementById('salesTrendChart');
    if (salesCtx) {
        charts.salesTrend = new Chart(salesCtx, {
            type: 'line',
            data: {
                labels: dashboardData.salesTrend.labels,
                datasets: dashboardData.salesTrend.datasets.map(dataset => ({
                    label: dataset.label,
                    data: dataset.data,
                    borderColor: dataset.color,
                    backgroundColor: dataset.color + '20',
                    tension: 0.4,
                    borderWidth: 2,
                    fill: true
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ¥' + context.parsed.y.toLocaleString();
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f0f0f0'
                        },
                        ticks: {
                            callback: function(value) {
                                return '¥' + (value / 1000) + 'K';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Gráfico de composición de menú
    const menuCtx = document.getElementById('menuPieChart');
    if (menuCtx) {
        charts.menuPie = new Chart(menuCtx, {
            type: 'doughnut',
            data: {
                labels: dashboardData.menuComposition.labels,
                datasets: [{
                    data: dashboardData.menuComposition.data,
                    backgroundColor: dashboardData.menuComposition.colors,
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: { size: 12 },
                            generateLabels: function(chart) {
                                const data = chart.data;
                                return data.labels.map((label, i) => ({
                                    text: `${label} ${data.datasets[0].data[i]}%`,
                                    fillStyle: data.datasets[0].backgroundColor[i],
                                    hidden: false,
                                    index: i
                                }));
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Gráfico de categorías de productos
    const productCtx = document.getElementById('productPieChart');
    if (productCtx) {
        charts.productPie = new Chart(productCtx, {
            type: 'doughnut',
            data: {
                labels: dashboardData.productCategories.labels,
                datasets: [{
                    data: dashboardData.productCategories.data,
                    backgroundColor: dashboardData.productCategories.colors,
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            padding: 10,
                            font: { size: 11 },
                            generateLabels: function(chart) {
                                const data = chart.data;
                                return data.labels.map((label, i) => ({
                                    text: `${label} ${data.datasets[0].data[i]}%`,
                                    fillStyle: data.datasets[0].backgroundColor[i],
                                    hidden: false,
                                    index: i
                                }));
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Gráfico de nuevos/repetidores
    const repeatCtx = document.getElementById('repeatNewChart');
    if (repeatCtx) {
        charts.repeatNew = new Chart(repeatCtx, {
            type: 'bar',
            data: {
                labels: dashboardData.repeatNewTrend.labels,
                datasets: [{
                    label: 'リピーター',
                    data: dashboardData.repeatNewTrend.repeaters,
                    backgroundColor: '#64B5F6',
                    borderRadius: 4
                }, {
                    label: '新規',
                    data: dashboardData.repeatNewTrend.newCustomers,
                    backgroundColor: '#81C784',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 15
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.parsed.y + '人';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f0f0f0'
                        },
                        ticks: {
                            stepSize: 5,
                            callback: function(value) {
                                return value + '人';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

// ============================================
// ACTUALIZAR DISTRIBUCIÓN DE EDAD
// ============================================

function updateAgeDistribution() {
    dashboardData.ageDistribution.forEach((age, index) => {
        const barFill = document.querySelectorAll('.age-bar-fill')[index];
        const countElement = document.querySelectorAll('.age-count')[index];
        
        if (barFill && countElement) {
            setTimeout(() => {
                barFill.style.width = age.percentage + '%';
                countElement.textContent = age.count + '人';
            }, index * 100);
        }
    });
}

// ============================================
// ACTUALIZAR ESTADÍSTICAS DE PRODUCTOS
// ============================================

function updateProductStats() {
    const stats = dashboardData.productCategories.stats;
    const statValues = document.querySelectorAll('.product-stat-value');
    
    if (statValues.length >= 4) {
        statValues[0].textContent = stats.totalProducts;
        statValues[1].textContent = stats.totalSales;
        statValues[2].textContent = '¥' + stats.averagePrice.toLocaleString();
        statValues[3].textContent = stats.growthRate;
    }
}

// ============================================
// FUNCIONALIDAD DE FILTROS
// ============================================

function setupFilters() {
    // Botones de mes
    const monthButtons = document.querySelectorAll('.month-btn');
    monthButtons.forEach(button => {
        button.addEventListener('click', function() {
            monthButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            console.log('Mes seleccionado:', this.textContent);
            simulateDataUpdate();
        });
    });

    // Botones de día de la semana
    const weekdayButtons = document.querySelectorAll('.weekday-btn');
    weekdayButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('□')) {
                this.textContent = this.textContent.replace('□', '☑');
                this.style.backgroundColor = '#e3f2fd';
                this.style.borderColor = '#2196F3';
            } else {
                this.textContent = this.textContent.replace('☑', '□');
                this.style.backgroundColor = 'white';
                this.style.borderColor = '#ddd';
            }
            console.log('Día seleccionado:', this.textContent);
        });
    });

    // Botón de envío
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            const startDate = document.querySelector('.date-inputs input:first-of-type').value;
            const endDate = document.querySelector('.date-inputs input:last-of-type').value;
            
            const selectedMonths = Array.from(document.querySelectorAll('.month-btn.active'))
                .map(btn => btn.textContent);
            
            const selectedWeekdays = Array.from(document.querySelectorAll('.weekday-btn'))
                .filter(btn => btn.textContent.includes('☑'))
                .map(btn => btn.textContent);
            
            console.log('Filtros aplicados:', {
                startDate,
                endDate,
                months: selectedMonths,
                weekdays: selectedWeekdays
            });
            
            this.textContent = '読み込み中...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = '抽出する';
                this.disabled = false;
                simulateDataUpdate();
                showNotification('データが更新されました');
            }, 1000);
        });
    }

    // Selector de tienda
    const storeSelector = document.querySelector('.store-selector');
    if (storeSelector) {
        storeSelector.addEventListener('change', function() {
            console.log('Tienda seleccionada:', this.value);
            simulateDataUpdate();
        });
    }
}

// ============================================
// SIMULAR ACTUALIZACIÓN DE DATOS
// ============================================

function simulateDataUpdate() {
    // Actualizar gráficos con datos aleatorios
    if (charts.salesTrend) {
        charts.salesTrend.data.datasets.forEach(dataset => {
            dataset.data = dataset.data.map(() => Math.floor(Math.random() * 35000) + 5000);
        });
        charts.salesTrend.update('active');
    }

    if (charts.repeatNew) {
        charts.repeatNew.data.datasets[0].data = 
            charts.repeatNew.data.datasets[0].data.map(() => Math.floor(Math.random() * 12) + 3);
        charts.repeatNew.data.datasets[1].data = 
            charts.repeatNew.data.datasets[1].data.map(() => Math.floor(Math.random() * 10) + 2);
        charts.repeatNew.update('active');
    }

    // Actualizar estadísticas
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        const currentValue = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
        const newValue = currentValue + Math.floor(Math.random() * 10) - 5;
        animateValue(stat, currentValue, newValue, 500);
    });
}

// ============================================
// ANIMACIONES
// ============================================

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    const isYen = element.textContent.includes('¥');
    const isPerson = element.textContent.includes('人');
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        
        let displayValue = Math.floor(Math.abs(current)).toLocaleString();
        if (isYen) displayValue = '¥' + displayValue;
        if (isPerson) displayValue = displayValue + '人';
        
        element.textContent = displayValue;
    }, 16);
}

function setupCardAnimations() {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Hover effects
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
}

// ============================================
// UTILIDADES
// ============================================

function updateCurrentDate() {
    const dateElement = document.querySelector('.header-date');
    if (dateElement) {
        const now = new Date();
        const days = ['日', '月', '火', '水', '木', '金', '土'];
        const dayOfWeek = days[now.getDay()];
        const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日（${dayOfWeek}）`;
        dateElement.textContent = dateStr;
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard inicializando...');
    
    // Inicializar todos los componentes
    initCharts();
    updateAgeDistribution();
    updateProductStats();
    setupFilters();
    setupCardAnimations();
    updateCurrentDate();
    
    console.log('Dashboard cargado completamente');
});

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);