// ============================================================
// METAS.JS - Módulo de Metas Financeiras
// ============================================================
const MetasModule = (function () {
    let editingId = null;

    function formatCurrency(val) {
        return parseFloat(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function refresh() {
        const metas = FinData.getMetas();
        const tbody = document.getElementById('metasBody');
        const empty = document.getElementById('metasEmpty');
        const table = document.getElementById('metasTable');

        if (metas.length === 0) {
            table.style.display = 'none';
            empty.style.display = 'block';
            return;
        }

        table.style.display = 'table';
        empty.style.display = 'none';
        tbody.innerHTML = '';

        metas.forEach(m => {
            const percent = m.valorAlvo > 0 ? Math.min(100, (m.valorAtual / m.valorAlvo) * 100) : 0;
            const prazoDate = m.prazo ? new Date(m.prazo + 'T00:00:00').toLocaleDateString('pt-BR') : '-';
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight:500; color:var(--text-primary)">${m.nome}</td>
                <td>${formatCurrency(m.valorAlvo)}</td>
                <td class="valor-positivo">${formatCurrency(m.valorAtual)}</td>
                <td>${prazoDate}</td>
                <td>
                    <div class="progress-bar-wrapper">
                        <div class="progress-bar-fill" style="width:${percent}%"></div>
                    </div>
                    <span class="progress-text">${percent.toFixed(1)}%</span>
                </td>
                <td>
                    <div class="actions-cell">
                        <button class="btn-icon edit" onclick="MetasModule.edit('${m.id}')" title="Editar">
                            <i class="fas fa-pen"></i>
                        </button>
                        <button class="btn-icon delete" onclick="MetasModule.remove('${m.id}')" title="Excluir">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    function getFormHTML(meta) {
        const m = meta || { nome: '', valorAlvo: '', valorAtual: '', prazo: '' };
        return `
            <form id="metaForm" onsubmit="MetasModule.save(event)">
                <div class="form-group">
                    <label>Nome da Meta</label>
                    <input class="form-control" id="metaNome" value="${m.nome}" placeholder="Ex: Reserva de emergência" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Valor Alvo (R$)</label>
                        <input class="form-control" type="number" step="0.01" min="0" id="metaValorAlvo" value="${m.valorAlvo}" placeholder="0,00" required>
                    </div>
                    <div class="form-group">
                        <label>Valor Atual (R$)</label>
                        <input class="form-control" type="number" step="0.01" min="0" id="metaValorAtual" value="${m.valorAtual}" placeholder="0,00" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Prazo</label>
                    <input class="form-control" type="date" id="metaPrazo" value="${m.prazo}">
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-danger" onclick="App.closeModal()">Cancelar</button>
                    <button type="submit" class="btn btn-primary">${meta ? 'Salvar' : 'Adicionar'}</button>
                </div>
            </form>
        `;
    }

    function openModal(meta) {
        editingId = meta ? meta.id : null;
        App.openModal(meta ? 'Editar Meta' : 'Nova Meta', getFormHTML(meta));
    }

    function edit(id) {
        const metas = FinData.getMetas();
        const meta = metas.find(m => m.id === id);
        if (meta) openModal(meta);
    }

    function save(e) {
        e.preventDefault();
        const obj = {
            nome: document.getElementById('metaNome').value.trim(),
            valorAlvo: parseFloat(document.getElementById('metaValorAlvo').value) || 0,
            valorAtual: parseFloat(document.getElementById('metaValorAtual').value) || 0,
            prazo: document.getElementById('metaPrazo').value
        };

        if (editingId) {
            FinData.updateMeta(editingId, obj);
        } else {
            FinData.addMeta(obj);
        }

        App.closeModal();
        refresh();
        if (typeof DashboardModule !== 'undefined') DashboardModule.refresh();
        App.updateQuickBalance();
    }

    function remove(id) {
        if (confirm('Tem certeza que deseja excluir esta meta?')) {
            FinData.deleteMeta(id);
            refresh();
            if (typeof DashboardModule !== 'undefined') DashboardModule.refresh();
        }
    }

    return { refresh, openModal, edit, save, remove };
})();
