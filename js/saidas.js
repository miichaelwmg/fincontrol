// ============================================================
// SAIDAS.JS - Módulo de Despesas (adaptado da planilha)
// ============================================================
const SaidasModule = (function () {
    let editingId = null;

    function formatCurrency(val) {
        return parseFloat(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function formatDate(dateStr) {
        if (!dateStr) return '-';
        var d = new Date(dateStr + 'T00:00:00');
        if (isNaN(d.getTime())) return dateStr;
        return d.toLocaleDateString('pt-BR');
    }

    function getStatusBadge(status) {
        var map = {
            'Concluído': 'badge-positive',
            'Atrasado': 'badge-negative',
            'Previsto': 'badge-neutral'
        };
        var cls = map[status] || 'badge-neutral';
        return '<span class="badge ' + cls + '">' + (status || 'Previsto') + '</span>';
    }

    function refresh() {
        var m = App.getSelectedMonth();
        var y = App.getSelectedYear();
        var items = FinData.getSaidasByMonth(m, y);

        var tbody = document.getElementById('saidasBody');
        var empty = document.getElementById('saidasEmpty');
        var table = document.getElementById('saidasTable');

        var total = items.reduce(function (s, e) { return s + parseFloat(e.valor || 0); }, 0);
        document.getElementById('totalSaidasMes').textContent = formatCurrency(total);
        document.getElementById('qtdSaidasMes').textContent = items.length;

        // Status breakdown
        var statusData = { 'Concluído': 0, 'Previsto': 0 };
        items.forEach(function (e) {
            var st = e.status || 'Previsto';
            if (st === 'Concluído') statusData['Concluído'] += parseFloat(e.valor || 0);
            else statusData['Previsto'] += parseFloat(e.valor || 0);
        });
        var conclEl = document.getElementById('saidasConcluido');
        var prevEl = document.getElementById('saidasPrevisto');
        if (conclEl) conclEl.textContent = formatCurrency(statusData['Concluído']);
        if (prevEl) prevEl.textContent = formatCurrency(statusData['Previsto']);

        if (items.length === 0) {
            table.style.display = 'none';
            empty.style.display = 'block';
            return;
        }

        table.style.display = 'table';
        empty.style.display = 'none';
        tbody.innerHTML = '';

        var sorted = items.slice().sort(function (a, b) {
            return new Date(b.dataVencimento || b.data || 0) - new Date(a.dataVencimento || a.data || 0);
        });

        sorted.forEach(function (e) {
            var tr = document.createElement('tr');
            tr.innerHTML =
                '<td>' + formatDate(e.dataVencimento || e.data) + '</td>' +
                '<td><span class="badge badge-negative">' + (e.categoria || '-') + '</span></td>' +
                '<td style="font-weight:500; color:var(--text-primary)">' + (e.descricao || '-') + (e.parcela ? ' <small style="color:var(--text-muted)">(' + e.parcela + ')</small>' : '') + '</td>' +
                '<td class="valor-negativo">' + formatCurrency(e.valor) + '</td>' +
                '<td>' + (e.formaPagamento || '-') + '</td>' +
                '<td>' + (e.cartao || '-') + '</td>' +
                '<td>' + getStatusBadge(e.status) + '</td>' +
                '<td>' +
                    '<div class="actions-cell">' +
                        '<button class="btn-icon edit" data-id="' + e.id + '" title="Editar"><i class="fas fa-pen"></i></button>' +
                        '<button class="btn-icon delete" data-id="' + e.id + '" title="Excluir"><i class="fas fa-trash"></i></button>' +
                    '</div>' +
                '</td>';
            tr.querySelector('.edit').addEventListener('click', function () { edit(this.getAttribute('data-id')); });
            tr.querySelector('.delete').addEventListener('click', function () { remove(this.getAttribute('data-id')); });
            tbody.appendChild(tr);
        });
    }

    function getFormHTML(item) {
        var e = item || {
            descricao: '', valor: '', categoria: 'Ifood/Alimentação',
            formaPagamento: 'PIX', cartao: '', parcela: '',
            dataVencimento: new Date().toISOString().split('T')[0],
            dataPagamento: '', status: 'Concluído'
        };
        var catOptions = FinData.getCategoriasSaida().map(function (c) {
            return '<option value="' + c + '"' + (c === e.categoria ? ' selected' : '') + '>' + c + '</option>';
        }).join('');
        var formaOptions = FinData.getFormasPagamento().map(function (f) {
            return '<option value="' + f + '"' + (f === e.formaPagamento ? ' selected' : '') + '>' + f + '</option>';
        }).join('');
        var cartaoOptions = '<option value="">Nenhum</option>' + FinData.getCartoes().map(function (c) {
            return '<option value="' + c + '"' + (c === e.cartao ? ' selected' : '') + '>' + c + '</option>';
        }).join('');
        var statusOptions = FinData.STATUS_LIST.map(function (s) {
            return '<option value="' + s + '"' + (s === e.status ? ' selected' : '') + '>' + s + '</option>';
        }).join('');

        return '<form id="saidaForm" onsubmit="SaidasModule.save(event)">' +
            '<div class="form-group"><label>Categoria</label><select class="form-control" id="saidaCategoria">' + catOptions + '</select></div>' +
            '<div class="form-group"><label>Descrição / Observação</label><input class="form-control" id="saidaDescricao" value="' + (e.descricao || '') + '" placeholder="Ex: Conta de luz" required></div>' +
            '<div class="form-row">' +
                '<div class="form-group"><label>Valor (R$)</label><input class="form-control" type="number" step="0.01" min="0.01" id="saidaValor" value="' + (e.valor || '') + '" placeholder="0,00" required></div>' +
                '<div class="form-group"><label>Forma de Pagamento</label><select class="form-control" id="saidaForma">' + formaOptions + '</select></div>' +
            '</div>' +
            '<div class="form-row">' +
                '<div class="form-group"><label>Cartão</label><select class="form-control" id="saidaCartao">' + cartaoOptions + '</select></div>' +
                '<div class="form-group"><label>Parcela</label><input class="form-control" id="saidaParcela" value="' + (e.parcela || '') + '" placeholder="Ex: 1 de 3"></div>' +
            '</div>' +
            '<div class="form-row">' +
                '<div class="form-group"><label>Data Vencimento</label><input class="form-control" type="date" id="saidaDataVenc" value="' + (e.dataVencimento || '') + '" required></div>' +
                '<div class="form-group"><label>Data Pagamento</label><input class="form-control" type="date" id="saidaDataPag" value="' + (e.dataPagamento || '') + '"></div>' +
            '</div>' +
            '<div class="form-group"><label>Status</label><select class="form-control" id="saidaStatus">' + statusOptions + '</select></div>' +
            '<div class="form-actions">' +
                '<button type="button" class="btn btn-primary" onclick="App.closeModal()">Cancelar</button>' +
                '<button type="submit" class="btn btn-danger">' + (item ? 'Salvar' : 'Adicionar') + '</button>' +
            '</div></form>';
    }

    function openModal(item) {
        editingId = item ? item.id : null;
        App.openModal(item ? 'Editar Saída' : 'Nova Saída', getFormHTML(item));
    }

    function edit(id) {
        var items = FinData.getSaidas();
        var item = items.find(function (e) { return e.id === id; });
        if (item) openModal(item);
    }

    function save(e) {
        e.preventDefault();
        var m = App.getSelectedMonth();
        var y = App.getSelectedYear();
        var obj = {
            categoria: document.getElementById('saidaCategoria').value,
            descricao: document.getElementById('saidaDescricao').value.trim(),
            valor: parseFloat(document.getElementById('saidaValor').value) || 0,
            formaPagamento: document.getElementById('saidaForma').value,
            cartao: document.getElementById('saidaCartao').value,
            parcela: document.getElementById('saidaParcela').value.trim(),
            dataVencimento: document.getElementById('saidaDataVenc').value,
            dataPagamento: document.getElementById('saidaDataPag').value,
            status: document.getElementById('saidaStatus').value,
            mes: FinData.MESES[m],
            ano: y
        };

        if (editingId) {
            FinData.updateSaida(editingId, obj);
        } else {
            FinData.addSaida(obj);
        }

        App.closeModal();
        refresh();
        if (typeof DashboardModule !== 'undefined') DashboardModule.refresh();
        if (typeof RelatorioModule !== 'undefined') RelatorioModule.refresh();
        App.updateQuickBalance();
    }

    function remove(id) {
        if (confirm('Tem certeza que deseja excluir esta saída?')) {
            FinData.deleteSaida(id);
            refresh();
            if (typeof DashboardModule !== 'undefined') DashboardModule.refresh();
            if (typeof RelatorioModule !== 'undefined') RelatorioModule.refresh();
            App.updateQuickBalance();
        }
    }

    return { refresh: refresh, openModal: openModal, edit: edit, save: save, remove: remove };
})();
