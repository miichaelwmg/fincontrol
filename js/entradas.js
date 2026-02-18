// ============================================================
// ENTRADAS.JS - Módulo de Receitas (adaptado da planilha)
// ============================================================
const EntradasModule = (function () {
    let editingId = null;

    function formatCurrency(val) {
        return parseFloat(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function formatDate(dateStr) {
        if (!dateStr) return '-';
        const d = new Date(dateStr + 'T00:00:00');
        if (isNaN(d.getTime())) return dateStr;
        return d.toLocaleDateString('pt-BR');
    }

    function getStatusBadge(status) {
        const map = {
            'Concluído': 'badge-positive',
            'Atrasado': 'badge-negative',
            'Previsto': 'badge-neutral'
        };
        const cls = map[status] || 'badge-neutral';
        return '<span class="badge ' + cls + '">' + (status || 'Previsto') + '</span>';
    }

    function refresh() {
        const m = App.getSelectedMonth();
        const y = App.getSelectedYear();
        const items = FinData.getEntradasByMonth(m, y);

        const tbody = document.getElementById('entradasBody');
        const empty = document.getElementById('entradasEmpty');
        const table = document.getElementById('entradasTable');

        const total = items.reduce((s, e) => s + parseFloat(e.valor || 0), 0);
        document.getElementById('totalEntradasMes').textContent = formatCurrency(total);
        document.getElementById('qtdEntradasMes').textContent = items.length;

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
                '<td><span class="badge badge-positive">' + (e.categoria || '-') + '</span></td>' +
                '<td style="font-weight:500; color:var(--text-primary)">' + (e.descricao || '-') + '</td>' +
                '<td class="valor-positivo">' + formatCurrency(e.valor) + '</td>' +
                '<td>' + (e.formaPagamento || '-') + '</td>' +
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
            descricao: '', valor: '', categoria: 'Salário Luiza',
            formaPagamento: 'PIX', dataVencimento: new Date().toISOString().split('T')[0],
            dataPagamento: '', status: 'Concluído'
        };
        var catOptions = FinData.getCategoriasEntrada().map(function (c) {
            return '<option value="' + c + '"' + (c === e.categoria ? ' selected' : '') + '>' + c + '</option>';
        }).join('');
        var formaOptions = FinData.getFormasPagamento().map(function (f) {
            return '<option value="' + f + '"' + (f === e.formaPagamento ? ' selected' : '') + '>' + f + '</option>';
        }).join('');
        var statusOptions = FinData.STATUS_LIST.map(function (s) {
            return '<option value="' + s + '"' + (s === e.status ? ' selected' : '') + '>' + s + '</option>';
        }).join('');

        return '<form id="entradaForm" onsubmit="EntradasModule.save(event)">' +
            '<div class="form-group"><label>Categoria</label><select class="form-control" id="entradaCategoria">' + catOptions + '</select></div>' +
            '<div class="form-group"><label>Descrição / Observação</label><input class="form-control" id="entradaDescricao" value="' + (e.descricao || '') + '" placeholder="Ex: Salário mensal" required></div>' +
            '<div class="form-row">' +
                '<div class="form-group"><label>Valor (R$)</label><input class="form-control" type="number" step="0.01" min="0.01" id="entradaValor" value="' + (e.valor || '') + '" placeholder="0,00" required></div>' +
                '<div class="form-group"><label>Forma de Pagamento</label><select class="form-control" id="entradaForma">' + formaOptions + '</select></div>' +
            '</div>' +
            '<div class="form-row">' +
                '<div class="form-group"><label>Data Vencimento</label><input class="form-control" type="date" id="entradaDataVenc" value="' + (e.dataVencimento || '') + '" required></div>' +
                '<div class="form-group"><label>Data Pagamento</label><input class="form-control" type="date" id="entradaDataPag" value="' + (e.dataPagamento || '') + '"></div>' +
            '</div>' +
            '<div class="form-group"><label>Status</label><select class="form-control" id="entradaStatus">' + statusOptions + '</select></div>' +
            '<div class="form-actions">' +
                '<button type="button" class="btn btn-danger" onclick="App.closeModal()">Cancelar</button>' +
                '<button type="submit" class="btn btn-success">' + (item ? 'Salvar' : 'Adicionar') + '</button>' +
            '</div></form>';
    }

    function openModal(item) {
        editingId = item ? item.id : null;
        App.openModal(item ? 'Editar Entrada' : 'Nova Entrada', getFormHTML(item));
    }

    function edit(id) {
        var items = FinData.getEntradas();
        var item = items.find(function (e) { return e.id === id; });
        if (item) openModal(item);
    }

    function save(e) {
        e.preventDefault();
        var m = App.getSelectedMonth();
        var y = App.getSelectedYear();
        var obj = {
            categoria: document.getElementById('entradaCategoria').value,
            descricao: document.getElementById('entradaDescricao').value.trim(),
            valor: parseFloat(document.getElementById('entradaValor').value) || 0,
            formaPagamento: document.getElementById('entradaForma').value,
            dataVencimento: document.getElementById('entradaDataVenc').value,
            dataPagamento: document.getElementById('entradaDataPag').value,
            status: document.getElementById('entradaStatus').value,
            mes: FinData.MESES[m],
            ano: y
        };

        if (editingId) {
            FinData.updateEntrada(editingId, obj);
        } else {
            FinData.addEntrada(obj);
        }

        App.closeModal();
        refresh();
        if (typeof DashboardModule !== 'undefined') DashboardModule.refresh();
        if (typeof RelatorioModule !== 'undefined') RelatorioModule.refresh();
        App.updateQuickBalance();
    }

    function remove(id) {
        if (confirm('Tem certeza que deseja excluir esta entrada?')) {
            FinData.deleteEntrada(id);
            refresh();
            if (typeof DashboardModule !== 'undefined') DashboardModule.refresh();
            if (typeof RelatorioModule !== 'undefined') RelatorioModule.refresh();
            App.updateQuickBalance();
        }
    }

    return { refresh: refresh, openModal: openModal, edit: edit, save: save, remove: remove };
})();
