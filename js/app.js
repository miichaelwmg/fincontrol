// ============================================================
// APP.JS - Controle Central com Seletor de Mês
// ============================================================
const App = (function () {
    var selectedMonth = new Date().getMonth();
    var selectedYear = new Date().getFullYear();

    var sectionTitles = {
        dashboard: { title: 'Dashboard', subtitle: 'Visão geral das suas finanças' },
        instrucoes: { title: 'Instruções', subtitle: 'Como utilizar o FinControl' },
        metas: { title: 'Metas', subtitle: 'Gerencie seus objetivos financeiros' },
        entradas: { title: 'Entradas', subtitle: 'Registre suas receitas' },
        saidas: { title: 'Saídas', subtitle: 'Registre suas despesas' },
        relatorio: { title: 'Relatório', subtitle: 'Análise completa das suas finanças' },
        carteira: { title: 'Carteira', subtitle: 'Todas as suas transações em um só lugar' },
        configuracoes: { title: 'Configurações', subtitle: 'Personalize categorias, cartões e mais' }
    };

    function init() {
        // Importar dados da planilha se primeira vez
        if (typeof ImportarModule !== 'undefined') {
            ImportarModule.importarDadosPlanilha();
        }

        setupNavigation();
        setupMobileMenu();
        setupDate();
        setupMonthSelector();
        setupFAB();
        setupBottomNav();
        updateMonthDisplay();
        refreshAll();
    }

    function getSelectedMonth() { return selectedMonth; }
    function getSelectedYear() { return selectedYear; }

    function setupMonthSelector() {
        var prevBtn = document.getElementById('prevMonth');
        var nextBtn = document.getElementById('nextMonth');
        var display = document.getElementById('monthDisplay');

        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                selectedMonth--;
                if (selectedMonth < 0) { selectedMonth = 11; selectedYear--; }
                updateMonthDisplay();
                refreshAll();
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                selectedMonth++;
                if (selectedMonth > 11) { selectedMonth = 0; selectedYear++; }
                updateMonthDisplay();
                refreshAll();
            });
        }
        if (display) {
            display.addEventListener('click', function () {
                selectedMonth = new Date().getMonth();
                selectedYear = new Date().getFullYear();
                updateMonthDisplay();
                refreshAll();
            });
        }
    }

    function updateMonthDisplay() {
        var el = document.getElementById('monthDisplay');
        if (el) {
            var nome = FinData.MESES[selectedMonth];
            el.textContent = nome.charAt(0).toUpperCase() + nome.slice(1) + ' ' + selectedYear;
        }
    }

    function setupNavigation() {
        var navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(function (item) {
            item.addEventListener('click', function () {
                var section = this.dataset.section;
                navigateTo(section);
                closeMobileMenu();
            });
        });
    }

    function navigateTo(sectionName) {
        document.querySelectorAll('.nav-item').forEach(function (el) { el.classList.remove('active'); });
        var activeNav = document.querySelector('.nav-item[data-section="' + sectionName + '"]');
        if (activeNav) activeNav.classList.add('active');

        // Also update bottom nav
        document.querySelectorAll('.bottom-nav-item').forEach(function (el) { el.classList.remove('active'); });
        var activeBottom = document.querySelector('.bottom-nav-item[data-section="' + sectionName + '"]');
        if (activeBottom) activeBottom.classList.add('active');

        document.querySelectorAll('.content-section').forEach(function (el) { el.classList.remove('active'); });
        var activeSection = document.getElementById('sec-' + sectionName);
        if (activeSection) activeSection.classList.add('active');

        var info = sectionTitles[sectionName] || { title: '', subtitle: '' };
        document.getElementById('pageTitle').textContent = info.title;
        document.getElementById('pageSubtitle').textContent = info.subtitle;

        refreshSection(sectionName);
    }

    function refreshSection(name) {
        switch (name) {
            case 'dashboard': DashboardModule.refresh(); break;
            case 'metas': MetasModule.refresh(); break;
            case 'entradas': EntradasModule.refresh(); break;
            case 'saidas': SaidasModule.refresh(); break;
            case 'relatorio': RelatorioModule.refresh(); break;
            case 'carteira': if (typeof CarteiraModule !== 'undefined') CarteiraModule.refresh(); break;
            case 'configuracoes': if (typeof ConfigModule !== 'undefined') ConfigModule.refresh(); break;
        }
    }

    function refreshAll() {
        DashboardModule.refresh();
        MetasModule.refresh();
        EntradasModule.refresh();
        SaidasModule.refresh();
        RelatorioModule.refresh();
        if (typeof CarteiraModule !== 'undefined') CarteiraModule.refresh();
        updateQuickBalance();
    }

    function setupMobileMenu() {
        var btn = document.getElementById('mobileMenuBtn');
        var overlay = document.getElementById('sidebarOverlay');
        if (btn) {
            btn.addEventListener('click', function () {
                document.getElementById('sidebar').classList.toggle('open');
                overlay.classList.toggle('show');
            });
        }
        if (overlay) { overlay.addEventListener('click', closeMobileMenu); }
    }

    function setupFAB() {
        var fabMain = document.getElementById('fabMain');
        var fabContainer = document.getElementById('fabContainer');
        var fabEntrada = document.getElementById('fabEntrada');
        var fabSaida = document.getElementById('fabSaida');
        var fabMeta = document.getElementById('fabMeta');

        if (fabMain) {
            fabMain.addEventListener('click', function (e) {
                e.stopPropagation();
                fabContainer.classList.toggle('open');
            });
        }
        if (fabEntrada) {
            fabEntrada.addEventListener('click', function () {
                fabContainer.classList.remove('open');
                EntradasModule.openModal();
            });
        }
        if (fabSaida) {
            fabSaida.addEventListener('click', function () {
                fabContainer.classList.remove('open');
                SaidasModule.openModal();
            });
        }
        if (fabMeta) {
            fabMeta.addEventListener('click', function () {
                fabContainer.classList.remove('open');
                MetasModule.openModal();
            });
        }
        document.addEventListener('click', function (e) {
            if (fabContainer && !fabContainer.contains(e.target)) {
                fabContainer.classList.remove('open');
            }
        });
    }

    function setupBottomNav() {
        var bottomItems = document.querySelectorAll('.bottom-nav-item');
        bottomItems.forEach(function (item) {
            item.addEventListener('click', function () {
                var section = this.dataset.section;
                bottomItems.forEach(function (el) { el.classList.remove('active'); });
                this.classList.add('active');
                navigateTo(section);
                closeMobileMenu();
            });
        });
    }

    function closeMobileMenu() {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('show');
    }

    function setupDate() {
        var now = new Date();
        var options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
        var formatted = now.toLocaleDateString('pt-BR', options);
        var el = document.getElementById('currentDate');
        if (el) el.textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);
    }

    function updateQuickBalance() {
        var saldo = FinData.getSaldo(selectedMonth, selectedYear);
        var el = document.getElementById('quickBalance');
        if (el) {
            el.textContent = saldo.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            el.style.color = saldo >= 0 ? 'var(--green)' : 'var(--red)';
        }
    }

    function openModal(title, bodyHTML) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').innerHTML = bodyHTML;
        document.getElementById('modalOverlay').classList.add('show');
    }

    function closeModal() {
        document.getElementById('modalOverlay').classList.remove('show');
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
    });

    var modalOverlay = document.getElementById('modalOverlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
            if (e.target === this) closeModal();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    return {
        openModal: openModal,
        closeModal: closeModal,
        updateQuickBalance: updateQuickBalance,
        navigateTo: navigateTo,
        getSelectedMonth: getSelectedMonth,
        getSelectedYear: getSelectedYear
    };
})();
