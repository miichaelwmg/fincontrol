// ============================================================
// DASHBOARD.JS - Módulo do Dashboard com Gráficos (mês selecionado)
// ============================================================
const DashboardModule = (function () {
    var charts = {};

    function formatCurrency(val) {
        return parseFloat(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function destroyChart(key) {
        if (charts[key]) { charts[key].destroy(); charts[key] = null; }
    }

    function refresh() {
        var month = App.getSelectedMonth();
        var year = App.getSelectedYear();

        var receitas = FinData.getTotalEntradas(month, year);
        var despesas = FinData.getTotalSaidas(month, year);
        var saldo = receitas - despesas;
        var economia = receitas > 0 ? ((receitas - despesas) / receitas * 100) : 0;

        document.getElementById('kpiSaldo').textContent = formatCurrency(saldo);
        document.getElementById('kpiReceitas').textContent = formatCurrency(receitas);
        document.getElementById('kpiDespesas').textContent = formatCurrency(despesas);
        document.getElementById('kpiEconomia').textContent = economia.toFixed(1) + '%';

        var saldoEl = document.getElementById('kpiSaldo');
        saldoEl.style.color = saldo >= 0 ? 'var(--green)' : 'var(--red)';

        // Transaction count
        var entradasList = FinData.getEntradasByMonth(month, year);
        var saidasList = FinData.getSaidasByMonth(month, year);
        var kpiTransEl = document.getElementById('kpiTransacoes');
        if (kpiTransEl) kpiTransEl.textContent = entradasList.length + saidasList.length;

        // Pending amount
        var pendingEnt = entradasList.filter(function (e) { return e.status === 'Previsto'; }).reduce(function (s, e) { return s + parseFloat(e.valor || 0); }, 0);
        var pendingSai = saidasList.filter(function (e) { return e.status === 'Previsto'; }).reduce(function (s, e) { return s + parseFloat(e.valor || 0); }, 0);
        var kpiPrevEl = document.getElementById('kpiPrevisto');
        if (kpiPrevEl) kpiPrevEl.textContent = formatCurrency(pendingEnt + pendingSai);

        renderHealthHUD(month, year);
        renderDoutrinaAccordion(month, year);
        renderBarChart(month, year);
        renderDoughnutChart(month, year);
        renderLineChart(month, year);
        renderMetasProgress();
    }

    function renderBarChart(refMonth, refYear) {
        var data = FinData.getMonthlyData(6, refMonth, refYear);
        destroyChart('bar');

        var ctx = document.getElementById('chartBarRecDesp');
        if (!ctx) return;

        charts.bar = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.map(function (d) { return d.label; }),
                datasets: [
                    {
                        label: 'Receitas',
                        data: data.map(function (d) { return d.entradas; }),
                        backgroundColor: 'rgba(0, 212, 170, 0.7)',
                        borderColor: '#00d4aa',
                        borderWidth: 1, borderRadius: 6, borderSkipped: false
                    },
                    {
                        label: 'Despesas',
                        data: data.map(function (d) { return d.saidas; }),
                        backgroundColor: 'rgba(255, 107, 107, 0.7)',
                        borderColor: '#ff6b6b',
                        borderWidth: 1, borderRadius: 6, borderSkipped: false
                    }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#a0a0b8', font: { family: 'Inter', size: 12 }, usePointStyle: true, pointStyle: 'circle' } },
                    tooltip: {
                        backgroundColor: 'rgba(10,10,30,0.95)', titleColor: '#e8e8f0', bodyColor: '#a0a0b8',
                        borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, cornerRadius: 8, padding: 12,
                        callbacks: { label: function (ctx) { return ctx.dataset.label + ': ' + formatCurrency(ctx.raw); } }
                    }
                },
                scales: {
                    x: { ticks: { color: '#a0a0b8', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.06)' } },
                    y: { ticks: { color: '#a0a0b8', font: { size: 11 }, callback: function (v) { return 'R$ ' + v.toLocaleString('pt-BR'); } }, grid: { color: 'rgba(255,255,255,0.06)' } }
                }
            }
        });
    }

    function renderDoughnutChart(month, year) {
        var catData = FinData.getSaidasByCategoria(month, year);
        var labels = Object.keys(catData);
        var values = Object.values(catData);
        destroyChart('doughnut');

        var ctx = document.getElementById('chartDoughnutCat');
        if (!ctx) return;

        var colors = ['#ff6b6b','#ffd93d','#4ecdc4','#a29bfe','#fd79a8','#00d4aa','#ff9ff3','#54a0ff','#5f27cd','#f368e0','#48dbfb','#ff9f43','#10ac84','#ee5a24','#6c5ce7','#01a3a4','#c44569'];

        if (labels.length === 0) {
            charts.doughnut = new Chart(ctx, {
                type: 'doughnut',
                data: { labels: ['Sem dados'], datasets: [{ data: [1], backgroundColor: ['rgba(255,255,255,0.05)'], borderWidth: 0 }] },
                options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false }, tooltip: { enabled: false } } }
            });
            return;
        }

        charts.doughnut = new Chart(ctx, {
            type: 'doughnut',
            data: { labels: labels, datasets: [{ data: values, backgroundColor: colors.slice(0, labels.length), borderWidth: 2, borderColor: 'rgba(10,10,30,0.8)', hoverOffset: 8 }] },
            options: {
                responsive: true, maintainAspectRatio: false, cutout: '65%',
                plugins: {
                    legend: { position: 'bottom', labels: { color: '#a0a0b8', font: { family: 'Inter', size: 11 }, usePointStyle: true, pointStyle: 'circle', padding: 12 } },
                    tooltip: {
                        backgroundColor: 'rgba(10,10,30,0.95)', titleColor: '#e8e8f0', bodyColor: '#a0a0b8',
                        borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, cornerRadius: 8, padding: 12,
                        callbacks: { label: function (ctx) { var t = ctx.dataset.data.reduce(function (a, b) { return a + b; }, 0); var p = ((ctx.raw / t) * 100).toFixed(1); return ctx.label + ': ' + formatCurrency(ctx.raw) + ' (' + p + '%)'; } }
                    }
                }
            }
        });
    }

    function renderLineChart(refMonth, refYear) {
        var data = FinData.getMonthlyData(6, refMonth, refYear);
        destroyChart('line');

        var ctx = document.getElementById('chartLineSaldo');
        if (!ctx) return;

        var acumulado = 0;
        var saldos = data.map(function (d) { acumulado += d.saldo; return acumulado; });

        charts.line = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.map(function (d) { return d.label; }),
                datasets: [{
                    label: 'Saldo Acumulado', data: saldos,
                    borderColor: '#4ecdc4', backgroundColor: 'rgba(78, 205, 196, 0.1)',
                    borderWidth: 3, fill: true, tension: 0.4,
                    pointBackgroundColor: '#4ecdc4', pointBorderColor: '#1a1a2e', pointBorderWidth: 3, pointRadius: 5, pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#a0a0b8', font: { family: 'Inter', size: 12 }, usePointStyle: true } },
                    tooltip: {
                        backgroundColor: 'rgba(10,10,30,0.95)', titleColor: '#e8e8f0', bodyColor: '#a0a0b8',
                        borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, cornerRadius: 8, padding: 12,
                        callbacks: { label: function (ctx) { return 'Saldo: ' + formatCurrency(ctx.raw); } }
                    }
                },
                scales: {
                    x: { ticks: { color: '#a0a0b8', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.06)' } },
                    y: { ticks: { color: '#a0a0b8', font: { size: 11 }, callback: function (v) { return 'R$ ' + v.toLocaleString('pt-BR'); } }, grid: { color: 'rgba(255,255,255,0.06)' } }
                }
            }
        });
    }

    function renderMetasProgress() {
        var metas = FinData.getMetas();
        var container = document.getElementById('dashboardMetas');
        if (!container) return;

        if (metas.length === 0) {
            container.innerHTML = '<p class="empty-state"><i class="fas fa-flag-checkered"></i><br>Nenhuma meta cadastrada</p>';
            return;
        }

        container.innerHTML = '';
        metas.forEach(function (m) {
            var percent = m.valorAlvo > 0 ? Math.min(100, (m.valorAtual / m.valorAlvo) * 100) : 0;
            var card = document.createElement('div');
            card.className = 'meta-progress-card';
            card.innerHTML =
                '<div class="meta-progress-header">' +
                    '<span class="meta-progress-name">' + m.nome + '</span>' +
                    '<span class="meta-progress-values">' + formatCurrency(m.valorAtual) + ' / ' + formatCurrency(m.valorAlvo) + '</span>' +
                '</div>' +
                '<div class="progress-bar-wrapper" style="max-width:100%">' +
                    '<div class="progress-bar-fill" style="width:' + percent + '%"></div>' +
                '</div>' +
                '<span class="progress-text">' + percent.toFixed(1) + '% concluído</span>';
            container.appendChild(card);
        });
    }

    function renderHealthHUD(month, year) {
        var hud = document.getElementById('healthHUD');
        if (!hud) return;

        var receita = FinData.getTotalEntradas(month, year);
        var despesas = FinData.getTotalSaidas(month, year);
        var saldo = receita - despesas;
        var gastosByGrupo = FinData.getSaidasByGrupo(month, year);
        var doutrina = FinData.DOUTRINA;
        var grupos = FinData.GRUPOS_ALOCACAO;

        // Count breaches
        var breaches = [];
        grupos.forEach(function (g) {
            var teto = receita * doutrina[g];
            var gasto = gastosByGrupo[g] || 0;
            if (gasto > teto && teto > 0) breaches.push(g);
        });

        // Check consecutive month breach
        var monthKey = year + '-' + String(month).padStart(2, '0');
        var prevDate = new Date(year, month - 1, 1);
        var prevKey = prevDate.getFullYear() + '-' + String(prevDate.getMonth()).padStart(2, '0');
        var history = FinData.getComplianceHistory();
        var prevStatus = history[prevKey];

        var isConsecutive = false;
        if (prevStatus && breaches.length > 0) {
            breaches.forEach(function (g) {
                var key = g.toLowerCase().replace(/\s+/g, '_').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                if (prevStatus[key] === false) isConsecutive = true;
            });
        }

        // Save current compliance
        var compStatus = {};
        grupos.forEach(function (g) {
            var key = g.toLowerCase().replace(/\s+/g, '_').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            var teto = receita * doutrina[g];
            var gasto = gastosByGrupo[g] || 0;
            compStatus[key] = gasto <= teto;
        });
        FinData.saveComplianceStatus(monthKey, compStatus);

        // Determine state
        var state, icon, label, detail;
        if (saldo < 0 || isConsecutive) {
            state = 'critical';
            icon = 'fa-skull-crossbones';
            label = 'RISCO DE RUINA';
            detail = saldo < 0
                ? 'Saldo negativo de ' + formatCurrency(Math.abs(saldo)) + '!'
                : 'Estouro por 2 meses consecutivos: ' + breaches.join(', ');
        } else if (breaches.length > 0) {
            state = 'warning';
            icon = 'fa-exclamation-triangle';
            label = 'Desvio Detectado';
            detail = 'Grupos acima do teto: ' + breaches.join(', ');
        } else {
            state = 'stable';
            icon = 'fa-check-circle';
            label = 'Doutrina em dia';
            detail = receita > 0 ? 'Todos os grupos dentro do teto' : 'Adicione receitas para ativar o monitoramento';
        }

        hud.className = 'health-hud health-hud--' + state;
        hud.innerHTML =
            '<div class="health-hud__icon"><i class="fas ' + icon + '"></i></div>' +
            '<div class="health-hud__info">' +
                '<span class="health-hud__label">' + label + '</span>' +
                '<span class="health-hud__detail">' + detail + '</span>' +
            '</div>';
    }

    function renderDoutrinaAccordion(month, year) {
        var container = document.getElementById('doutrinaWidget');
        var overflowContainer = document.getElementById('doutrinaOverflow');
        if (!container) return;

        var receita = FinData.getTotalEntradas(month, year);
        var gastosByGrupo = FinData.getSaidasByGrupo(month, year);
        var grupos = FinData.GRUPOS_ALOCACAO;
        var doutrina = FinData.DOUTRINA;
        var grupoMap = FinData.getGrupoAlocacao();
        var catData = FinData.getSaidasByCategoria(month, year);

        var grupoIcons = {
            'Moradia': 'fa-home',
            'Custos Fixos': 'fa-file-invoice',
            'Investimentos': 'fa-chart-line',
            'Variáveis': 'fa-shopping-bag'
        };

        var grupoColors = {
            'Moradia': '#ff6b6b',
            'Custos Fixos': '#ffd93d',
            'Investimentos': '#00d4aa',
            'Variáveis': '#a29bfe'
        };

        var catIcons = {
            'Fixo': 'fa-home', 'Ifood/Alimentação': 'fa-utensils', 'Diversão': 'fa-gamepad',
            'Assinaturas (fixo)': 'fa-tv', 'Contas casa': 'fa-bolt', 'Unha (fixo)': 'fa-hand-sparkles',
            'Cabelo (fixo)': 'fa-scissors', 'Roupas/sapatos': 'fa-shirt', 'Cosméticos': 'fa-spray-can-sparkles',
            'Farmácia': 'fa-pills', 'Transporte': 'fa-car', 'Pessoal/Imprevistos': 'fa-user',
            'Investimentos': 'fa-chart-line', 'Pag. Cartão de crédito': 'fa-credit-card',
            'Iphone': 'fa-mobile-screen', 'Pet': 'fa-paw', 'Outros': 'fa-ellipsis'
        };

        // Build category-to-group reverse map
        var grupoCats = {};
        grupos.forEach(function (g) { grupoCats[g] = []; });
        Object.keys(grupoMap).forEach(function (cat) {
            var g = grupoMap[cat];
            if (grupoCats[g]) grupoCats[g].push(cat);
        });
        // Also add any category from catData that isn't in grupoMap
        Object.keys(catData).forEach(function (cat) {
            var g = grupoMap[cat] || 'Variáveis';
            if (!grupoCats[g]) grupoCats[g] = [];
            if (grupoCats[g].indexOf(cat) === -1) grupoCats[g].push(cat);
        });

        container.innerHTML = '';

        grupos.forEach(function (grupo) {
            var pct = doutrina[grupo];
            var teto = receita * pct;
            var gasto = gastosByGrupo[grupo] || 0;
            var fillPct = teto > 0 ? Math.min((gasto / teto) * 100, 100) : (gasto > 0 ? 100 : 0);
            var displayPct = teto > 0 ? (gasto / teto) * 100 : (gasto > 0 ? 999 : 0);
            var color = grupoColors[grupo];
            var icon = grupoIcons[grupo];

            var statusClass = 'ok';
            if (displayPct > 100) statusClass = 'danger';
            else if (displayPct >= 80) statusClass = 'warning';

            var amountColor = statusClass === 'danger' ? 'var(--red)' : statusClass === 'warning' ? 'var(--gold)' : 'var(--green)';

            // Build children HTML
            var childrenHtml = '';
            var cats = grupoCats[grupo] || [];
            // Filter to cats that have actual spending, then sort by value desc
            var activeCats = cats.filter(function (c) { return catData[c] && catData[c] > 0; });
            activeCats.sort(function (a, b) { return (catData[b] || 0) - (catData[a] || 0); });

            if (activeCats.length > 0) {
                activeCats.forEach(function (cat) {
                    var val = catData[cat] || 0;
                    var childPct = gasto > 0 ? (val / gasto) * 100 : 0;
                    var cIcon = catIcons[cat] || 'fa-tag';
                    childrenHtml +=
                        '<div class="doutrina-child">' +
                            '<div class="doutrina-child-icon" style="background:' + color + '15;color:' + color + '"><i class="fas ' + cIcon + '"></i></div>' +
                            '<div class="doutrina-child-info">' +
                                '<div class="doutrina-child-top">' +
                                    '<span class="doutrina-child-name">' + cat + '</span>' +
                                    '<span class="doutrina-child-amount" style="color:' + color + '">' + formatCurrency(val) + '</span>' +
                                '</div>' +
                                '<div class="doutrina-child-bar">' +
                                    '<div class="doutrina-child-fill" style="width:' + childPct + '%;background:' + color + '"></div>' +
                                '</div>' +
                            '</div>' +
                        '</div>';
                });
            } else {
                childrenHtml = '<div class="doutrina-children-empty">Nenhum gasto neste grupo</div>';
            }

            var groupEl = document.createElement('div');
            groupEl.className = 'doutrina-group';
            groupEl.style.borderLeft = '3px solid ' + color;

            groupEl.innerHTML =
                '<button class="doutrina-group-trigger" type="button">' +
                    '<div class="doutrina-group-icon" style="background:' + color + '20;color:' + color + '"><i class="fas ' + icon + '"></i></div>' +
                    '<div class="doutrina-group-main">' +
                        '<div class="doutrina-group-top">' +
                            '<span class="doutrina-group-name">' + grupo + '</span>' +
                            '<div class="doutrina-group-values">' +
                                '<span class="doutrina-group-amount" style="color:' + amountColor + '">' + formatCurrency(gasto) + '</span>' +
                                '<span class="doutrina-group-pct" style="color:' + color + '">' + (pct * 100) + '%</span>' +
                            '</div>' +
                        '</div>' +
                        '<div class="doutrina-bar">' +
                            '<div class="doutrina-fill ' + statusClass + '" style="width:' + fillPct + '%"></div>' +
                        '</div>' +
                        '<span class="doutrina-group-teto">Teto: ' + formatCurrency(teto) + '</span>' +
                    '</div>' +
                    '<span class="doutrina-group-chevron"><i class="fas fa-chevron-down"></i></span>' +
                '</button>' +
                '<div class="doutrina-group-panel">' +
                    '<div class="doutrina-children">' + childrenHtml + '</div>' +
                '</div>';

            // Toggle accordion
            groupEl.querySelector('.doutrina-group-trigger').addEventListener('click', function () {
                groupEl.classList.toggle('open');
            });

            container.appendChild(groupEl);
        });

        // Overflow rule
        if (overflowContainer) {
            overflowContainer.innerHTML = '';
            var tetoVariaveis = receita * doutrina['Variáveis'];
            var gastoVariaveis = gastosByGrupo['Variáveis'] || 0;
            if (receita > 0 && gastoVariaveis < tetoVariaveis) {
                var economia = tetoVariaveis - gastoVariaveis;
                overflowContainer.innerHTML =
                    '<div class="doutrina-overflow">' +
                        '<i class="fas fa-lightbulb"></i>' +
                        '<span>Economia em Variáveis: <strong>' + formatCurrency(economia) + '</strong> — Sugestão: aportar em Investimentos!</span>' +
                    '</div>';
            }
        }
    }

    return { refresh: refresh };
})();
