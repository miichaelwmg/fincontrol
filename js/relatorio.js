// ============================================================
// RELATORIO.JS - Módulo de Relatório Financeiro (mês selecionado)
// ============================================================
const RelatorioModule = (function () {

    function formatCurrency(val) {
        return parseFloat(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function refresh() {
        var month = App.getSelectedMonth();
        var year = App.getSelectedYear();

        var receitas = FinData.getTotalEntradas(month, year);
        var despesas = FinData.getTotalSaidas(month, year);
        var saldo = receitas - despesas;

        document.getElementById('reportReceitas').textContent = formatCurrency(receitas);
        document.getElementById('reportDespesas').textContent = formatCurrency(despesas);

        var saldoEl = document.getElementById('reportSaldo');
        saldoEl.textContent = formatCurrency(saldo);
        saldoEl.style.color = saldo >= 0 ? 'var(--green)' : 'var(--red)';

        // Tabela comparativa - últimos 12 meses centrado no mês selecionado
        var monthlyData = FinData.getMonthlyData(12, month, year);
        var tbody = document.getElementById('relatorioBody');
        tbody.innerHTML = '';

        monthlyData.reverse().forEach(function (d) {
            var tr = document.createElement('tr');
            var statusClass = d.saldo >= 0 ? 'badge-positive' : 'badge-negative';
            var statusIcon = d.saldo >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
            var statusText = d.saldo >= 0 ? 'Positivo' : 'Negativo';
            var isCurrentMonth = d.month === month && d.year === year;

            tr.style.background = isCurrentMonth ? 'rgba(78, 205, 196, 0.08)' : '';
            tr.innerHTML =
                '<td style="font-weight:' + (isCurrentMonth ? '700' : '500') + '; color:var(--text-primary); text-transform:capitalize">' + d.labelFull + (isCurrentMonth ? ' <i class="fas fa-circle" style="font-size:6px;color:var(--blue);vertical-align:middle"></i>' : '') + '</td>' +
                '<td class="valor-positivo">' + formatCurrency(d.entradas) + '</td>' +
                '<td class="valor-negativo">' + formatCurrency(d.saidas) + '</td>' +
                '<td style="color:' + (d.saldo >= 0 ? 'var(--green)' : 'var(--red)') + '; font-weight:600">' + formatCurrency(d.saldo) + '</td>' +
                '<td><span class="badge ' + statusClass + '"><i class="fas ' + statusIcon + '"></i> ' + statusText + '</span></td>';
            tbody.appendChild(tr);
        });
    }

    return { refresh: refresh };
})();
