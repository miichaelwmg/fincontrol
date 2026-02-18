// ============================================================
// DATA.JS - Modelo de Dados e Persistência (localStorage)
// Adaptado da planilha de controle financeiro pessoal
// ============================================================
const FinData = (function () {
    const STORAGE_KEY = 'finControlData';

    const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
    const MESES_CURTO = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];

    const CATEGORIAS_ENTRADA = [
        'Salário Luiza','Freelancer Mixme','Freelancer Cerimonial',
        'Comissão GTZ','Diversos','Ajuste de saldo','Saldo - Mês anterior','Outros'
    ];

    const CATEGORIAS_SAIDA = [
        'Fixo','Ifood/Alimentação','Diversão','Assinaturas (fixo)',
        'Contas casa','Unha (fixo)','Cabelo (fixo)','Roupas/sapatos',
        'Cosméticos','Farmácia','Transporte','Pessoal/Imprevistos',
        'Investimentos','Pag. Cartão de crédito','Iphone','Pet','Outros'
    ];

    const FORMAS_PAGAMENTO = ['PIX','Crédito','Débito'];
    const CARTOES = ['Inter','Nubank','Will','Cartão mike'];
    const STATUS_LIST = ['Concluído','Atrasado','Previsto'];

    const GRUPOS_ALOCACAO = ['Moradia', 'Custos Fixos', 'Investimentos', 'Variáveis'];
    const DOUTRINA = { 'Moradia': 0.45, 'Custos Fixos': 0.25, 'Investimentos': 0.20, 'Variáveis': 0.10 };
    const GRUPO_DEFAULT = {
        'Fixo': 'Moradia',
        'Contas casa': 'Moradia',
        'Assinaturas (fixo)': 'Custos Fixos',
        'Unha (fixo)': 'Custos Fixos',
        'Cabelo (fixo)': 'Custos Fixos',
        'Farmácia': 'Custos Fixos',
        'Transporte': 'Custos Fixos',
        'Iphone': 'Custos Fixos',
        'Pag. Cartão de crédito': 'Custos Fixos',
        'Investimentos': 'Investimentos',
        'Ifood/Alimentação': 'Variáveis',
        'Diversão': 'Variáveis',
        'Roupas/sapatos': 'Variáveis',
        'Cosméticos': 'Variáveis',
        'Pessoal/Imprevistos': 'Variáveis',
        'Pet': 'Variáveis',
        'Outros': 'Variáveis'
    };

    const defaultData = { entradas: [], saidas: [], metas: [], settings: {} };

    function load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    entradas: parsed.entradas || [],
                    saidas: parsed.saidas || [],
                    metas: parsed.metas || [],
                    settings: parsed.settings || {}
                };
            }
        } catch (e) { console.error('Erro ao carregar dados:', e); }
        return JSON.parse(JSON.stringify(defaultData));
    }

    function save(data) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
        catch (e) { console.error('Erro ao salvar dados:', e); }
    }

    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    }

    function mesNomeParaNumero(nome) {
        if (!nome) return -1;
        const n = nome.toLowerCase().trim();
        return MESES.indexOf(n);
    }

    function parseDataBR(dateStr) {
        if (!dateStr) return null;
        // Formato M/D/YYYY ou DD/MM/YYYY
        const parts = dateStr.split('/');
        if (parts.length === 3) {
            const m = parseInt(parts[0]) - 1;
            const d = parseInt(parts[1]);
            const y = parseInt(parts[2]);
            return new Date(y, m, d);
        }
        return new Date(dateStr);
    }

    function parseValorBR(str) {
        if (!str) return 0;
        let s = String(str).replace(/R\$\s*/g, '').trim();
        // Se tem ponto como milhar E vírgula como decimal: 1.199,86
        if (s.indexOf('.') !== -1 && s.indexOf(',') !== -1) {
            s = s.replace(/\./g, '').replace(',', '.');
        } else if (s.indexOf(',') !== -1) {
            s = s.replace(',', '.');
        }
        return parseFloat(s) || 0;
    }

    // ---- ENTRADAS (Receitas) ----
    function getEntradas() { return load().entradas; }

    function getEntradasByMonth(month, year) {
        return load().entradas.filter(e => {
            if (e.mes !== undefined && e.ano !== undefined) {
                const mNum = typeof e.mes === 'string' ? mesNomeParaNumero(e.mes) : e.mes;
                return mNum === month && parseInt(e.ano) === year;
            }
            const d = new Date(e.data || e.dataVencimento);
            return d.getMonth() === month && d.getFullYear() === year;
        });
    }

    function addEntrada(entrada) {
        const data = load();
        entrada.id = generateId();
        data.entradas.push(entrada);
        save(data);
        return entrada;
    }

    function updateEntrada(id, updates) {
        const data = load();
        const idx = data.entradas.findIndex(e => e.id === id);
        if (idx !== -1) { data.entradas[idx] = { ...data.entradas[idx], ...updates }; save(data); return data.entradas[idx]; }
        return null;
    }

    function deleteEntrada(id) {
        const data = load();
        data.entradas = data.entradas.filter(e => e.id !== id);
        save(data);
    }

    // ---- SAÍDAS (Despesas) ----
    function getSaidas() { return load().saidas; }

    function getSaidasByMonth(month, year) {
        return load().saidas.filter(e => {
            if (e.mes !== undefined && e.ano !== undefined) {
                const mNum = typeof e.mes === 'string' ? mesNomeParaNumero(e.mes) : e.mes;
                return mNum === month && parseInt(e.ano) === year;
            }
            const d = new Date(e.data || e.dataVencimento);
            return d.getMonth() === month && d.getFullYear() === year;
        });
    }

    function addSaida(saida) {
        const data = load();
        saida.id = generateId();
        data.saidas.push(saida);
        save(data);
        return saida;
    }

    function updateSaida(id, updates) {
        const data = load();
        const idx = data.saidas.findIndex(e => e.id === id);
        if (idx !== -1) { data.saidas[idx] = { ...data.saidas[idx], ...updates }; save(data); return data.saidas[idx]; }
        return null;
    }

    function deleteSaida(id) {
        const data = load();
        data.saidas = data.saidas.filter(e => e.id !== id);
        save(data);
    }

    // ---- METAS ----
    function getMetas() { return load().metas; }
    function addMeta(meta) { const data = load(); meta.id = generateId(); data.metas.push(meta); save(data); return meta; }
    function updateMeta(id, updates) { const data = load(); const idx = data.metas.findIndex(e => e.id === id); if (idx !== -1) { data.metas[idx] = { ...data.metas[idx], ...updates }; save(data); return data.metas[idx]; } return null; }
    function deleteMeta(id) { const data = load(); data.metas = data.metas.filter(e => e.id !== id); save(data); }

    // ---- UTILIDADES ----
    function getTotalEntradas(month, year) {
        const items = (month !== undefined && year !== undefined) ? getEntradasByMonth(month, year) : getEntradas();
        return items.reduce((sum, e) => sum + parseFloat(e.valor || 0), 0);
    }

    function getTotalSaidas(month, year) {
        const items = (month !== undefined && year !== undefined) ? getSaidasByMonth(month, year) : getSaidas();
        return items.reduce((sum, e) => sum + parseFloat(e.valor || 0), 0);
    }

    function getSaldo(month, year) {
        return getTotalEntradas(month, year) - getTotalSaidas(month, year);
    }

    function getSaidasByCategoria(month, year) {
        const items = (month !== undefined && year !== undefined) ? getSaidasByMonth(month, year) : getSaidas();
        const map = {};
        items.forEach(e => {
            const cat = e.categoria || 'Outros';
            map[cat] = (map[cat] || 0) + parseFloat(e.valor || 0);
        });
        return map;
    }

    function getSaidasByStatus(month, year) {
        const items = (month !== undefined && year !== undefined) ? getSaidasByMonth(month, year) : getSaidas();
        const map = { 'Concluído': 0, 'Atrasado': 0, 'Previsto': 0 };
        items.forEach(e => {
            const st = e.status || 'Previsto';
            map[st] = (map[st] || 0) + parseFloat(e.valor || 0);
        });
        return map;
    }

    function getMonthlyData(numMonths, refMonth, refYear) {
        const result = [];
        const now = new Date();
        const baseM = refMonth !== undefined ? refMonth : now.getMonth();
        const baseY = refYear !== undefined ? refYear : now.getFullYear();

        for (let i = numMonths - 1; i >= 0; i--) {
            const d = new Date(baseY, baseM - i, 1);
            const m = d.getMonth();
            const y = d.getFullYear();
            result.push({
                month: m,
                year: y,
                label: MESES_CURTO[m] + '/' + String(y).slice(2),
                labelFull: MESES[m].charAt(0).toUpperCase() + MESES[m].slice(1) + ' ' + y,
                entradas: getTotalEntradas(m, y),
                saidas: getTotalSaidas(m, y),
                saldo: getSaldo(m, y)
            });
        }
        return result;
    }

    function getAvailableMonths() {
        const data = load();
        const set = new Set();
        data.entradas.forEach(e => {
            if (e.mes && e.ano) {
                const mNum = typeof e.mes === 'string' ? mesNomeParaNumero(e.mes) : e.mes;
                if (mNum >= 0) set.add(mNum + '-' + e.ano);
            }
        });
        data.saidas.forEach(e => {
            if (e.mes && e.ano) {
                const mNum = typeof e.mes === 'string' ? mesNomeParaNumero(e.mes) : e.mes;
                if (mNum >= 0) set.add(mNum + '-' + e.ano);
            }
        });
        // Adicionar mês atual
        const now = new Date();
        set.add(now.getMonth() + '-' + now.getFullYear());

        return Array.from(set).map(s => {
            const [m, y] = s.split('-');
            return { month: parseInt(m), year: parseInt(y) };
        }).sort((a, b) => (a.year - b.year) || (a.month - b.month));
    }

    // ---- ALOCAÇÃO (Doutrina 45/25/20/10) ----
    function getGrupoAlocacao() {
        var s = getSettings();
        return (s.grupoAlocacao && Object.keys(s.grupoAlocacao).length > 0) ? s.grupoAlocacao : JSON.parse(JSON.stringify(GRUPO_DEFAULT));
    }

    function updateGrupoAlocacao(map) {
        updateSettings({ grupoAlocacao: map });
    }

    function getComplianceHistory() {
        var s = getSettings();
        return s.complianceHistory || {};
    }

    function saveComplianceStatus(monthKey, status) {
        var history = getComplianceHistory();
        history[monthKey] = status;
        updateSettings({ complianceHistory: history });
    }

    function getSaidasByGrupo(month, year) {
        var saidas = getSaidasByMonth(month, year);
        var mapa = getGrupoAlocacao();
        var result = {};
        GRUPOS_ALOCACAO.forEach(function (g) { result[g] = 0; });
        saidas.forEach(function (s) {
            var cat = s.categoria || 'Outros';
            var grupo = mapa[cat] || 'Variáveis';
            result[grupo] = (result[grupo] || 0) + parseFloat(s.valor || 0);
        });
        return result;
    }

    function importData(entradas, saidas) {
        const data = load();
        data.entradas = [];
        data.saidas = [];
        entradas.forEach(e => { e.id = generateId(); data.entradas.push(e); });
        saidas.forEach(e => { e.id = generateId(); data.saidas.push(e); });
        save(data);
    }

    function clearAll() { localStorage.removeItem(STORAGE_KEY); }

    // ---- SETTINGS (Configurações dinâmicas) ----
    function getSettings() {
        return load().settings || {};
    }

    function updateSettings(newSettings) {
        const data = load();
        data.settings = { ...(data.settings || {}), ...newSettings };
        save(data);
    }

    function getCategoriasEntrada() {
        const s = getSettings();
        return (s.categoriasEntrada && s.categoriasEntrada.length > 0) ? s.categoriasEntrada : CATEGORIAS_ENTRADA.slice();
    }

    function getCategoriasSaida() {
        const s = getSettings();
        return (s.categoriasSaida && s.categoriasSaida.length > 0) ? s.categoriasSaida : CATEGORIAS_SAIDA.slice();
    }

    function getCartoes() {
        const s = getSettings();
        return (s.cartoes && s.cartoes.length > 0) ? s.cartoes : CARTOES.slice();
    }

    function getFormasPagamento() {
        const s = getSettings();
        return (s.formasPagamento && s.formasPagamento.length > 0) ? s.formasPagamento : FORMAS_PAGAMENTO.slice();
    }

    function exportAllData() {
        return JSON.stringify(load(), null, 2);
    }

    function importAllData(jsonStr) {
        try {
            const parsed = JSON.parse(jsonStr);
            const data = {
                entradas: parsed.entradas || [],
                saidas: parsed.saidas || [],
                metas: parsed.metas || [],
                settings: parsed.settings || {}
            };
            save(data);
            return true;
        } catch (e) {
            console.error('Erro ao importar dados:', e);
            return false;
        }
    }

    return {
        getEntradas, getEntradasByMonth, addEntrada, updateEntrada, deleteEntrada,
        getSaidas, getSaidasByMonth, addSaida, updateSaida, deleteSaida,
        getMetas, addMeta, updateMeta, deleteMeta,
        getTotalEntradas, getTotalSaidas, getSaldo,
        getSaidasByCategoria, getSaidasByStatus, getMonthlyData,
        getAvailableMonths, importData, clearAll,
        getSettings, updateSettings,
        getCategoriasEntrada, getCategoriasSaida, getCartoes, getFormasPagamento,
        exportAllData, importAllData,
        parseValorBR, parseDataBR, mesNomeParaNumero,
        getGrupoAlocacao, updateGrupoAlocacao, getComplianceHistory, saveComplianceStatus, getSaidasByGrupo,
        CATEGORIAS_ENTRADA, CATEGORIAS_SAIDA, FORMAS_PAGAMENTO,
        CARTOES, STATUS_LIST, MESES, MESES_CURTO,
        GRUPOS_ALOCACAO, DOUTRINA
    };
})();
