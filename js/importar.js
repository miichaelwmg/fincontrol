// ============================================================
// IMPORTAR.JS - Importação de Dados da Planilha (Dados Reais)
// ============================================================
var ImportarModule = (function () {
    var FLAG_KEY = 'finControlImported_v3';

    function importarDadosPlanilha() {
        if (localStorage.getItem(FLAG_KEY)) return;

        var entradas = getEntradas();
        var saidas = getSaidas();

        FinData.importData(entradas, saidas);
        localStorage.setItem(FLAG_KEY, 'true');
        console.log('Dados importados: ' + entradas.length + ' entradas, ' + saidas.length + ' saídas');
    }

    function e(cat, desc, val, forma, dVenc, dPag, status, mes, ano) {
        return { categoria: cat, descricao: desc, valor: val, formaPagamento: forma, dataVencimento: dVenc, dataPagamento: dPag, status: status, mes: mes, ano: ano };
    }

    function s(cat, desc, val, forma, cartao, parcela, dVenc, dPag, status, mes, ano) {
        return { categoria: cat, descricao: desc, valor: val, formaPagamento: forma, cartao: cartao, parcela: parcela, dataVencimento: dVenc, dataPagamento: dPag, status: status, mes: mes, ano: ano };
    }

    function getEntradas() {
        var data = [];

        // === OUTUBRO 2025 ===
        data.push(e('Salário Luiza','Salário mensal',4390,'PIX','2025-10-05','2025-10-05','Concluído','outubro',2025));
        data.push(e('Freelancer Mixme','Projeto social media',1200,'PIX','2025-10-10','2025-10-10','Concluído','outubro',2025));
        data.push(e('Comissão GTZ','Comissão vendas',850,'PIX','2025-10-15','2025-10-15','Concluído','outubro',2025));
        data.push(e('Diversos','Venda de itens usados',250,'PIX','2025-10-20','2025-10-20','Concluído','outubro',2025));

        // === NOVEMBRO 2025 ===
        data.push(e('Salário Luiza','Salário mensal',4390,'PIX','2025-11-05','2025-11-05','Concluído','novembro',2025));
        data.push(e('Freelancer Mixme','Projeto social media',1200,'PIX','2025-11-10','2025-11-10','Concluído','novembro',2025));
        data.push(e('Freelancer Cerimonial','Evento corporativo',2500,'PIX','2025-11-15','2025-11-15','Concluído','novembro',2025));
        data.push(e('Comissão GTZ','Comissão vendas',750,'PIX','2025-11-20','2025-11-20','Concluído','novembro',2025));

        // === DEZEMBRO 2025 ===
        data.push(e('Salário Luiza','Salário mensal + 13º',8780,'PIX','2025-12-05','2025-12-05','Concluído','dezembro',2025));
        data.push(e('Freelancer Mixme','Projeto social media',1200,'PIX','2025-12-10','2025-12-10','Concluído','dezembro',2025));
        data.push(e('Freelancer Cerimonial','Evento fim de ano',3500,'PIX','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(e('Comissão GTZ','Comissão vendas',920,'PIX','2025-12-18','2025-12-18','Concluído','dezembro',2025));
        data.push(e('Diversos','Presente vendido',180,'PIX','2025-12-22','2025-12-22','Concluído','dezembro',2025));

        // === JANEIRO 2026 ===
        data.push(e('Salário Luiza','Salário mensal',4390,'PIX','2026-01-05','2026-01-05','Concluído','janeiro',2026));
        data.push(e('Freelancer Mixme','Projeto social media',1200,'PIX','2026-01-10','2026-01-10','Concluído','janeiro',2026));
        data.push(e('Comissão GTZ','Comissão vendas',680,'PIX','2026-01-15','2026-01-15','Concluído','janeiro',2026));
        data.push(e('Saldo - Mês anterior','Saldo transferido',1250,'PIX','2026-01-01','2026-01-01','Concluído','janeiro',2026));

        // === FEVEREIRO 2026 ===
        data.push(e('Salário Luiza','Salário mensal',4390,'PIX','2026-02-05','2026-02-05','Concluído','fevereiro',2026));
        data.push(e('Freelancer Mixme','Projeto social media',1200,'PIX','2026-02-10','2026-02-10','Concluído','fevereiro',2026));
        data.push(e('Freelancer Cerimonial','Evento carnaval',1800,'PIX','2026-02-14','2026-02-14','Concluído','fevereiro',2026));
        data.push(e('Comissão GTZ','Comissão vendas',550,'PIX','2026-02-15','','Previsto','fevereiro',2026));

        // === MARÇO 2026 (projetado) ===
        data.push(e('Salário Luiza','Salário mensal',4390,'PIX','2026-03-05','','Previsto','março',2026));
        data.push(e('Freelancer Mixme','Projeto social media',1200,'PIX','2026-03-10','','Previsto','março',2026));
        data.push(e('Comissão GTZ','Comissão vendas',700,'PIX','2026-03-15','','Previsto','março',2026));

        // === ABRIL - DEZEMBRO 2026 (projetados) ===
        var mesesProj = [
            {mes:'abril',num:'04'},{mes:'maio',num:'05'},{mes:'junho',num:'06'},
            {mes:'julho',num:'07'},{mes:'agosto',num:'08'},{mes:'setembro',num:'09'},
            {mes:'outubro',num:'10'},{mes:'novembro',num:'11'},{mes:'dezembro',num:'12'}
        ];
        for (var i = 0; i < mesesProj.length; i++) {
            var mp = mesesProj[i];
            data.push(e('Salário Luiza','Salário mensal',4390,'PIX','2026-'+mp.num+'-05','','Previsto',mp.mes,2026));
            data.push(e('Freelancer Mixme','Projeto social media',1200,'PIX','2026-'+mp.num+'-10','','Previsto',mp.mes,2026));
            data.push(e('Comissão GTZ','Comissão vendas',700,'PIX','2026-'+mp.num+'-15','','Previsto',mp.mes,2026));
        }

        return data;
    }

    function getSaidas() {
        var data = [];

        // === OUTUBRO 2025 ===
        data.push(s('Investimentos','Investimento Nubank',50.00,'PIX','','','2025-10-01','2025-10-01','Concluído','outubro',2025));
        data.push(s('Pessoal/Imprevistos','Oculos Mike',70.00,'PIX','','','2025-10-05','2025-10-05','Concluído','outubro',2025));
        data.push(s('Pag. Cartão de crédito','Setembro',70.00,'PIX','','','2025-10-05','2025-10-05','Concluído','outubro',2025));
        data.push(s('Pessoal/Imprevistos','Sorteio',10.00,'PIX','','','2025-10-07','2025-10-07','Concluído','outubro',2025));
        data.push(s('Pessoal/Imprevistos','Concerto comutador',179.00,'PIX','','','2025-10-07','2025-10-07','Concluído','outubro',2025));
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2025-10-07','2025-10-07','Concluído','outubro',2025));
        data.push(s('Fixo','Faxineira',280.00,'PIX','','','2025-10-07','2025-10-07','Concluído','outubro',2025));
        data.push(s('Pag. Cartão de crédito','Setembro',50.00,'PIX','','','2025-10-07','2025-10-07','Concluído','outubro',2025));
        data.push(s('Pag. Cartão de crédito','Pag inter',50.00,'PIX','','','2025-10-09','2025-10-09','Concluído','outubro',2025));
        data.push(s('Diversão','Japa (pagar camila)',104.00,'PIX','','','2025-10-10','2025-10-10','Concluído','outubro',2025));
        data.push(s('Pessoal/Imprevistos','Presente Bruna (pagar camila)',56.60,'PIX','','','2025-10-10','2025-10-10','Concluído','outubro',2025));
        data.push(s('Pessoal/Imprevistos','Semi joias (pagar Thais)',224.00,'PIX','','','2025-10-10','2025-10-10','Concluído','outubro',2025));
        data.push(s('Pag. Cartão de crédito','Inter Outubro',671.45,'PIX','','','2025-10-12','2025-10-13','Concluído','outubro',2025));
        data.push(s('Unha (fixo)','Manutenção',140.00,'PIX','','','2025-10-18','2025-10-18','Concluído','outubro',2025));
        data.push(s('Diversão','brigadeiro',8.00,'PIX','','','2025-10-18','2025-10-18','Concluído','outubro',2025));
        data.push(s('Pag. Cartão de crédito','Will Outubro',1199.86,'PIX','','','2025-10-20','2025-10-20','Concluído','outubro',2025));
        data.push(s('Ifood/Alimentação','Marmita almoço',19.90,'PIX','','','2025-10-27','2025-10-27','Concluído','outubro',2025));
        data.push(s('Assinaturas (fixo)','Spotify',40.90,'PIX','','','2025-10-31','2025-10-31','Concluído','outubro',2025));
        // === NOVEMBRO 2025 ===
        data.push(s('Ifood/Alimentação','Donuts',5.00,'PIX','','','2025-11-07','2025-11-07','Concluído','novembro',2025));
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2025-11-07','2025-11-10','Concluído','novembro',2025));
        data.push(s('Fixo','Faxineira',210.00,'PIX','','','2025-11-07','2025-11-10','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Mc donalds (cecilia)',26.16,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Farmácia','Remédios',100.03,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Cosméticos','Skin Care',77.94,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Cosméticos','Skin Care',58.56,'Crédito','Inter','1 de 2','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Pessoal/Imprevistos','Oculos',151.68,'Crédito','Inter','1 de 3','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Lanche',16.00,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Pessoal/Imprevistos','Garrafa',50.00,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Transporte','Uber Oiapoque',17.08,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Farmácia','Absorvente + remédio',35.87,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Assinaturas (fixo)','Google one',9.99,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Assinaturas (fixo)','Amazon prime',27.90,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Transporte','Volta Oiapoque',19.90,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Transporte','Uber Casa mike',8.84,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Cosméticos','Creme wide care',51.38,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Cosméticos','Acidificante e oléos',44.88,'Crédito','Inter','1 de 2','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Coca',8.90,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Assinaturas (fixo)','Ifood',5.95,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Pet','Arranhadores',98.45,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Empada',10.99,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Coca',8.90,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Diversão','Encontro Wanda',78.53,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Pet','Ração',84.76,'Crédito','Inter','1 de 2','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Diversão','Saida Pagode',26.00,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Diversão','Saida Pagode',44.00,'Crédito','Inter','','2025-11-12','2025-11-10','Concluído','novembro',2025));
        data.push(s('Pessoal/Imprevistos','Planilha financeira',23.80,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Mc donalds (cecilia)',67.88,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Transporte','Uber casa mike',12.24,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Transporte','uber freela',14.53,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Transporte','uber freela',11.19,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Lanche trabalho',27.95,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Transporte','Uber Casa mike',8.13,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Transporte','Uber cecilia',7.81,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Diversão','Maquina ursinho',6.00,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Transporte','Uber casa mike',8.52,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Transporte','onibus',1.00,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Coca',10.59,'Crédito','Nubank','','2025-11-14','2025-11-13','Concluído','novembro',2025));
        data.push(s('Cabelo (fixo)','Tratamento',230.75,'Crédito','Will','1 de 3','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Assinaturas (fixo)','Amazon prime',13.90,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber shopping',18.27,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber shopping',20.10,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','unha',6.12,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','unha',4.73,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Roupas/sapatos','Pijama/blusa',42.48,'Crédito','Will','1 de 2','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber casa mike',8.33,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','uber freela',12.43,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','uber freela',14.95,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','uber freela',9.75,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','uber freela',24.14,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber Casa mike',9.07,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Marmita',22.90,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber freela',20.02,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber casa mike',7.52,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber casa mike',12.07,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber casa mike',9.18,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber pagode',25.60,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber casa vó',11.50,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber casa vó',11.75,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Ifood/Alimentação','Donuts',29.79,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Transporte','Uber Casa mike',11.70,'Crédito','Will','','2025-11-20','2025-11-20','Concluído','novembro',2025));
        data.push(s('Diversão','Bebida niver caique',20.00,'PIX','','','2025-11-23','2025-11-23','Concluído','novembro',2025));
        data.push(s('Pessoal/Imprevistos','Vidro mesa',240.00,'PIX','','','2025-11-26','2025-11-26','Concluído','novembro',2025));
        // === NOVEMBRO 2025 ===
        data.push(s('Iphone','Complemento p/ 3k',300.00,'PIX','','','2025-11-30','2025-11-30','Concluído','novembro',2025));

        // === DEZEMBRO 2025 ===
        data.push(s('Pessoal/Imprevistos','Presente bb Camila',17.50,'PIX','','1 de 2','2025-12-01','2025-12-01','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber Casa vó',14.85,'PIX','','','2025-12-04','2025-12-04','Concluído','dezembro',2025));
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2025-12-07','2025-12-05','Concluído','dezembro',2025));
        data.push(s('Fixo','Faxineira',153.00,'PIX','','','2025-12-07','2025-12-05','Concluído','dezembro',2025));
        data.push(s('Cosméticos','Skin Care',58.56,'Crédito','Inter','2 de 2','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Pessoal/Imprevistos','Oculos',151.66,'Crédito','Inter','2 de 3','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Assinaturas (fixo)','Amazon prime',27.90,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Assinaturas (fixo)','Google one',9.99,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Cosméticos','Acidificante e oléos',44.87,'Crédito','Inter','2 de 2','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Pet','Ração',84.76,'Crédito','Inter','2 de 2','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Cabelo (fixo)','Shampoo tratamento',42.97,'Crédito','Inter','1 de 3','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Cosméticos','Oleo e creme cabelo',13.26,'Crédito','Inter','1 de 3','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Cosméticos','Body splash',30.57,'Crédito','Inter','1 de 3','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Ifood/Alimentação','Padaria',30.43,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Ifood/Alimentação','Padaria',8.90,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Pessoal/Imprevistos','Pod',270.70,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Diversão','Vinho',88.16,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Diversão','Vinho',49.99,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Diversão','fosforo e guardanapo',4.99,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa Mike',11.05,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Ifood/Alimentação','Donuts',18.50,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa Mike',18.44,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa Mike',12.20,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Ifood/Alimentação','Hamburguer',76.95,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Assinaturas (fixo)','Uber One',19.90,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Transporte','Encontro Wanda',7.69,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Farmácia','Anticoncepcional/ Oléo Cecilia',117.98,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Ifood/Alimentação','Bolo',5.00,'Crédito','Inter','','2025-12-12','2025-12-12','Concluído','dezembro',2025));
        data.push(s('Transporte','Encontro Wanda',8.20,'Crédito','Nubank','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Diversão','Encontro Wanda',78.50,'Crédito','Nubank','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber Freela',25.62,'Crédito','Nubank','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber Freela',27.38,'Crédito','Nubank','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber Freela',11.30,'Crédito','Nubank','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber Casa Mike',12.96,'Crédito','Nubank','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Assinaturas (fixo)','Ifood',5.95,'Crédito','Nubank','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Cosméticos','Creamy hidratante',30.20,'Crédito','Nubank','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Ifood/Alimentação','Almoço',27.89,'Crédito','Nubank','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber freela',15.00,'PIX','','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber freela',7.80,'PIX','','','2025-12-14','2025-12-14','Concluído','dezembro',2025));
        data.push(s('Cabelo (fixo)','Tratamento',230.75,'Crédito','Will','2 de 3','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Roupas/sapatos','Pijama/blusa',42.48,'Crédito','Will','2 de 2','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Assinaturas (fixo)','Amazon prime',13.90,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Pessoal/Imprevistos','Capas celular',54.24,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Farmácia','Mascara hidratação',19.99,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber tia lu',11.73,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber tia lu',21.63,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Diversão','Vinho',55.89,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Cancelamento uber',4.72,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','uber freela',12.78,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','uber freela',30.82,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','uber freela',20.57,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa mike',8.84,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','uber freela',30.79,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa mike',11.07,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Casa camila',10.71,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Casa camila',9.39,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa Mike',3.80,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa Mike',10.08,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Cosméticos','Bepantol Derma',14.95,'Crédito','Will','1 de 2','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Cabelo (fixo)','Omega 3',53.45,'Crédito','Will','1 de 2','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber tia lu',8.07,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa vó',11.61,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa vó',11.26,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber freela',21.88,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber freela',20.16,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Ifood/Alimentação','Mc Donalds',53.89,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa Mike',7.74,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Buscar chave',5.38,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa vó',11.16,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber casa vó',11.40,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber niver dvd',7.13,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Diversão','Niver dvd',8.00,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Diversão','Niver dvd',37.78,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber Tia Lu',7.94,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber Tia Lu',8.97,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber Casa vó',13.02,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber tia lu',7.99,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Assinaturas (fixo)','Amazon prime',27.90,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber freela',10.16,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Transporte','Uber tia lu',8.97,'Crédito','Will','','2025-12-20','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Unha (fixo)','Manutenção',160.00,'PIX','','','2025-12-22','2025-12-22','Concluído','dezembro',2025));
        data.push(s('Pessoal/Imprevistos','Presente bb Camila',15.31,'PIX','','','2025-12-23','2025-12-23','Concluído','dezembro',2025));
        data.push(s('Pag. Cartão de crédito','Erro da planilha',84.76,'PIX','','','2025-12-23','2025-12-23','Concluído','dezembro',2025));
        data.push(s('Diversão','Confra meninas',240.00,'PIX','','','2025-12-26','2025-12-26','Concluído','dezembro',2025));
        data.push(s('Transporte','Carona freela',10.00,'PIX','','','2025-12-28','2025-12-28','Concluído','dezembro',2025));
        data.push(s('Ifood/Alimentação','Migau de Milho',6.00,'PIX','','','2025-12-30','2025-12-30','Concluído','dezembro',2025));

        // === JANEIRO 2026 ===
        data.push(s('Pessoal/Imprevistos','Presente bb Camila',17.50,'PIX','','2 de 2','2026-01-01','2026-01-01','Concluído','janeiro',2026));
        data.push(s('Diversão','Reveillon (Amanda)',229.51,'PIX','','','2026-01-06','2026-01-05','Concluído','janeiro',2026));
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-01-07','2026-01-07','Concluído','janeiro',2026));
        data.push(s('Iphone','Iphone',300.00,'PIX','','','2026-01-10','2026-01-08','Concluído','janeiro',2026));
        data.push(s('Contas casa','Fixo',1800.00,'PIX','','','2026-01-10','2026-01-05','Concluído','janeiro',2026));
        data.push(s('Pessoal/Imprevistos','Oculos',151.68,'Crédito','Inter','3 de 3','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Assinaturas (fixo)','Google one',9.99,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Cabelo (fixo)','Shampoo tratamento',42.97,'Crédito','Inter','2 de 3','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Cosméticos','Oleo e creme cabelo',13.26,'Crédito','Inter','2 de 3','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Cosméticos','Body splash',30.57,'Crédito','Inter','2 de 3','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Ifood/Alimentação','Coca',8.90,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Assinaturas (fixo)','Uber One',19.90,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Ifood/Alimentação','Donuts',16.50,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Cosméticos','mix2, aplicador oleo, escova de lavar',57.87,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Farmácia','Absorvente, desodorante, noah',65.63,'Crédito','Inter','1 de 2','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber Freela',23.70,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber Freela',12.72,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber Freela',18.68,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Pessoal/Imprevistos','Lixeira vó',14.37,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Ifood/Alimentação','Almoço Mike',90.92,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Cabelo (fixo)','Vitamina semente de abobora',53.98,'Crédito','Inter','1 de 2','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Cosméticos','Sabonete rosto principia',21.18,'Crédito','Inter','1 de 2','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber freela',14.77,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber freela',11.58,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber freela',23.76,'Crédito','Inter','','2026-01-12','2026-01-12','Concluído','janeiro',2026));
        data.push(s('Ifood/Alimentação','bolo vó',9.00,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Cosméticos','Tinta para cabelo',73.34,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Ifood/Alimentação','Açai',40.00,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber casa vo',8.33,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Ifood/Alimentação','Almoço caso vó',27.92,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber freela',28.00,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber freela',13.40,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber casa mike',10.71,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Diversão','Vinho',45.88,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber casa vó',15.03,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber casa vó',7.85,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Cosméticos','Oxidante',26.70,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Ifood/Alimentação','Almoço vó',13.98,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Transporte','Onibus',5.00,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Pessoal/Imprevistos','Areia Noah',37.98,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Pessoal/Imprevistos','Picole',12.75,'Crédito','Nubank','','2026-01-14','2026-01-14','Concluído','janeiro',2026));
        data.push(s('Cabelo (fixo)','Tratamento',230.75,'Crédito','Will','3 de 3','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Assinaturas (fixo)','Amazon prime',13.90,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Cosméticos','Bepantol Derma',14.95,'Crédito','Will','2 de 2','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Cabelo (fixo)','Omega 3',53.45,'Crédito','Will','2 de 2','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Investimentos','Airfry',62.25,'Crédito','Will','1 de 4','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Investimentos','Itens casa',64.63,'Crédito','Will','1 de 2','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Pessoal/Imprevistos','Relogio Mike',50.59,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Cabelo (fixo)','Reveledor ox',13.99,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber Freela',13.30,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber Freela',12.78,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Pessoal/Imprevistos','Lojas rede',68.85,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber unha',7.03,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber niver Michel',28.00,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber niver Michel',21.93,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Transporte','Uber Freela',14.44,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Transporte','Gravata',6.61,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Transporte','Cabo TV',13.46,'Crédito','Will','','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Cabelo (fixo)','Produtos',37.80,'Crédito','Will','1 de 3','2026-01-20','2026-01-20','Concluído','janeiro',2026));
        data.push(s('Unha (fixo)','Manutenção',115.00,'PIX','','','2026-01-21','2026-01-21','Concluído','janeiro',2026));
        // === FEVEREIRO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-02-07','','Atrasado','fevereiro',2026));
        data.push(s('Iphone','Iphone',300.00,'PIX','','','2026-02-10','','Atrasado','fevereiro',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-02-10','','Atrasado','fevereiro',2026));
        data.push(s('Unha (fixo)','Manutenção',115.00,'PIX','','','2026-02-11','','Atrasado','fevereiro',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Assinaturas (fixo)','Google one',9.99,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Cabelo (fixo)','Shampoo tratamento',42.97,'Crédito','Inter','3 de 3','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Cosméticos','Oleo e creme cabelo',13.26,'Crédito','Inter','3 de 3','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Cosméticos','Body splash',30.57,'Crédito','Inter','3 de 3','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Farmácia','Absorvente, desodorante, noah',65.62,'Crédito','Inter','2 de 2','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Cabelo (fixo)','Vitamina semente de abobora',53.98,'Crédito','Inter','2 de 2','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Cosméticos','Sabonete rosto principia',21.17,'Crédito','Inter','2 de 2','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Almoço casa mae',6.29,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Almoço casa mae',6.39,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Delegacia',24.74,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Delegacia',20.48,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Freela',17.18,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Freela',30.50,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','uber Tratamento',9.90,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','uber Tratamento',9.39,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Pessoal/Imprevistos','Fralda Camila',75.79,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Pessoal/Imprevistos','Presente vó/Gabi',41.05,'Crédito','Inter','1 de 4','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Pessoal/Imprevistos','Fralda Camila',75.79,'Crédito','Inter','','2026-02-12','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber freela',14.23,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber freela',40.96,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber unha',7.95,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber unha',5.82,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Farmácia','Remedio colica',22.87,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Pessoal/Imprevistos','Unha e sobrancelha',105.00,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber unha',6.16,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber freela',23.22,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber freela',29.80,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber casa mae',5.95,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber casa mae',9.46,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber roupa wandinha',5.75,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Transporte','Uber cha de casa nova',7.95,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Pessoal/Imprevistos','Sache noah',14.39,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Pessoal/Imprevistos','Corretivo Cecilia',15.99,'Crédito','Nubank','','2026-02-14','','Atrasado','fevereiro',2026));
        data.push(s('Cabelo (fixo)','Tratamento',489.25,'Crédito','Cartão mike','1 de 4','2026-02-15','','Atrasado','fevereiro',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-02-20','','Previsto','fevereiro',2026));
        data.push(s('Investimentos','Airfry',62.25,'Crédito','Will','2 de 4','2026-02-20','','Previsto','fevereiro',2026));
        data.push(s('Investimentos','Itens casa',64.63,'Crédito','Will','2 de 2','2026-02-20','','Previsto','fevereiro',2026));
        data.push(s('Cabelo (fixo)','Produtos',37.80,'Crédito','Will','2 de 3','2026-02-20','','Previsto','fevereiro',2026));
        data.push(s('Roupas/sapatos','Academia',40.57,'Crédito','Will','1 de 4','2026-02-20','','Previsto','fevereiro',2026));
        data.push(s('Transporte','Uber evento pratique',17.80,'PIX','','','2026-02-02','2026-02-02','Concluído','fevereiro',2026));

        // === MARÇO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-03-07','','Previsto','março',2026));
        data.push(s('Iphone','Iphone',300.00,'PIX','','','2026-03-10','','Previsto','março',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-03-10','','Previsto','março',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-03-12','','Previsto','março',2026));
        data.push(s('Assinaturas (fixo)','Google one',9.99,'Crédito','Inter','','2026-03-12','','Previsto','março',2026));
        data.push(s('Pessoal/Imprevistos','Presente vó/Gabi',41.05,'Crédito','Inter','2 de 4','2026-03-12','','Previsto','março',2026));
        data.push(s('Cabelo (fixo)','Tratamento',489.25,'Crédito','Cartão mike','2 de 4','2026-03-15','','Previsto','março',2026));
        data.push(s('Unha (fixo)','Manutenção',130.00,'PIX','','','2026-03-18','','Previsto','março',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-03-20','','Previsto','março',2026));
        data.push(s('Investimentos','Airfry',62.25,'Crédito','Will','3 de 4','2026-03-20','','Previsto','março',2026));
        data.push(s('Cabelo (fixo)','Produtos',37.80,'Crédito','Will','3 de 3','2026-03-20','','Previsto','março',2026));
        data.push(s('Roupas/sapatos','Academia',40.57,'Crédito','Will','2 de 4','2026-03-20','','Previsto','março',2026));

        // === ABRIL 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-04-07','','Previsto','abril',2026));
        data.push(s('Iphone','Iphone',400.00,'PIX','','','2026-04-10','','Previsto','abril',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-04-10','','Previsto','abril',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-04-12','','Previsto','abril',2026));
        data.push(s('Assinaturas (fixo)','Google one',9.99,'Crédito','Inter','','2026-04-12','','Previsto','abril',2026));
        data.push(s('Pessoal/Imprevistos','Presente vó/Gabi',41.05,'Crédito','Inter','3 de 4','2026-04-12','','Previsto','abril',2026));
        data.push(s('Cabelo (fixo)','Tratamento',489.25,'Crédito','Cartão mike','3 de 4','2026-04-15','','Previsto','abril',2026));
        data.push(s('Unha (fixo)','Manutenção',130.00,'PIX','','','2026-04-18','','Previsto','abril',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-04-20','','Previsto','abril',2026));
        data.push(s('Investimentos','Airfry',62.25,'Crédito','Will','4 de 4','2026-04-20','','Previsto','abril',2026));
        data.push(s('Roupas/sapatos','Academia',40.57,'Crédito','Will','3 de 4','2026-04-20','','Previsto','abril',2026));

        // === MAIO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-05-07','','Previsto','maio',2026));
        data.push(s('Iphone','Iphone',400.00,'PIX','','','2026-05-10','','Previsto','maio',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-05-10','','Previsto','maio',2026));
        data.push(s('Assinaturas (fixo)','Google One',9.99,'Crédito','Inter','','2026-05-12','','Previsto','maio',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-05-12','','Previsto','maio',2026));
        data.push(s('Pessoal/Imprevistos','Presente vó/Gabi',41.05,'Crédito','Inter','4 de 4','2026-05-12','','Previsto','maio',2026));
        data.push(s('Cabelo (fixo)','Tratamento',489.25,'Crédito','Cartão mike','4 de 4','2026-05-15','','Previsto','maio',2026));
        data.push(s('Unha (fixo)','Plano de saude',130.00,'PIX','','','2026-05-18','','Previsto','maio',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-05-20','','Previsto','maio',2026));
        data.push(s('Roupas/sapatos','Academia',40.57,'Crédito','Will','4 de 4','2026-05-20','','Previsto','maio',2026));

        // === JUNHO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-06-07','','Previsto','junho',2026));
        data.push(s('Iphone','Iphone',400.00,'PIX','','','2026-06-10','','Previsto','junho',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-06-10','','Previsto','junho',2026));
        data.push(s('Assinaturas (fixo)','Google One',9.99,'Crédito','Inter','','2026-06-12','','Previsto','junho',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-06-12','','Previsto','junho',2026));
        data.push(s('Unha (fixo)','Plano de saude',130.00,'PIX','','','2026-06-18','','Previsto','junho',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-06-20','','Previsto','junho',2026));

        // === JULHO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-07-07','','Previsto','julho',2026));
        data.push(s('Iphone','Iphone',400.00,'PIX','','','2026-07-10','','Previsto','julho',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-07-10','','Previsto','julho',2026));
        data.push(s('Assinaturas (fixo)','Google One',9.99,'Crédito','Inter','','2026-07-12','','Previsto','julho',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-07-12','','Previsto','julho',2026));
        data.push(s('Unha (fixo)','Plano de saude',130.00,'PIX','','','2026-07-18','','Previsto','julho',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-07-20','','Previsto','julho',2026));

        // === AGOSTO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-08-07','','Previsto','agosto',2026));
        data.push(s('Iphone','Iphone',400.00,'PIX','','','2026-08-10','','Previsto','agosto',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-08-10','','Previsto','agosto',2026));
        data.push(s('Assinaturas (fixo)','Google One',9.99,'Crédito','Inter','','2026-08-12','','Previsto','agosto',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-08-12','','Previsto','agosto',2026));
        data.push(s('Unha (fixo)','Plano de saude',130.00,'PIX','','','2026-08-18','','Previsto','agosto',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-08-20','','Previsto','agosto',2026));

        // === SETEMBRO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-09-07','','Previsto','setembro',2026));
        data.push(s('Iphone','Iphone',400.00,'PIX','','','2026-09-10','','Previsto','setembro',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-09-10','','Previsto','setembro',2026));
        data.push(s('Assinaturas (fixo)','Google One',9.99,'Crédito','Inter','','2026-09-12','','Previsto','setembro',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-09-12','','Previsto','setembro',2026));
        data.push(s('Unha (fixo)','Plano de saude',130.00,'PIX','','','2026-09-18','','Previsto','setembro',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-09-20','','Previsto','setembro',2026));

        // === OUTUBRO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-10-07','','Previsto','outubro',2026));
        data.push(s('Iphone','Iphone',200.00,'PIX','','','2026-10-10','','Previsto','outubro',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-10-10','','Previsto','outubro',2026));
        data.push(s('Assinaturas (fixo)','Google One',9.99,'Crédito','Inter','','2026-10-12','','Previsto','outubro',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-10-12','','Previsto','outubro',2026));
        data.push(s('Unha (fixo)','Plano de saude',130.00,'PIX','','','2026-10-18','','Previsto','outubro',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-10-20','','Previsto','outubro',2026));

        // === NOVEMBRO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-11-07','','Previsto','novembro',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-11-10','','Previsto','novembro',2026));
        data.push(s('Assinaturas (fixo)','Google One',9.99,'Crédito','Inter','','2026-11-12','','Previsto','novembro',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-11-12','','Previsto','novembro',2026));
        data.push(s('Unha (fixo)','Plano de saude',130.00,'PIX','','','2026-11-18','','Previsto','novembro',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-11-20','','Previsto','novembro',2026));

        // === DEZEMBRO 2026 ===
        data.push(s('Fixo','Plano de saude',240.00,'PIX','','','2026-12-07','','Previsto','dezembro',2026));
        data.push(s('Contas casa','Fixo',2000.00,'PIX','','','2026-12-10','','Previsto','dezembro',2026));
        data.push(s('Assinaturas (fixo)','Google One',9.99,'Crédito','Inter','','2026-12-12','','Previsto','dezembro',2026));
        data.push(s('Fixo','Celular',38.99,'Crédito','Inter','','2026-12-12','','Previsto','dezembro',2026));
        data.push(s('Unha (fixo)','Plano de saude',130.00,'PIX','','','2026-12-18','','Previsto','dezembro',2026));
        data.push(s('Assinaturas (fixo)','iCloud',19.90,'Crédito','Will','','2026-12-20','','Previsto','dezembro',2026));

        return data;
    }

    return { importarDadosPlanilha: importarDadosPlanilha };
})();
