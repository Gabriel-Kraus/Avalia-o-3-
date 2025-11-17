<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Sistema de Vendas - Tema GitHub</title>
  <style>
    /* --- Paleta inspirada no GitHub (versão escura) --- */
    :root{
      --bg: #0d1117;              /* fundo */
      --panel: #161b22;           /* painéis */
      --muted: #8b949e;           /* texto secundário */
      --text: #c9d1d9;            /* texto principal */
      --accent: #58a6ff;          /* azul GitHub */
      --success: #2ea043;         /* sucesso */
      --danger: #f85149;          /* erro */
      --glass: rgba(255,255,255,0.03);
      --radius: 12px;
      --radius-sm: 8px;
      --card-padding: 18px;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
    }

    /* Reset simples */
    *{box-sizing:border-box}
    html,body{height:100%;margin:0;background:var(--bg);color:var(--text);}

    /* App layout */
    .app{
      min-height:100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      padding:28px;
    }

    .shell{
      width:1200px;
      max-width:98vw;
      min-height:720px;
      background:linear-gradient(180deg, rgba(255,255,255,0.02), transparent 40%), var(--panel);
      border-radius:18px;
      box-shadow:0 8px 30px rgba(2,6,23,0.6);
      overflow:hidden;
      display:grid;
      grid-template-columns:260px 1fr;
    }

    /* Sidebar */
    .sidebar{
      padding:22px;
      background:linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.015));
      border-right:1px solid rgba(255,255,255,0.02);
      display:flex;
      flex-direction:column;
      gap:18px;
    }

    .brand{
      display:flex;align-items:center;gap:12px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.02);
    }
    .logo{
      width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,var(--accent),#2ea043);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--panel);font-size:20px;box-shadow:0 6px 18px rgba(0,0,0,0.4);
    }
    .brand h1{font-size:16px;margin:0}
    .brand p{font-size:12px;margin:0;color:var(--muted)}

    .nav{display:flex;flex-direction:column;gap:8px;margin-top:8px}
    .nav button{background:transparent;border:0;padding:10px 12px;border-radius:8px;color:var(--text);text-align:left;display:flex;gap:10px;align-items:center;cursor:pointer}
    .nav button:hover{background:var(--glass)}
    .nav button.active{background:linear-gradient(90deg, rgba(88,166,255,0.10), rgba(46,160,67,0.04));border-left:4px solid var(--accent);padding-left:8px}

    .content{padding:28px;display:flex;flex-direction:column;gap:18px}

    /* Top bar */
    .topbar{display:flex;justify-content:space-between;align-items:center}
    .search{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,0.02);padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.02)}
    .search input{background:transparent;border:0;outline:none;color:var(--text);width:320px}

    /* Cards and panels */
    .panel{background:linear-gradient(180deg, rgba(255,255,255,0.012), transparent);border-radius:var(--radius);padding:var(--card-padding);box-shadow:inset 0 1px 0 rgba(255,255,255,0.02)}

    /* Forms */
    form{display:flex;flex-direction:column;gap:12px}
    label{font-size:13px;color:var(--muted)}
    input[type=text], input[type=number], input[type=email], select, textarea{
      padding:10px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.03);background:transparent;color:var(--text);outline:none;font-size:14px}
    .row{display:flex;gap:12px}
    .row .col{flex:1}

    .btn{display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border-radius:10px;border:0;cursor:pointer;font-weight:600}
    .btn-primary{background:var(--accent);color:#07243a}
    .btn-ghost{background:transparent;border:1px solid rgba(255,255,255,0.03);color:var(--text)}

    /* Tables */
    table{width:100%;border-collapse:collapse;font-size:14px}
    th,td{padding:10px 12px;text-align:left;border-bottom:1px dashed rgba(255,255,255,0.02);color:var(--text)}
    th{color:var(--muted);font-size:13px}

    /* Login screen */
    .login-wrap{display:grid;grid-template-columns:1fr 420px;gap:24px;align-items:center;height:100%}
    .login-hero{padding:28px}
    .login-card{padding:24px;border-radius:14px;background:linear-gradient(180deg, rgba(255,255,255,0.02), transparent)}

    /* Responsive */
    @media (max-width:980px){
      .shell{grid-template-columns:1fr}
      .sidebar{display:none}
    }

    /* small helpers */
    .muted{color:var(--muted)}
    .flex{display:flex;gap:8px;align-items:center}
    .spacer{flex:1}
    .pill{font-size:12px;padding:6px 10px;border-radius:999px;background:rgba(255,255,255,0.02)}

  </style>
</head>
<body>
  <div class="app">
    <div class="shell" id="app-shell">

      <!-- SIDEBAR -->
      <aside class="sidebar" id="sidebar">
        <div class="brand">
          <div class="logo">EE</div>
          <div>
            <h1>ElectroEmpório</h1>
            <p class="muted">Venda de equipamentos eletrônicos</p>
          </div>
        </div>

        <nav class="nav" id="nav">
          <button data-screen="dashboard" class="active">🏠 Dashboard</button>
          <button data-screen="products">📦 Produtos</button>
          <button data-screen="clients">👥 Clientes</button>
          <button data-screen="reports">📈 Relatórios</button>
          <div style="flex:1"></div>
          <button id="logoutBtn">🔒 Sair</button>
        </nav>

      </aside>

      <!-- CONTENT -->
      <main class="content">

        <!-- TOP BAR -->
        <div class="topbar">
          <div class="flex">
            <div class="pill">Modo: Demo</div>
            <div class="search">
              <span>🔎</span>
              <input id="globalSearch" placeholder="Pesquisar produtos, clientes..." />
            </div>
          </div>
          <div class="flex">
            <div class="muted">Usuário: <strong>admin@ee.com</strong></div>
          </div>
        </div>

        <!-- DYNAMIC SCREEN AREA -->
        <div id="screenArea" class="panel" style="min-height:520px">
          <!-- initial content injected by JS -->
        </div>

      </main>

    </div>
  </div>

  <script>
    /****************************************************************
     * SPA em um arquivo: 5 telas (login, dashboard, produtos, clientes, relatórios)
     * Tudo em memória — perfeito para abrir diretamente no VS Code (Ctrl+Click no arquivo)
     * Instruções: abrir este arquivo no browser (ou via Live Server) e testar.
     ****************************************************************/

    // Dados em memória
    const DB = {
      products: [
        { id:1, sku:'EE-1001', name:'Roteador Dual-Band AC1200', price:199.9, stock:24, category:'Redes' },
        { id:2, sku:'EE-1002', name:'SSD NVMe 1TB', price:499.0, stock:12, category:'Armazenamento' }
      ],
      clients: [
        { id:1, name:'João Silva', email:'joao@example.com', phone:'(11) 99999-0001' },
        { id:2, name:'Mariana Costa', email:'mariana@example.com', phone:'(21) 98888-1111' }
      ],
      session: { loggedIn: false }
    };

    // Utils
    const $ = sel => document.querySelector(sel);
    const $$ = sel => document.querySelectorAll(sel);
    let screen = 'login';

    // Simple router
    function showScreen(name){
      screen = name;
      // update nav active
      $$('#nav button').forEach(b=> b.classList.toggle('active', b.dataset.screen===name));
      render();
    }

    // Render functions for each screen
    function render(){
      const area = $('#screenArea');
      if(!DB.session.loggedIn && screen !== 'login'){
        screen = 'login';
      }

      if(screen === 'login'){
        area.innerHTML = loginHTML();
        attachLogin();
        return;
      }

      if(screen === 'dashboard'){
        area.innerHTML = dashboardHTML();
        attachDashboard();
        return;
      }

      if(screen === 'products'){
        area.innerHTML = productsHTML();
        attachProducts();
        return;
      }

      if(screen === 'clients'){
        area.innerHTML = clientsHTML();
        attachClients();
        return;
      }

      if(screen === 'reports'){
        area.innerHTML = reportsHTML();
        attachReports();
        return;
      }
    }

    // --- HTML templates ---
    function loginHTML(){
      return `
        <div class="login-wrap">
          <div class="login-hero">
            <h2 style="margin-top:0">Bem-vindo ao ElectroEmpório</h2>
            <p class="muted">Sistema administrativo para gerenciamento de produtos, clientes e relatórios.</p>

            <div style="height:18px"></div>
            <div class="panel login-card">
              <h3 style="margin:0 0 6px 0">Demonstração</h3>
              <p class="muted" style="margin:0 0 12px 0">Use: <strong>admin@ee.com</strong> / senha: <strong>demo123</strong></p>
              <ul class="muted" style="margin:6px 0 0 16px">
                <li>Design inspirado no GitHub (escuro, limpo)</li>
                <li>Layouts harmônicos, fontes legíveis</li>
                <li>Minimalista e consistente</li>
              </ul>
              <div style="height:10px"></div>
              <form id="loginForm">
                <label>Email</label>
                <input id="loginEmail" type="email" value="admin@ee.com">
                <label>Senha</label>
                <input id="loginPass" type="password" value="demo123">
                <div style="display:flex;gap:8px;align-items:center;margin-top:8px">
                  <button class="btn btn-primary">Entrar</button>
                  <button type="button" id="guestBtn" class="btn btn-ghost">Entrar como Convidado</button>
                </div>
              </form>
            </div>

          </div>

          <div style="display:flex;align-items:center;justify-content:center;padding:12px">
            <div style="max-width:420px;text-align:center;color:var(--muted)">
              <h3 style="margin:0 0 6px 0">ElectroEmpório</h3>
              <p>Gerencie seu estoque e sua base de clientes com um sistema simples, rápido e esteticamente agradável.</p>
              <div style="height:8px"></div>
              <small class="muted">Abra este arquivo no VS Code e use Live Server para testar localmente.</small>
            </div>
          </div>
        </div>
      `;
    }

    function dashboardHTML(){
      const totalProducts = DB.products.length;
      const totalClients = DB.clients.length;
      const lowStock = DB.products.filter(p=>p.stock <= 10).length;
      return `
        <div>
          <div style="display:flex;gap:16px;align-items:stretch">
            <div class="panel" style="flex:1">
              <h3 style="margin:0 0 8px 0">Resumo</h3>
              <div style="display:flex;gap:12px;margin-top:8px">
                <div style="flex:1" class="panel">
                  <div class="muted">Produtos cadastrados</div>
                  <div style="font-size:28px;font-weight:700">${totalProducts}</div>
                </div>
                <div style="flex:1" class="panel">
                  <div class="muted">Clientes</div>
                  <div style="font-size:28px;font-weight:700">${totalClients}</div>
                </div>
                <div style="flex:1" class="panel">
                  <div class="muted">Itens com baixo estoque (&le;10)</div>
                  <div style="font-size:28px;font-weight:700;color:var(--danger)">${lowStock}</div>
                </div>
              </div>
            </div>

            <div class="panel" style="width:360px">
              <h3 style="margin:0 0 8px 0">Ações rápidas</h3>
              <div style="display:flex;flex-direction:column;gap:8px">
                <button class="btn btn-primary" onclick="showScreen('products')">Novo produto</button>
                <button class="btn btn-ghost" onclick="showScreen('clients')">Novo cliente</button>
                <button class="btn btn-ghost" onclick="showScreen('reports')">Abrir Relatórios</button>
              </div>
            </div>
          </div>

          <div style="height:18px"></div>
          <div class="panel">
            <h3 style="margin:0 0 8px 0">Últimos produtos</h3>
            <table>
              <thead><tr><th>SKU</th><th>Nome</th><th>Categoria</th><th>Preço</th><th>Estoque</th></tr></thead>
              <tbody>
                ${DB.products.slice(0,6).map(p=>`<tr><td>${p.sku}</td><td>${p.name}</td><td>${p.category}</td><td>R$ ${p.price.toFixed(2)}</td><td>${p.stock}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function productsHTML(){
      return `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <h2 style="margin:0">Cadastro de Produtos</h2>
            <div class="flex">
              <input id="prodFilter" placeholder="Filtrar por nome ou SKU" style="padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.03);background:transparent;color:var(--text)">
              <button class="btn btn-primary" id="newProductBtn">+ Novo</button>
            </div>
          </div>

          <div style="height:12px"></div>

          <div id="productList" class="panel"></div>

          <div style="height:12px"></div>

          <div id="productFormWrap"></div>
        </div>
      `;
    }

    function clientsHTML(){
      return `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <h2 style="margin:0">Cadastro de Clientes</h2>
            <div class="flex">
              <input id="clientFilter" placeholder="Filtrar por nome ou email" style="padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.03);background:transparent;color:var(--text)">
              <button class="btn btn-primary" id="newClientBtn">+ Novo</button>
            </div>
          </div>

          <div style="height:12px"></div>

          <div id="clientList" class="panel"></div>

          <div style="height:12px"></div>

          <div id="clientFormWrap"></div>
        </div>
      `;
    }

    function reportsHTML(){
      // simple options for reports
      return `
        <div>
          <div style="display:flex;gap:12px;align-items:center;justify-content:space-between">
            <h2 style="margin:0">Relatórios</h2>
            <div class="flex">
              <select id="reportType">
                <option value="products">Produtos</option>
                <option value="clients">Clientes</option>
              </select>
              <button id="generateReport" class="btn btn-primary">Gerar</button>
              <button id="exportCSV" class="btn btn-ghost">Exportar CSV</button>
            </div>
          </div>

          <div style="height:12px"></div>
          <div id="reportArea" class="panel"></div>
        </div>
      `;
    }

    // --- attach handlers ---
    function attachLogin(){
      const form = document.getElementById('loginForm');
      form.addEventListener('submit', e=>{e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPass').value;
        if(email==='admin@ee.com' && pass==='demo123'){
          DB.session.loggedIn = true;
          showScreen('dashboard');
        } else {
          alert('Credenciais inválidas — use admin@ee.com / demo123 para demo.');
        }
      });
      document.getElementById('guestBtn').addEventListener('click', ()=>{DB.session.loggedIn = true; showScreen('dashboard')});
    }

    function attachDashboard(){
      // nothing extra for now
    }

    function attachProducts(){
      renderProductList();
      $('#newProductBtn').onclick = ()=> renderProductForm();
      $('#prodFilter').addEventListener('input', ()=> renderProductList($('#prodFilter').value));
    }

    function renderProductList(filter=''){
      const wrap = $('#productList');
      const items = DB.products.filter(p=> (p.name+p.sku).toLowerCase().includes(filter.toLowerCase()));
      if(items.length===0) wrap.innerHTML = '<div class="muted">Nenhum produto encontrado.</div>';
      else{
        wrap.innerHTML = `
          <table>
            <thead><tr><th>SKU</th><th>Nome</th><th>Categoria</th><th>Preço</th><th>Estoque</th><th></th></tr></thead>
            <tbody>
              ${items.map(p=>`<tr>
                <td>${p.sku}</td>
                <td>${p.name}</td>
                <td>${p.category}</td>
                <td>R$ ${p.price.toFixed(2)}</td>
                <td>${p.stock}</td>
                <td><button class="btn btn-ghost" onclick="editProduct(${p.id})">Editar</button> <button class="btn" style="background:var(--danger);color:#fff" onclick="deleteProduct(${p.id})">Remover</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        `;
      }
    }

    window.editProduct = function(id){
      const p = DB.products.find(x=>x.id===id);
      renderProductForm(p);
    }
    window.deleteProduct = function(id){
      if(!confirm('Remover este produto?')) return;
      DB.products = DB.products.filter(x=>x.id!==id);
      renderProductList();
    }

    function renderProductForm(p=null){
      const wrap = $('#productFormWrap');
      const edit = p ? true : false;
      wrap.innerHTML = `
        <div class="panel">
          <h3 style="margin:0 0 8px 0">${edit? 'Editar Produto':'Novo Produto'}</h3>
          <form id="productForm">
            <div class="row">
              <div class="col"><label>SKU</label><input id="sku" type="text" value="${p? p.sku:''}" required /></div>
              <div class="col"><label>Nome</label><input id="name" type="text" value="${p? p.name:''}" required /></div>
            </div>
            <div class="row">
              <div class="col"><label>Categoria</label><input id="category" type="text" value="${p? p.category:''}" required /></div>
              <div class="col"><label>Preço (R$)</label><input id="price" type="number" step="0.01" value="${p? p.price:''}" required /></div>
            </div>
            <div class="row">
              <div class="col"><label>Estoque</label><input id="stock" type="number" value="${p? p.stock:0}" required /></div>
              <div class="col"></div>
            </div>
            <div style="display:flex;gap:8px;margin-top:8px">
              <button class="btn btn-primary">${edit? 'Salvar':'Adicionar'}</button>
              <button type="button" id="cancelProd" class="btn btn-ghost">Cancelar</button>
            </div>
          </form>
        </div>
      `;

      document.getElementById('cancelProd').onclick = ()=>{wrap.innerHTML='';}
      document.getElementById('productForm').onsubmit = (e)=>{
        e.preventDefault();
        const data = {
          sku: $('#sku').value.trim(),
          name: $('#name').value.trim(),
          category: $('#category').value.trim(),
          price: parseFloat($('#price').value)||0,
          stock: parseInt($('#stock').value)||0
        };
        if(edit){
          Object.assign(p, data);
        } else {
          data.id = Date.now();
          DB.products.unshift(data);
        }
        renderProductList();
        wrap.innerHTML = '';
      }
    }

    // Clients
    function attachClients(){
      renderClientList();
      $('#newClientBtn').onclick = ()=> renderClientForm();
      $('#clientFilter').addEventListener('input', ()=> renderClientList($('#clientFilter').value));
    }
    function renderClientList(filter=''){
      const wrap = $('#clientList');
      const items = DB.clients.filter(c=> (c.name+c.email).toLowerCase().includes(filter.toLowerCase()));
      if(items.length===0) wrap.innerHTML = '<div class="muted">Nenhum cliente encontrado.</div>';
      else{
        wrap.innerHTML = `
          <table>
            <thead><tr><th>Nome</th><th>Email</th><th>Telefone</th><th></th></tr></thead>
            <tbody>
              ${items.map(c=>`<tr>
                <td>${c.name}</td>
                <td>${c.email}</td>
                <td>${c.phone}</td>
                <td><button class="btn btn-ghost" onclick="editClient(${c.id})">Editar</button> <button class="btn" style="background:var(--danger);color:#fff" onclick="deleteClient(${c.id})">Remover</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        `;
      }
    }

    window.editClient = function(id){
      const c = DB.clients.find(x=>x.id===id);
      renderClientForm(c);
    }
    window.deleteClient = function(id){
      if(!confirm('Remover este cliente?')) return;
      DB.clients = DB.clients.filter(x=>x.id!==id);
      renderClientList();
    }

    function renderClientForm(c=null){
      const wrap = $('#clientFormWrap');
      const edit = c ? true : false;
      wrap.innerHTML = `
        <div class="panel">
          <h3 style="margin:0 0 8px 0">${edit? 'Editar Cliente':'Novo Cliente'}</h3>
          <form id="clientForm">
            <div class="row">
              <div class="col"><label>Nome</label><input id="c_name" type="text" value="${c? c.name:''}" required /></div>
              <div class="col"><label>Email</label><input id="c_email" type="email" value="${c? c.email:''}" required /></div>
            </div>
            <div class="row">
              <div class="col"><label>Telefone</label><input id="c_phone" type="text" value="${c? c.phone:''}" /></div>
              <div class="col"></div>
            </div>
            <div style="display:flex;gap:8px;margin-top:8px">
              <button class="btn btn-primary">${edit? 'Salvar':'Adicionar'}</button>
              <button type="button" id="cancelClient" class="btn btn-ghost">Cancelar</button>
            </div>
          </form>
        </div>
      `;

      document.getElementById('cancelClient').onclick = ()=>{wrap.innerHTML='';}
      document.getElementById('clientForm').onsubmit = (e)=>{
        e.preventDefault();
        const data = { name: $('#c_name').value.trim(), email: $('#c_email').value.trim(), phone: $('#c_phone').value.trim() };
        if(edit){ Object.assign(c,data); } else { data.id = Date.now(); DB.clients.unshift(data); }
        renderClientList(); wrap.innerHTML='';
      }
    }

    // Reports
    function attachReports(){
      $('#generateReport').onclick = ()=> generateReport($('#reportType').value);
      $('#exportCSV').onclick = ()=> exportCSV($('#reportType').value);
      generateReport($('#reportType').value);
    }

    function generateReport(type){
      const area = $('#reportArea');
      if(type==='products'){
        area.innerHTML = `
          <h3 style="margin:0 0 8px 0">Produtos (${DB.products.length})</h3>
          <table>
            <thead><tr><th>SKU</th><th>Nome</th><th>Categoria</th><th>Preço</th><th>Estoque</th></tr></thead>
            <tbody>${DB.products.map(p=>`<tr><td>${p.sku}</td><td>${p.name}</td><td>${p.category}</td><td>R$ ${p.price.toFixed(2)}</td><td>${p.stock}</td></tr>`).join('')}</tbody>
          </table>
        `;
      } else {
        area.innerHTML = `
          <h3 style="margin:0 0 8px 0">Clientes (${DB.clients.length})</h3>
          <table>
            <thead><tr><th>Nome</th><th>Email</th><th>Telefone</th></tr></thead>
            <tbody>${DB.clients.map(c=>`<tr><td>${c.name}</td><td>${c.email}</td><td>${c.phone}</td></tr>`).join('')}</tbody>
          </table>
        `;
      }
    }

    function exportCSV(type){
      let csv = '';
      if(type==='products'){
        csv += 'SKU,Nome,Categoria,Preco,Estoque\n';
        csv += DB.products.map(p=>`${escapeCSV(p.sku)},${escapeCSV(p.name)},${escapeCSV(p.category)},${p.price},${p.stock}`).join('\n');
      } else {
        csv += 'Nome,Email,Telefone\n';
        csv += DB.clients.map(c=>`${escapeCSV(c.name)},${escapeCSV(c.email)},${escapeCSV(c.phone)}`).join('\n');
      }
      const blob = new Blob([csv],{type:'text/csv'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `relatorio_${type}_${(new Date()).toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }
    function escapeCSV(v){ return '"'+String(v).replace(/"/g,'""')+'"'; }

    // Global handlers
    document.getElementById('nav').addEventListener('click', e=>{
      const btn = e.target.closest('button');
      if(!btn) return;
      const s = btn.dataset.screen;
      if(s) showScreen(s);
      if(btn.id === 'logoutBtn'){
        DB.session.loggedIn = false; showScreen('login');
      }
    });

    // Global search quick behavior
    $('#globalSearch').addEventListener('keydown', e=>{
      if(e.key==='Enter'){
        const q = e.target.value.trim();
        if(q.length===0) return;
        // simple heuristic: if contains @ -> clients; if contains letters -> products
        if(q.includes('@')){ showScreen('clients'); setTimeout(()=>{ $('#clientFilter').value=q; $('#clientFilter').dispatchEvent(new Event('input')) },100); }
        else { showScreen('products'); setTimeout(()=>{ $('#prodFilter').value=q; $('#prodFilter').dispatchEvent(new Event('input')) },100); }
      }
    });

    // init app
    // start on login
    render();

    // expose showScreen to global
    window.showScreen = function(name){ showScreen(name); }

  </script>
</body>
</html>
