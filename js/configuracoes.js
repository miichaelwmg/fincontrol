// ============================================================
// CONFIGURACOES.JS - Módulo de Configurações Gerais
// ============================================================
const ConfigModule = (function () {

    function refresh() {
        renderTagSection('categoriasEntrada', 'configCategoriasEntrada', 'configAddCatEntrada', 'Nova categoria de entrada...');
        renderCategoriasSaidaWithGroups();
        renderTagSection('cartoes', 'configCartoes', 'configAddCartao', 'Novo cartão...');
        renderTagSection('formasPagamento', 'configFormas', 'configAddForma', 'Nova forma de pagamento...');
    }

    function renderTagSection(settingsKey, containerId, addInputId, placeholder) {
        var container = document.getElementById(containerId);
        if (!container) return;

        var items = getItemsForKey(settingsKey);

        var html = '<div class="tag-list">';
        items.forEach(function (item, idx) {
            html += '<div class="tag-item">' +
                '<span>' + escapeHtml(item) + '</span>' +
                '<button class="tag-remove" data-key="' + settingsKey + '" data-value="' + escapeHtml(item) + '" title="Remover">' +
                    '<i class="fas fa-xmark"></i>' +
                '</button>' +
            '</div>';
        });
        html += '</div>';

        html += '<div class="tag-add">' +
            '<input type="text" id="' + addInputId + '" placeholder="' + placeholder + '">' +
            '<button data-key="' + settingsKey + '" data-input="' + addInputId + '"><i class="fas fa-plus"></i> Adicionar</button>' +
        '</div>';

        container.innerHTML = html;

        // Wire remove buttons
        container.querySelectorAll('.tag-remove').forEach(function (btn) {
            btn.addEventListener('click', function () {
                removeItem(this.getAttribute('data-key'), this.getAttribute('data-value'));
            });
        });

        // Wire add button
        var addBtn = container.querySelector('.tag-add button');
        if (addBtn) {
            addBtn.addEventListener('click', function () {
                var inputId = this.getAttribute('data-input');
                var key = this.getAttribute('data-key');
                var input = document.getElementById(inputId);
                if (input && input.value.trim()) {
                    addItem(key, input.value.trim());
                    input.value = '';
                }
            });
        }

        // Wire Enter key on input
        var addInput = document.getElementById(addInputId);
        if (addInput) {
            addInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    container.querySelector('.tag-add button').click();
                }
            });
        }
    }

    function renderCategoriasSaidaWithGroups() {
        var container = document.getElementById('configCategoriasSaida');
        if (!container) return;

        var items = getItemsForKey('categoriasSaida');
        var grupoMap = FinData.getGrupoAlocacao();
        var grupos = FinData.GRUPOS_ALOCACAO;

        var html = '<div class="tag-list" style="flex-direction:column;gap:6px;">';
        items.forEach(function (item) {
            var currentGrupo = grupoMap[item] || 'Variáveis';
            html += '<div class="tag-item-with-group">' +
                '<span class="tag-cat-name">' + escapeHtml(item) + '</span>' +
                '<select class="tag-grupo-select" data-categoria="' + escapeHtml(item) + '">';
            grupos.forEach(function (g) {
                html += '<option value="' + g + '"' + (g === currentGrupo ? ' selected' : '') + '>' + g + '</option>';
            });
            html += '</select>' +
                '<button class="tag-remove" data-key="categoriasSaida" data-value="' + escapeHtml(item) + '" title="Remover">' +
                    '<i class="fas fa-xmark"></i>' +
                '</button>' +
            '</div>';
        });
        html += '</div>';

        html += '<div class="tag-add">' +
            '<input type="text" id="configAddCatSaida" placeholder="Nova categoria de saída...">' +
            '<button data-key="categoriasSaida" data-input="configAddCatSaida"><i class="fas fa-plus"></i> Adicionar</button>' +
        '</div>';

        container.innerHTML = html;

        // Wire grupo selects
        container.querySelectorAll('.tag-grupo-select').forEach(function (sel) {
            sel.addEventListener('change', function () {
                var cat = this.getAttribute('data-categoria');
                var grupo = this.value;
                var map = FinData.getGrupoAlocacao();
                map[cat] = grupo;
                FinData.updateGrupoAlocacao(map);
            });
        });

        // Wire remove buttons
        container.querySelectorAll('.tag-remove').forEach(function (btn) {
            btn.addEventListener('click', function () {
                removeItem(this.getAttribute('data-key'), this.getAttribute('data-value'));
            });
        });

        // Wire add button
        var addBtn = container.querySelector('.tag-add button');
        if (addBtn) {
            addBtn.addEventListener('click', function () {
                var inputId = this.getAttribute('data-input');
                var key = this.getAttribute('data-key');
                var input = document.getElementById(inputId);
                if (input && input.value.trim()) {
                    addItem(key, input.value.trim());
                    input.value = '';
                }
            });
        }

        // Wire Enter key
        var addInput = document.getElementById('configAddCatSaida');
        if (addInput) {
            addInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    container.querySelector('.tag-add button').click();
                }
            });
        }
    }

    function getItemsForKey(key) {
        switch (key) {
            case 'categoriasEntrada': return FinData.getCategoriasEntrada();
            case 'categoriasSaida': return FinData.getCategoriasSaida();
            case 'cartoes': return FinData.getCartoes();
            case 'formasPagamento': return FinData.getFormasPagamento();
            default: return [];
        }
    }

    function addItem(settingsKey, value) {
        var items = getItemsForKey(settingsKey);
        if (items.indexOf(value) !== -1) {
            alert('Este item já existe!');
            return;
        }
        items.push(value);
        var update = {};
        update[settingsKey] = items;
        FinData.updateSettings(update);
        refresh();
    }

    function removeItem(settingsKey, value) {
        var items = getItemsForKey(settingsKey);
        if (items.length <= 1) {
            alert('Deve haver pelo menos 1 item na lista!');
            return;
        }
        items = items.filter(function (item) { return item !== value; });
        var update = {};
        update[settingsKey] = items;
        FinData.updateSettings(update);
        refresh();
    }

    function exportData() {
        var jsonStr = FinData.exportAllData();
        var blob = new Blob([jsonStr], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'fincontrol_backup_' + new Date().toISOString().split('T')[0] + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        alert('Dados exportados com sucesso!');
    }

    function importData() {
        var input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.addEventListener('change', function (e) {
            var file = e.target.files[0];
            if (!file) return;
            var reader = new FileReader();
            reader.onload = function (ev) {
                if (confirm('Isso substituirá TODOS os dados atuais. Deseja continuar?')) {
                    var success = FinData.importAllData(ev.target.result);
                    if (success) {
                        alert('Dados importados com sucesso! A página será recarregada.');
                        location.reload();
                    } else {
                        alert('Erro ao importar dados. Verifique se o arquivo JSON é válido.');
                    }
                }
            };
            reader.readAsText(file);
        });
        input.click();
    }

    function clearAllData() {
        if (confirm('ATENÇÃO: Isso apagará TODOS os seus dados financeiros (entradas, saídas, metas e configurações). Deseja continuar?')) {
            if (confirm('Tem certeza ABSOLUTA? Esta ação não pode ser desfeita!')) {
                FinData.clearAll();
                localStorage.removeItem('finControlImported_v3');
                alert('Todos os dados foram apagados. A página será recarregada.');
                location.reload();
            }
        }
    }

    function restoreDefaults() {
        if (confirm('Restaurar categorias, cartões e formas de pagamento para os valores padrão?')) {
            FinData.updateSettings({
                categoriasEntrada: null,
                categoriasSaida: null,
                cartoes: null,
                formasPagamento: null
            });
            refresh();
            alert('Configurações restauradas para o padrão!');
        }
    }

    function escapeHtml(str) {
        var div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    function setupActions() {
        var btnExport = document.getElementById('configExport');
        var btnImport = document.getElementById('configImport');
        var btnClear = document.getElementById('configClear');
        var btnRestore = document.getElementById('configRestore');

        if (btnExport) btnExport.addEventListener('click', exportData);
        if (btnImport) btnImport.addEventListener('click', importData);
        if (btnClear) btnClear.addEventListener('click', clearAllData);
        if (btnRestore) btnRestore.addEventListener('click', restoreDefaults);
    }

    // Init on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupActions);
    } else {
        setupActions();
    }

    return { refresh: refresh };
})();
