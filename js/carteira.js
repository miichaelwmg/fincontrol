// ============================================================
// CARTEIRA.JS - Carteira Unificada (Timeline de Entradas e Saídas)
// ============================================================
const CarteiraModule = (function () {
    var currentFilter = 'all';

    function formatCurrency(val) {
        return parseFloat(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function formatDateLabel(dateStr) {
        if (!dateStr) return 'Sem data';
        var d = new Date(dateStr + 'T00:00:00');
        if (isNaN(d.getTime())) return dateStr;
        var day = d.getDate();
        var monthNames = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
        return day + ' de ' + monthNames[d.getMonth()];
    }

    function getDateKey(dateStr) {
        if (!dateStr) return '0000-00-00';
        return dateStr;
    }

    function getStatusBadgeClass(status) {
        var map = { 'Concluído': 'badge-positive', 'Atrasado': 'badge-negative', 'Previsto': 'badge-neutral' };
        return map[status] || 'badge-neutral';
    }

    function getCategoryIcon(categoria, tipo) {
        if (tipo === 'entrada') {
            var entradaIcons = {
                'Salário Luiza': 'fa-briefcase',
                'Freelancer Mixme': 'fa-laptop-code',
                'Freelancer Cerimonial': 'fa-champagne-glasses',
                'Comissão GTZ': 'fa-percent',
                'Diversos': 'fa-coins',
                'Ajuste de saldo': 'fa-sliders',
                'Saldo - Mês anterior': 'fa-rotate-left',
                'Outros': 'fa-ellipsis'
            };
            return entradaIcons[categoria] || 'fa-arrow-up';
        }
        var saidaIcons = {
            'Fixo': 'fa-home',
            'Ifood/Alimentação': 'fa-utensils',
            'Diversão': 'fa-gamepad',
            'Assinaturas (fixo)': 'fa-tv',
            'Contas casa': 'fa-bolt',
            'Unha (fixo)': 'fa-hand-sparkles',
            'Cabelo (fixo)': 'fa-scissors',
            'Roupas/sapatos': 'fa-shirt',
            'Cosméticos': 'fa-spray-can-sparkles',
            'Farmácia': 'fa-pills',
            'Transporte': 'fa-car',
            'Pessoal/Imprevistos': 'fa-user',
            'Investimentos': 'fa-chart-line',
            'Pag. Cartão de crédito': 'fa-credit-card',
            'Iphone': 'fa-mobile-screen',
            'Pet': 'fa-paw',
            'Outros': 'fa-ellipsis'
        };
        return saidaIcons[categoria] || 'fa-arrow-down';
    }

    function refresh() {
        var m = App.getSelectedMonth();
        var y = App.getSelectedYear();

        var entradas = FinData.getEntradasByMonth(m, y);
        var saidas = FinData.getSaidasByMonth(m, y);

        var totalEnt = entradas.reduce(function (s, e) { return s + parseFloat(e.valor || 0); }, 0);
        var totalSai = saidas.reduce(function (s, e) { return s + parseFloat(e.valor || 0); }, 0);
        var saldo = totalEnt - totalSai;

        var elEnt = document.getElementById('carteiraTotalEntradas');
        var elSai = document.getElementById('carteiraTotalSaidas');
        var elSaldo = document.getElementById('carteiraSaldo');

        if (elEnt) elEnt.textContent = formatCurrency(totalEnt);
        if (elSai) elSai.textContent = formatCurrency(totalSai);
        if (elSaldo) {
            elSaldo.textContent = formatCurrency(saldo);
            elSaldo.style.color = saldo >= 0 ? 'var(--green)' : 'var(--red)';
        }

        // Merge into unified list
        var unified = [];
        entradas.forEach(function (e) {
            unified.push({
                id: e.id,
                tipo: 'entrada',
                descricao: e.descricao || e.categoria,
                categoria: e.categoria,
                valor: parseFloat(e.valor || 0),
                data: e.dataVencimento || e.data || '',
                formaPagamento: e.formaPagamento || '',
                status: e.status || 'Previsto',
                cartao: '',
                parcela: ''
            });
        });
        saidas.forEach(function (e) {
            unified.push({
                id: e.id,
                tipo: 'saida',
                descricao: e.descricao || e.categoria,
                categoria: e.categoria,
                valor: parseFloat(e.valor || 0),
                data: e.dataVencimento || e.data || '',
                formaPagamento: e.formaPagamento || '',
                status: e.status || 'Previsto',
                cartao: e.cartao || '',
                parcela: e.parcela || ''
            });
        });

        // Apply filter
        if (currentFilter !== 'all') {
            unified = unified.filter(function (item) { return item.tipo === currentFilter; });
        }

        // Sort by date descending
        unified.sort(function (a, b) {
            return new Date(b.data || '1900-01-01') - new Date(a.data || '1900-01-01');
        });

        // Group by date
        var groups = {};
        var groupOrder = [];
        unified.forEach(function (item) {
            var key = getDateKey(item.data);
            if (!groups[key]) {
                groups[key] = [];
                groupOrder.push(key);
            }
            groups[key].push(item);
        });

        // Render
        var timeline = document.getElementById('carteiraTimeline');
        var empty = document.getElementById('carteiraEmpty');
        if (!timeline) return;

        timeline.innerHTML = '';

        if (unified.length === 0) {
            timeline.innerHTML = '<p class="empty-state" id="carteiraEmpty"><i class="fas fa-wallet"></i><br>Nenhuma transação neste mês.<br><small>Use o botão + para adicionar!</small></p>';
            return;
        }

        groupOrder.forEach(function (dateKey) {
            var items = groups[dateKey];
            var groupDiv = document.createElement('div');
            groupDiv.className = 'timeline-date-group';

            var label = document.createElement('div');
            label.className = 'timeline-date-label';
            label.textContent = formatDateLabel(dateKey);
            groupDiv.appendChild(label);

            items.forEach(function (item) {
                var div = document.createElement('div');
                div.className = 'timeline-item ' + item.tipo;
                div.setAttribute('data-id', item.id);
                div.setAttribute('data-tipo', item.tipo);

                var icon = getCategoryIcon(item.categoria, item.tipo);
                var arrowIcon = item.tipo === 'entrada' ? 'fa-arrow-up' : 'fa-arrow-down';
                var sign = item.tipo === 'entrada' ? '+' : '-';
                var metaHtml = '';

                if (item.formaPagamento) {
                    metaHtml += '<span><i class="fas fa-credit-card"></i> ' + item.formaPagamento + '</span>';
                }
                if (item.cartao) {
                    metaHtml += '<span><i class="fas fa-credit-card"></i> ' + item.cartao + '</span>';
                }
                if (item.parcela) {
                    metaHtml += '<span><i class="fas fa-layer-group"></i> ' + item.parcela + '</span>';
                }

                div.innerHTML =
                    '<div class="timeline-item-icon">' +
                        '<i class="fas ' + icon + '"></i>' +
                    '</div>' +
                    '<div class="timeline-item-info">' +
                        '<div class="timeline-item-desc">' + item.descricao + '</div>' +
                        '<div class="timeline-item-category">' + item.categoria + '</div>' +
                        '<div class="timeline-item-meta">' +
                            metaHtml +
                            '<span class="badge ' + getStatusBadgeClass(item.status) + '">' + item.status + '</span>' +
                        '</div>' +
                    '</div>' +
                    '<div class="timeline-item-amount">' +
                        '<span class="timeline-item-amount-value">' + sign + ' ' + formatCurrency(item.valor) + '</span>' +
                    '</div>';

                div.addEventListener('click', function () {
                    var id = this.getAttribute('data-id');
                    var tipo = this.getAttribute('data-tipo');
                    if (tipo === 'entrada') {
                        EntradasModule.edit(id);
                    } else {
                        SaidasModule.edit(id);
                    }
                });

                groupDiv.appendChild(div);
            });

            timeline.appendChild(groupDiv);
        });
    }

    function setupFilters() {
        var chips = document.querySelectorAll('.filter-chip');
        chips.forEach(function (chip) {
            chip.addEventListener('click', function () {
                chips.forEach(function (c) { c.classList.remove('active'); });
                this.classList.add('active');
                currentFilter = this.getAttribute('data-filter');
                refresh();
            });
        });
    }

    // Init filters on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupFilters);
    } else {
        setupFilters();
    }

    return { refresh: refresh };
})();
