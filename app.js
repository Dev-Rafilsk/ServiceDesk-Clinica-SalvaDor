(() => {
  'use strict';

  const CONFIG = {
    adminPin: 'rafilsk2026', 
    maxLoginAttempts: 5,
    lockoutSeconds: 30,

    sectors: [
      'Administração',
      'Autorização',
      'Consultórios',
      'Coordenação',
      'Enfermagem Térreo',
      'Enfermagem 1º Andar',
      'Enfermagem Ala Nova',
      'Faturamento / Convênios',
      'Farmácia / Almoxarifado',
      'Lauro de Freitas',
      'Recursos Humanos / RH',
      'Recepção Principal',
      'Recepção Ala Nova',
      'TI / Infraestrutura'
    ],

    categories: [
      'Sistema Prontuário / Agenda',
      'Computador / Tablets / Software',
      'Impressora / Etiquetas / Scanner',
      'Internet / Wi-Fi / Rede',
      'Telefonia / Ramal / WhatsApp',
      'Acesso / Senhas / E-mail',
      'Infraestrutura / Elétrica'
    ],

    quickReplies: [
      { label: 'Cache Klingo limpo', text: 'Cache e sessão do sistema Klingo reiniciados na estação. Funcionamento normalizado.' },
      { label: 'Sistema reiniciado', text: 'Estação reiniciada e testes de inicialização do sistema concluídos com sucesso.' },
      { label: 'Tablets atualizados', text: 'Aplicativos e sistema operacional dos tablets atualizados para a versão mais recente.' },
      { label: 'Impressora/Fila limpa', text: 'Fila de impressão limpa, spooler reiniciado e teste de impressão aprovado.' },
      { label: 'Senha/Acesso liberado', text: 'Credenciais redefinidas e permissões de acesso aplicadas conforme solicitado.' },
      { label: 'Rede/Wi-Fi restabelecido', text: 'Conectividade de rede/Wi-Fi verificada e restabelecida na estação.' },
      { label: 'Atendimento remoto OK', text: 'Atendimento remoto realizado e funcionamento validado junto ao colaborador.' },
      { label: 'Aguardando peça/terceiro', text: 'Diagnóstico concluído. Chamado encaminhado ao fornecedor parceiro para reparo físico.' }
    ]
  };

  const KEYS = {
    tickets: 'csd_ti_tickets_v2',
    myProtocols: 'csd_my_session_protocols_v2',
    rememberUser: 'csd_remember_employee_v1',
    theme: 'csd_ui_theme_v1'
  };

  const INITIAL_SEED_TICKETS = [
    {
      id: '1',
      protocol: 'CSD-2026-4108',
      employeeName: 'Carla Mendes (Recepção)',
      sector: 'Recepção Principal',
      station: 'PC-REC-01',
      priority: 'Crítica',
      category: 'Sistema Prontuário / Agenda',
      summary: 'Sistema de check-in de pacientes travando ao validar guia de convênio na recepção térreo.',
      status: 'Em Atendimento',
      complexity: 'N2',
      isOutsourced: false,
      outsourcedVendor: '',
      techNotes: 'Verificando latência na consulta do banco de dados do prontuário e limpando cache local da estação.',
      createdAt: '2026-12-14T08:15:00',
      startedAt: '2026-12-14T08:25:00',
      closedAt: null
    },
    {
      id: '2',
      protocol: 'CSD-2026-4109',
      employeeName: 'Dr. Marcelo Pedrosa',
      sector: 'Consultórios Médicos',
      station: 'Consultório 03',
      priority: 'Alta',
      category: 'Impressora / Etiquetas / Scanner',
      summary: 'Impressora térmica não imprime receitas e pedidos de exames após troca de toner.',
      status: 'Terceirizado',
      complexity: 'N3',
      isOutsourced: true,
      outsourcedVendor: 'Manutenção de Impressoras',
      techNotes: 'Sensor do fusor com falha física. Chamado aberto junto à empresa parceira de outsourcing (OS #8841).',
      createdAt: '2026-12-14T09:05:00',
      startedAt: '2026-12-14T09:20:00',
      closedAt: null
    },
    {
      id: '3',
      protocol: 'CSD-2026-4110',
      employeeName: 'Enf. Patrícia Souza',
      sector: 'Triagem / Enfermagem',
      station: 'Tablet Triagem 02',
      priority: 'Média',
      category: 'Internet / Wi-Fi / Rede',
      summary: 'Sinal de Wi-Fi oscilando no corredor da triagem ao lançar sinais vitais.',
      status: 'Em Análise',
      complexity: 'N2',
      isOutsourced: false,
      outsourcedVendor: '',
      techNotes: 'Mapeando canal de interferência no Access Point do corredor B.',
      createdAt: '2026-12-14T09:42:00',
      startedAt: '2026-12-14T10:00:00',
      closedAt: null
    },
    {
      id: '4',
      protocol: 'CSD-2026-4111',
      employeeName: 'Roberto Almeida',
      sector: 'Faturamento / Convênios',
      station: 'PC-FAT-04',
      priority: 'Baixa',
      category: 'Acesso / Senhas / E-mail',
      summary: 'Solicitação de criação de e-mail institucional e acesso à pasta compartilhada de guias TISS.',
      status: 'Concluído',
      complexity: 'N1',
      isOutsourced: false,
      outsourcedVendor: '',
      techNotes: 'Conta criada no domínio @clinicasalvador e permissões de leitura/escrita aplicadas.',
      createdAt: '2026-12-13T15:20:00',
      startedAt: '2026-12-13T15:35:00',
      closedAt: '2026-12-13T16:10:00'
    },
    {
      id: '5',
      protocol: 'CSD-2026-4112',
      employeeName: 'Fernanda Lima',
      sector: 'Recepção Principal',
      station: 'Totem Senhas',
      priority: 'Alta',
      category: 'Infraestrutura / Elétrica',
      summary: 'Nobreak do balcão de atendimento apitando continuamente mesmo com energia normal.',
      status: 'Terceirizado',
      complexity: 'N3',
      isOutsourced: true,
      outsourcedVendor: 'Elétrica / Climatização',
      techNotes: 'Bateria interna do nobreak esgotada. Substituição agendada com equipe técnica externa.',
      createdAt: '2026-12-14T10:10:00',
      startedAt: '2026-12-14T10:22:00',
      closedAt: null
    }
  ];

  class TicketService {
    static _initStorage() {
      if (!localStorage.getItem(KEYS.tickets)) {
        localStorage.setItem(KEYS.tickets, JSON.stringify(INITIAL_SEED_TICKETS));
      }
    }

    static _generateProtocol() {
      const year = new Date().getFullYear();
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      return `CSD-${year}-${randomNum}`;
    }

    static async getAllTickets() {
      this._initStorage();
      try {
        const raw = localStorage.getItem(KEYS.tickets);
        const list = JSON.parse(raw || '[]');
        return Array.isArray(list)
          ? list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          : [];
      } catch (e) {
        return [];
      }
    }

    static async getTicketByProtocol(protocolCode) {
      const clean = protocolCode.trim().toUpperCase();
      const all = await this.getAllTickets();
      return all.find((t) => t.protocol.toUpperCase() === clean) || null;
    }

    static async createTicket(payload) {
      const all = await this.getAllTickets();
      let protocol = this._generateProtocol();
      while (all.some((t) => t.protocol === protocol)) {
        protocol = this._generateProtocol();
      }

      let initialComplexity = 'N1';
      if (['Sistema Prontuário / Agenda', 'Internet / Wi-Fi / Rede'].includes(payload.category)) {
        initialComplexity = 'N2';
      } else if (payload.category === 'Infraestrutura / Elétrica') {
        initialComplexity = 'N3';
      }

      const nowIso = new Date().toISOString();
      const newTicket = {
        id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        protocol,
        employeeName: payload.employeeName.trim(),
        sector: payload.sector,
        station: payload.station.trim() || 'Não informado',
        priority: payload.priority,
        category: payload.category,
        summary: payload.summary.trim(),
        status: 'Aberto',
        complexity: initialComplexity,
        isOutsourced: false,
        outsourcedVendor: '',
        techNotes: 'Chamado recebido na fila de triagem da TI. Aguardando análise técnica.',
        createdAt: nowIso,
        startedAt: null,
        closedAt: null
      };

      all.unshift(newTicket);
      localStorage.setItem(KEYS.tickets, JSON.stringify(all));
      return newTicket;
    }

    static async updateTicket(id, updates) {
      const all = await this.getAllTickets();
      const index = all.findIndex((t) => t.id === id);
      if (index === -1) throw new Error('Chamado não encontrado.');

      const current = all[index];
      const nowIso = new Date().toISOString();
      const timestamps = {};

      if (updates.status && updates.status !== 'Aberto' && !current.startedAt) {
        timestamps.startedAt = nowIso;
      }
      if (updates.status === 'Concluído' && current.status !== 'Concluído') {
        timestamps.closedAt = nowIso;
        if (!current.startedAt && !timestamps.startedAt) timestamps.startedAt = nowIso;
      } else if (updates.status && updates.status !== 'Concluído') {
        timestamps.closedAt = null;
      }

      all[index] = {
        ...current,
        ...updates,
        ...timestamps
      };

      localStorage.setItem(KEYS.tickets, JSON.stringify(all));
      return all[index];
    }
  }

  const AppUI = {
    isAdminAuthenticated: false,
    lastCreatedProtocol: null,
    loginAttempts: 0,
    loginBlockedUntil: 0,
    currentFilteredTickets: [],

    async init() {
      this.populateDynamicSelects();
      this.initTheme();
      this.loadRememberedEmployee();
      this.setDefaultPeriodDates();
      this.bindEvents();
      this.renderSessionChips();
      await this.updateLiveQueueCounters();
      this.checkUrlAdminParam();

      window.addEventListener('storage', async (e) => {
        if (e.key === KEYS.tickets) {
          await this.updateLiveQueueCounters();
          if (this.isAdminAuthenticated) {
            await this.refreshAdminDashboard();
          }
        }
      });
    },

    populateDynamicSelects() {
      const sectorOptions = CONFIG.sectors
        .map((s) => `<option value="${this.escapeHtml(s)}">${this.escapeHtml(s)}</option>`)
        .join('');

      document.getElementById('empSector').innerHTML =
        '<option value="">Selecione o local na clínica...</option>' + sectorOptions;

      document.getElementById('filterSector').innerHTML =
        '<option value="ALL">Setor: Todos</option>' + sectorOptions;

      const catOptions = CONFIG.categories
        .map((c) => `<option value="${this.escapeHtml(c)}">${this.escapeHtml(c)}</option>`)
        .join('');

      document.getElementById('empCategory').innerHTML =
        '<option value="">Selecione a categoria...</option>' + catOptions;

      document.getElementById('quickRepliesContainer').innerHTML = CONFIG.quickReplies
        .map(
          (item, idx) =>
            `<button type="button" class="quick-reply-chip" data-quick-idx="${idx}">${this.escapeHtml(item.label)}</button>`
        )
        .join('');
    },

    async updateLiveQueueCounters() {
      const all = await TicketService.getAllTickets();
      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);

      const openCount = all.filter((t) => t.status === 'Aberto').length;
      const progressCount = all.filter((t) =>
        ['Em Análise', 'Em Atendimento', 'Terceirizado'].includes(t.status)
      ).length;
      const doneTodayCount = all.filter(
        (t) => t.status === 'Concluído' && t.closedAt && new Date(t.closedAt) >= todayStart
      ).length;

      document.getElementById('liveOpenCount').textContent = openCount;
      document.getElementById('liveProgressCount').textContent = progressCount;
      document.getElementById('liveDoneTodayCount').textContent = doneTodayCount;
    },

    initTheme() {
      const savedTheme = localStorage.getItem(KEYS.theme) || 'cyber';
      this.applyTheme(savedTheme);
    },

    applyTheme(themeName) {
      document.documentElement.setAttribute('data-theme', themeName);
      localStorage.setItem(KEYS.theme, themeName);
      document.querySelectorAll('.theme-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.setTheme === themeName);
      });
    },

    showToast(message) {
      const container = document.getElementById('toastContainer');
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(6px)';
        setTimeout(() => toast.remove(), 250);
      }, 3200);
    },

    loadRememberedEmployee() {
      try {
        const saved = JSON.parse(localStorage.getItem(KEYS.rememberUser) || 'null');
        if (saved) {
          document.getElementById('empName').value = saved.employeeName || '';
          if (CONFIG.sectors.includes(saved.sector)) {
            document.getElementById('empSector').value = saved.sector;
          }
          document.getElementById('empStation').value = saved.station || '';
          document.getElementById('rememberUserCheck').checked = true;
        }
      } catch (e) {  }
    },

    saveOrClearRememberedEmployee(data) {
      const shouldRemember = document.getElementById('rememberUserCheck').checked;
      if (shouldRemember) {
        localStorage.setItem(
          KEYS.rememberUser,
          JSON.stringify({
            employeeName: data.employeeName.trim(),
            sector: data.sector,
            station: data.station.trim()
          })
        );
      } else {
        localStorage.removeItem(KEYS.rememberUser);
      }
    },

    switchEmployeeTab(tabId) {
      document.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.tab === tabId);
      });
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.classList.toggle('active', p.id === tabId);
      });
    },
    getMySessionProtocols() {
      try {
        return JSON.parse(localStorage.getItem(KEYS.myProtocols) || '[]');
      } catch (e) {
        return [];
      }
    },

    saveMySessionProtocol(protocol) {
      const list = this.getMySessionProtocols();
      if (!list.includes(protocol)) {
        list.unshift(protocol);
        localStorage.setItem(KEYS.myProtocols, JSON.stringify(list.slice(0, 8)));
      }
      this.renderSessionChips();
    },

    renderSessionChips() {
      const protocols = this.getMySessionProtocols();
      const wrapper = document.getElementById('localSessionProtocols');
      const listEl = document.getElementById('sessionChipsList');
      const badge = document.getElementById('mySavedBadge');

      if (protocols.length === 0) {
        wrapper.classList.add('hidden');
        badge.classList.add('hidden');
        return;
      }

      badge.textContent = protocols.length;
      badge.classList.remove('hidden');
      wrapper.classList.remove('hidden');

      listEl.innerHTML = protocols
        .map(
          (code) =>
            `<button type="button" class="proto-chip" data-quick-protocol="${this.escapeHtml(code)}">${this.escapeHtml(code)}</button>`
        )
        .join('');
    },

    /* ---------------- FORMULÁRIO DE ABERTURA DE CHAMADO ---------------- */
    validateTicketForm() {
      let isValid = true;
      const checks = [
        { id: 'empName', valid: (v) => v.trim().length >= 3 },
        { id: 'empSector', valid: (v) => v !== '' },
        { id: 'empCategory', valid: (v) => v !== '' },
        { id: 'empSummary', valid: (v) => v.trim().length >= 10 }
      ];

      checks.forEach(({ id, valid }) => {
        const input = document.getElementById(id);
        const group = input.closest('.form-group');
        if (!valid(input.value)) {
          group.classList.add('has-error');
          isValid = false;
        } else {
          group.classList.remove('has-error');
        }
      });

      return isValid;
    },

    async handleCreateTicket(e) {
      e.preventDefault();
      if (!this.validateTicketForm()) {
        this.showToast('Preencha todos os campos obrigatórios corretamente.');
        return;
      }

      const priority = document.querySelector('input[name="priority"]:checked')?.value || 'Média';
      const payload = {
        employeeName: document.getElementById('empName').value,
        sector: document.getElementById('empSector').value,
        station: document.getElementById('empStation').value,
        priority,
        category: document.getElementById('empCategory').value,
        summary: document.getElementById('empSummary').value
      };

      const created = await TicketService.createTicket(payload);
      this.saveOrClearRememberedEmployee(payload);
      this.lastCreatedProtocol = created.protocol;
      this.saveMySessionProtocol(created.protocol);
      await this.updateLiveQueueCounters();

      document.getElementById('generatedProtocolCode').textContent = created.protocol;
      document.getElementById('protocolSuccessCard').classList.remove('hidden');
      document.getElementById('ticketForm').reset();
      document.getElementById('summaryCounter').textContent = '0/300';
      this.loadRememberedEmployee();

      this.showToast(`Chamado ${created.protocol} registrado com sucesso!`);
    },

    async searchAndRenderProtocol(protocolCode) {
      const container = document.getElementById('trackResultContainer');
      if (!protocolCode || !protocolCode.trim()) {
        this.showToast('Digite um código de protocolo válido.');
        return;
      }

      const ticket = await TicketService.getTicketByProtocol(protocolCode);
      if (!ticket) {
        container.innerHTML = `
          <div class="empty-state">
            <p><strong>Protocolo "${this.escapeHtml(protocolCode.toUpperCase())}" não encontrado.</strong></p>
            <span>Verifique se o código foi digitado corretamente (Ex: CSD-2026-4108).</span>
          </div>
        `;
        return;
      }

      const statusClass = this.getStatusClass(ticket.status);
      const formattedDate = this.formatDate(ticket.createdAt);
      const resolutionTime =
        ticket.status === 'Concluído' && ticket.closedAt
          ? ` • Resolvido em ${this.formatDuration(new Date(ticket.closedAt) - new Date(ticket.createdAt))}`
          : '';

      container.innerHTML = `
        <div class="ticket-detail-card">
          <div class="detail-top">
            <div>
              <span class="mono-code">${this.escapeHtml(ticket.protocol)}</span>
              <h3>${this.escapeHtml(ticket.category)}</h3>
            </div>
            <span class="status-pill ${statusClass}">${this.escapeHtml(ticket.status)}</span>
          </div>

          <div class="detail-meta-grid">
            <div class="meta-item">
              <span>Solicitante</span>
              <strong>${this.escapeHtml(ticket.employeeName)}</strong>
            </div>
            <div class="meta-item">
              <span>Local / Setor</span>
              <strong>${this.escapeHtml(ticket.sector)} (${this.escapeHtml(ticket.station)})</strong>
            </div>
            <div class="meta-item">
              <span>Urgência Declarada</span>
              <strong>${this.escapeHtml(ticket.priority)}</strong>
            </div>
            <div class="meta-item">
              <span>Abertura</span>
              <strong>${formattedDate}${resolutionTime}</strong>
            </div>
          </div>

          <div class="form-group">
            <span class="meta-item"><span>Resumo Informado</span></span>
            <p>${this.escapeHtml(ticket.summary)}</p>
          </div>

          <div class="tech-note-box">
            <strong>Parecer Técnico da TI (Clínica Salva'dor):</strong>
            <p>${this.escapeHtml(ticket.techNotes)}</p>
            ${
              ticket.isOutsourced
                ? `<small style="display:block;margin-top:6px;color:#FB7185;"><strong>Atendimento Terceirizado:</strong> Encaminhado para ${this.escapeHtml(ticket.outsourcedVendor)}</small>`
                : ''
            }
          </div>
        </div>
      `;
    },

    checkUrlAdminParam() {
      const params = new URLSearchParams(window.location.search);
      if (params.get('admin') === 'true') {
        this.openModal('adminLoginModal');
      }
    },

    openModal(modalId) {
      document.getElementById(modalId).classList.remove('hidden');
    },

    closeModal(modalId) {
      document.getElementById(modalId).classList.add('hidden');
    },

    handleAdminLogin(e) {
      e.preventDefault();
      const now = Date.now();
      const errEl = document.getElementById('errAdminLogin');

      if (now < this.loginBlockedUntil) {
        const waitSec = Math.ceil((this.loginBlockedUntil - now) / 1000);
        errEl.textContent = `Muitas tentativas. Aguarde ${waitSec}s para tentar novamente.`;
        errEl.style.display = 'block';
        return;
      }

      const pin = document.getElementById('adminPinInput').value;
      if (pin === CONFIG.adminPin) {
        this.isAdminAuthenticated = true;
        this.loginAttempts = 0;
        errEl.style.display = 'none';
        document.getElementById('adminPinInput').value = '';
        this.closeModal('adminLoginModal');
        this.enterAdminView();
        this.showToast('Modo Administrador ativado — Bem-vindo, Dev Rafilsk.');
      } else {
        this.loginAttempts += 1;
        document.getElementById('adminPinInput').value = '';
        if (this.loginAttempts >= CONFIG.maxLoginAttempts) {
          this.loginAttempts = 0;
          this.loginBlockedUntil = now + CONFIG.lockoutSeconds * 1000;
          errEl.textContent = `Acesso bloqueado por ${CONFIG.lockoutSeconds} segundos por segurança.`;
        } else {
          errEl.textContent = `Credencial inválida. Restam ${CONFIG.maxLoginAttempts - this.loginAttempts} tentativa(s).`;
        }
        errEl.style.display = 'block';
      }
    },

    async enterAdminView() {
      document.getElementById('employeePortal').classList.add('hidden');
      const adminEl = document.getElementById('adminDashboard');
      adminEl.classList.remove('hidden');
      adminEl.setAttribute('aria-hidden', 'false');
      await this.refreshAdminDashboard();
    },

    exitAdminView() {
      this.isAdminAuthenticated = false;
      const adminEl = document.getElementById('adminDashboard');
      adminEl.classList.add('hidden');
      adminEl.setAttribute('aria-hidden', 'true');
      document.getElementById('employeePortal').classList.remove('hidden');
      this.showToast('Sessão administrativa encerrada.');
    },

    setDefaultPeriodDates() {
      const now = new Date();
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      document.getElementById('periodFrom').value = this.toInputDate(firstDay);
      document.getElementById('periodTo').value = this.toInputDate(lastDay);
    },

    toInputDate(d) {
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    },

    filterTicketsByPeriod(tickets) {
      const fromVal = document.getElementById('periodFrom').value;
      const toVal = document.getElementById('periodTo').value;
      if (!fromVal || !toVal) return tickets;

      const [fy, fm, fd] = fromVal.split('-').map(Number);
      const [ty, tm, td] = toVal.split('-').map(Number);
      const startMs = new Date(fy, fm - 1, fd, 0, 0, 0).getTime();
      const endMs = new Date(ty, tm - 1, td, 23, 59, 59, 999).getTime();

      return tickets.filter((t) => {
        const cMs = new Date(t.createdAt).getTime();
        return cMs >= startMs && cMs <= endMs;
      });
    },

    async refreshAdminDashboard() {
      const allTickets = await TicketService.getAllTickets();
      const periodTickets = this.filterTicketsByPeriod(allTickets);

      const total = periodTickets.length;
      const openTickets = periodTickets.filter((t) => t.status !== 'Concluído');
      const closedTickets = periodTickets.filter((t) => t.status === 'Concluído');
      const criticalOpen = openTickets.filter((t) => t.priority === 'Crítica').length;
      const outsourcedCount = periodTickets.filter((t) => t.isOutsourced).length;
      const outsourcedRate = total > 0 ? Math.round((outsourcedCount / total) * 100) : 0;
      const resolvedRate = total > 0 ? Math.round((closedTickets.length / total) * 100) : 0;

      const resolutionDurations = closedTickets
        .filter((t) => t.closedAt && t.createdAt)
        .map((t) => new Date(t.closedAt).getTime() - new Date(t.createdAt).getTime())
        .filter((ms) => ms >= 0);

      const avgMttrMs =
        resolutionDurations.length > 0
          ? resolutionDurations.reduce((acc, v) => acc + v, 0) / resolutionDurations.length
          : null;

      document.getElementById('kpiTotal').textContent = total;
      document.getElementById('kpiResolvedRateSub').textContent = `${closedTickets.length} concluído(s) (${resolvedRate}%)`;
      document.getElementById('kpiOpen').textContent = openTickets.length;
      document.getElementById('kpiCriticalSub').textContent = `${criticalOpen} crítico(s) aguardando`;
      document.getElementById('kpiAvgTime').textContent = avgMttrMs !== null ? this.formatDuration(avgMttrMs) : '—';
      document.getElementById('kpiFirstResponseSub').textContent =
        resolutionDurations.length > 0
          ? `Média de ${resolutionDurations.length} chamado(s) concluído(s)`
          : 'Aguardando conclusões no período';
      document.getElementById('kpiOutsourced').textContent = `${outsourcedRate}%`;
      document.getElementById('kpiOutsourcedSub').textContent = `${outsourcedCount} encaminhado(s) a parceiros`;

      this.renderSectorBarChart(periodTickets);
      this.renderComplexityChart(periodTickets);
      this.renderAdminTable(periodTickets);
    },

    renderSectorBarChart(tickets) {
      const container = document.getElementById('sectorBarChart');
      if (tickets.length === 0) {
        container.innerHTML = '<p class="muted-text">Nenhum chamado registrado no período selecionado.</p>';
        return;
      }

      const counts = {};
      tickets.forEach((t) => {
        counts[t.sector] = (counts[t.sector] || 0) + 1;
      });

      const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      const maxVal = sorted.length > 0 ? sorted[0][1] : 1;

      container.innerHTML = sorted
        .map(([sector, count]) => {
          const pct = Math.round((count / maxVal) * 100);
          return `
            <div class="bar-row">
              <div class="bar-label-line">
                <span>${this.escapeHtml(sector)}</span>
                <strong>${count} chamado(s)</strong>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width: ${pct}%"></div>
              </div>
            </div>
          `;
        })
        .join('');
    },

    renderComplexityChart(tickets) {
      const container = document.getElementById('complexityChart');
      const n1 = tickets.filter((t) => t.complexity === 'N1').length;
      const n2 = tickets.filter((t) => t.complexity === 'N2').length;
      const n3 = tickets.filter((t) => t.complexity === 'N3').length;

      const levels = [
        { code: 'N1 — Suporte Básico', desc: 'Configurações, periféricos, acessos e senhas', count: n1 },
        { code: 'N2 — Sistemas & Rede', desc: 'Prontuário eletrônico, conectividade e banco', count: n2 },
        { code: 'N3 — Infraestrutura / Terceiros', desc: 'Hardware crítico, link dedicado, elétrica e parceiros', count: n3 }
      ];

      container.innerHTML = levels
        .map(
          (lvl) => `
          <div class="complexity-item">
            <div>
              <strong>${lvl.code}</strong>
              <span>${lvl.desc}</span>
            </div>
            <div class="comp-count">${lvl.count}</div>
          </div>
        `
        )
        .join('');
    },

    renderAdminTable(periodTickets) {
      const fStatus = document.getElementById('filterStatus').value;
      const fComp = document.getElementById('filterComplexity').value;
      const fSector = document.getElementById('filterSector').value;
      const fType = document.getElementById('filterType').value;
      const searchQ = document.getElementById('adminSearchInput').value.trim().toLowerCase();

      const filtered = periodTickets.filter((t) => {
        if (fStatus !== 'ALL' && t.status !== fStatus) return false;
        if (fComp !== 'ALL' && t.complexity !== fComp) return false;
        if (fSector !== 'ALL' && t.sector !== fSector) return false;
        if (fType === 'TERCEIRIZADO' && !t.isOutsourced) return false;
        if (fType === 'INTERNO' && t.isOutsourced) return false;
        if (searchQ) {
          const hay = `${t.protocol} ${t.employeeName} ${t.sector} ${t.category} ${t.summary}`.toLowerCase();
          if (!hay.includes(searchQ)) return false;
        }
        return true;
      });

      this.currentFilteredTickets = filtered;
      document.getElementById('queueSummaryText').textContent =
        `Exibindo ${filtered.length} de ${periodTickets.length} chamado(s) no período.`;

      const tbody = document.getElementById('adminTicketsBody');
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--text-muted);">Nenhum chamado encontrado para os filtros selecionados.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered
        .map((t) => {
          const prioClass = `prio-${t.priority.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`;
          const stClass = this.getStatusClass(t.status);
          return `
            <tr>
              <td>
                <div class="mono-code">${this.escapeHtml(t.protocol)}</div>
                <small class="muted-text">${this.formatDate(t.createdAt)}</small>
              </td>
              <td>
                <strong>${this.escapeHtml(t.employeeName)}</strong><br/>
                <small class="muted-text">${this.escapeHtml(t.sector)} • ${this.escapeHtml(t.station)}</small>
              </td>
              <td style="max-width:270px;">
                <strong>${this.escapeHtml(t.category)}</strong>
                <p class="muted-text" style="font-size:0.8rem;margin-top:3px;">${this.escapeHtml(t.summary)}</p>
              </td>
              <td><span class="prio-tag ${prioClass}">${this.escapeHtml(t.priority)}</span></td>
              <td><span class="comp-badge">${this.escapeHtml(t.complexity)}</span></td>
              <td>
                <span class="status-pill ${stClass}">${this.escapeHtml(t.status)}</span>
                ${
                  t.isOutsourced
                    ? `<div><span class="vendor-tag">Terceiro: ${this.escapeHtml(t.outsourcedVendor)}</span></div>`
                    : ''
                }
              </td>
              <td>
                <button type="button" class="btn btn-secondary btn-sm" data-manage-id="${this.escapeHtml(t.id)}">Gerenciar</button>
              </td>
            </tr>
          `;
        })
        .join('');
    },

    async openManageModal(ticketId) {
      const all = await TicketService.getAllTickets();
      const ticket = all.find((t) => t.id === ticketId);
      if (!ticket) return;

      document.getElementById('editTicketId').value = ticket.id;
      document.getElementById('modalProtocolLabel').textContent = ticket.protocol;
      document.getElementById('modalTicketSummaryBox').innerHTML = `
        <strong>${this.escapeHtml(ticket.employeeName)}</strong> — ${this.escapeHtml(ticket.sector)} (${this.escapeHtml(ticket.station)})<br/>
        <span style="color:var(--text-secondary);">${this.escapeHtml(ticket.summary)}</span>
      `;

      document.getElementById('editStatus').value = ticket.status;
      document.getElementById('editComplexity').value = ticket.complexity;
      document.getElementById('editIsOutsourced').checked = ticket.isOutsourced;
      document.getElementById('outsourcedDetails').classList.toggle('hidden', !ticket.isOutsourced);
      if (ticket.outsourcedVendor) {
        document.getElementById('editVendorName').value = ticket.outsourcedVendor;
      }
      document.getElementById('editTechNotes').value = ticket.techNotes || '';

      this.openModal('manageTicketModal');
    },

    async handleSaveTicketManagement(e) {
      e.preventDefault();
      const id = document.getElementById('editTicketId').value;
      const isOutsourced = document.getElementById('editIsOutsourced').checked;
      let status = document.getElementById('editStatus').value;

      if (isOutsourced && status === 'Aberto') {
        status = 'Terceirizado';
      }

      await TicketService.updateTicket(id, {
        status,
        complexity: document.getElementById('editComplexity').value,
        isOutsourced,
        outsourcedVendor: isOutsourced ? document.getElementById('editVendorName').value : '',
        techNotes: document.getElementById('editTechNotes').value.trim()
      });

      this.closeModal('manageTicketModal');
      await this.updateLiveQueueCounters();
      await this.refreshAdminDashboard();
      this.showToast('Chamado atualizado e parecer técnico publicado.');
    },

    exportCsv() {
      const list = this.currentFilteredTickets;
      if (!list || list.length === 0) {
        this.showToast('Não há chamados filtrados para exportar.');
        return;
      }

      const escapeCsv = (val) => {
        let s = val == null ? '' : String(val);
        if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
        if (/[";\r\n]/.test(s)) s = `"${s.replace(/"/g, '""')}"`;
        return s;
      };

      const headers = [
        'Protocolo', 'Data Abertura', 'Colaborador', 'Setor', 'Estacao',
        'Categoria', 'Prioridade', 'Complexidade', 'Status', 'Terceirizado',
        'Fornecedor', 'Resumo', 'Parecer Tecnico'
      ];

      const rows = list.map((t) => [
        t.protocol,
        this.formatDate(t.createdAt),
        t.employeeName,
        t.sector,
        t.station,
        t.category,
        t.priority,
        t.complexity,
        t.status,
        t.isOutsourced ? 'Sim' : 'Não',
        t.outsourcedVendor || '',
        t.summary,
        t.techNotes || ''
      ]);

      const csvContent = '\uFEFF' + [headers, ...rows].map((r) => r.map(escapeCsv).join(';')).join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `chamados_clinica_salvador_${this.toInputDate(new Date())}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      this.showToast(`${list.length} chamado(s) exportado(s) para Excel (CSV).`);
    },

    async openExecutiveReport() {
      const tickets = this.currentFilteredTickets;
      const total = tickets.length;
      const openCount = tickets.filter((t) => t.status !== 'Concluído').length;
      const outsourced = tickets.filter((t) => t.isOutsourced);

      const sectorMap = {};
      tickets.forEach((t) => {
        sectorMap[t.sector] = (sectorMap[t.sector] || 0) + 1;
      });
      const topSectors = Object.entries(sectorMap).sort((a, b) => b[1] - a[1]);

      const reportDate = new Date().toLocaleString('pt-BR');
      const pFrom = document.getElementById('periodFrom').value || 'Início';
      const pTo = document.getElementById('periodTo').value || 'Atual';

      document.getElementById('printableReportArea').innerHTML = `
        <div class="rep-header">
          <div>
            <h2>CLÍNICA SALVA'DOR — RELATÓRIO EXECUTIVO DE TI</h2>
            <p style="font-size:0.82rem;color:#475569;">Mapeamento de Demandas, Complexidade Operacional e Terceirização (Período: ${pFrom} a ${pTo})</p>
          </div>
          <div style="text-align:right;font-size:0.78rem;color:#475569;">
            <strong>Emitido em:</strong><br/>${reportDate}
          </div>
        </div>

        <div class="rep-kpis">
          <div class="rep-kpi-box"><span>Total de Chamados</span><strong>${total}</strong></div>
          <div class="rep-kpi-box"><span>Em Aberto / Ativos</span><strong>${openCount}</strong></div>
          <div class="rep-kpi-box"><span>Concluídos</span><strong>${total - openCount}</strong></div>
          <div class="rep-kpi-box"><span>Terceirizados</span><strong>${outsourced.length}</strong></div>
        </div>

        <div class="rep-section">
          <h4>1. Demandas por Setor (Onde os recursos foram mais necessários)</h4>
          <table class="rep-table">
            <thead>
              <tr><th>Setor / Local de Atendimento</th><th>Qtd. Chamados</th><th>Participação (%)</th></tr>
            </thead>
            <tbody>
              ${
                topSectors.length === 0
                  ? '<tr><td colspan="3">Sem registros no período selecionado.</td></tr>'
                  : topSectors
                      .map(
                        ([sec, qtd]) => `
                      <tr>
                        <td>${this.escapeHtml(sec)}</td>
                        <td>${qtd}</td>
                        <td>${total > 0 ? Math.round((qtd / total) * 100) : 0}%</td>
                      </tr>`
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>

        <div class="rep-section">
          <h4>2. Demandas Encaminhadas para Empresas Terceirizadas</h4>
          ${
            outsourced.length === 0
              ? '<p style="font-size:0.84rem;color:#475569;">Nenhuma demanda terceirizada registrada no período.</p>'
              : `<table class="rep-table">
                  <thead>
                    <tr><th>Protocolo</th><th>Setor</th><th>Fornecedor Parceiro</th><th>Diagnóstico / Status</th></tr>
                  </thead>
                  <tbody>
                    ${outsourced
                      .map(
                        (t) => `
                      <tr>
                        <td>${this.escapeHtml(t.protocol)}</td>
                        <td>${this.escapeHtml(t.sector)}</td>
                        <td>${this.escapeHtml(t.outsourcedVendor)}</td>
                        <td>${this.escapeHtml(t.summary)} (${this.escapeHtml(t.status)})</td>
                      </tr>`
                      )
                      .join('')
                    }
                  </tbody>
                </table>`
          }
        </div>

        <div class="rep-signature">
          <div>
            <strong>Analista de Sistemas Jr. — Setor de TI</strong><br/>
            Clínica Salva'dor
          </div>
          <div style="text-align:right;">
            <strong>Dev Rafilsk — Software & Inovação</strong><br/>
            Sistema Service Desk v2.0
          </div>
        </div>
      `;

      this.openModal('reportModal');
    },

    /* ---------------- EVENTOS & UTILITÁRIOS ---------------- */
    async copyTextSafe(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (e) { /* fallback */ }
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    },

    bindEvents() {
      // Temas
      document.querySelectorAll('.theme-btn').forEach((btn) => {
        btn.addEventListener('click', () => this.applyTheme(btn.dataset.setTheme));
      });

      // Abas Colaborador
      document.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => this.switchEmployeeTab(btn.dataset.tab));
      });

      // Contador de caracteres do resumo
      const summaryEl = document.getElementById('empSummary');
      summaryEl.addEventListener('input', () => {
        document.getElementById('summaryCounter').textContent = `${summaryEl.value.length}/300`;
      });

      // Submissão Chamado
      document.getElementById('ticketForm').addEventListener('submit', (e) => this.handleCreateTicket(e));

      // Copiar Protocolo
      document.getElementById('copyProtocolBtn').addEventListener('click', async () => {
        const code = document.getElementById('generatedProtocolCode').textContent;
        const copied = await this.copyTextSafe(code);
        this.showToast(copied ? `Protocolo ${code} copiado!` : `Selecione e copie: ${code}`);
      });

      // Acompanhar recém-criado
      document.getElementById('trackCreatedBtn').addEventListener('click', () => {
        if (this.lastCreatedProtocol) {
          this.switchEmployeeTab('tabTrackTicket');
          document.getElementById('protocolSearchInput').value = this.lastCreatedProtocol;
          this.searchAndRenderProtocol(this.lastCreatedProtocol);
        }
      });

      document.getElementById('newAnotherBtn').addEventListener('click', () => {
        document.getElementById('protocolSuccessCard').classList.add('hidden');
        document.getElementById('empSummary').focus();
      });

      document.getElementById('searchProtocolForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const val = document.getElementById('protocolSearchInput').value;
        this.searchAndRenderProtocol(val);
      });

      document.getElementById('sessionChipsList').addEventListener('click', (e) => {
        const chip = e.target.closest('[data-quick-protocol]');
        if (chip) {
          const code = chip.dataset.quickProtocol;
          document.getElementById('protocolSearchInput').value = code;
          this.searchAndRenderProtocol(code);
        }
      });

      document.getElementById('secretAdminTrigger').addEventListener('click', () => {
        if (this.isAdminAuthenticated) this.enterAdminView();
        else this.openModal('adminLoginModal');
      });

      document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'A') {
          e.preventDefault();
          if (!this.isAdminAuthenticated) this.openModal('adminLoginModal');
        }
      });

      document.getElementById('adminLoginForm').addEventListener('submit', (e) => this.handleAdminLogin(e));
      document.getElementById('logoutAdminBtn').addEventListener('click', () => this.exitAdminView());

      ['periodFrom', 'periodTo', 'filterStatus', 'filterComplexity', 'filterSector', 'filterType'].forEach((id) => {
        document.getElementById(id).addEventListener('change', () => this.refreshAdminDashboard());
      });
      document.getElementById('adminSearchInput').addEventListener('input', () => this.refreshAdminDashboard());

      document.getElementById('btnPeriodMonth').addEventListener('click', () => {
        this.setDefaultPeriodDates();
        this.refreshAdminDashboard();
      });

      document.getElementById('btnPeriodPrevMonth').addEventListener('click', () => {
        const now = new Date();
        const first = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const last = new Date(now.getFullYear(), now.getMonth(), 0);
        document.getElementById('periodFrom').value = this.toInputDate(first);
        document.getElementById('periodTo').value = this.toInputDate(last);
        this.refreshAdminDashboard();
      });

      document.getElementById('btnPeriodAll').addEventListener('click', () => {
        document.getElementById('periodFrom').value = '2026-01-01';
        document.getElementById('periodTo').value = '2026-12-31';
        this.refreshAdminDashboard();
      });

      document.getElementById('adminTicketsBody').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-manage-id]');
        if (btn) this.openManageModal(btn.dataset.manageId);
      });
      document.getElementById('quickRepliesContainer').addEventListener('click', (e) => {
        const chip = e.target.closest('[data-quick-idx]');
        if (!chip) return;
        const item = CONFIG.quickReplies[Number(chip.dataset.quickIdx)];
        if (item) {
          const notesEl = document.getElementById('editTechNotes');
          notesEl.value = item.text;
          notesEl.focus();
        }
      });

      document.getElementById('editIsOutsourced').addEventListener('change', (e) => {
        document.getElementById('outsourcedDetails').classList.toggle('hidden', !e.target.checked);
      });

      document.getElementById('manageTicketForm').addEventListener('submit', (e) =>
        this.handleSaveTicketManagement(e)
      );

      document.getElementById('exportCsvBtn').addEventListener('click', () => this.exportCsv());
      document.getElementById('generateReportBtn').addEventListener('click', () => this.openExecutiveReport());
      document.getElementById('printReportBtn').addEventListener('click', () => window.print());

      document.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => this.closeModal(btn.dataset.closeModal));
      });
    },

    getStatusClass(status) {
      const map = {
        Aberto: 'st-aberto',
        'Em Análise': 'st-analise',
        'Em Atendimento': 'st-atendimento',
        Terceirizado: 'st-terceirizado',
        Concluído: 'st-concluido'
      };
      return map[status] || 'st-aberto';
    },

    formatDate(isoStr) {
      const d = new Date(isoStr);
      return d.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    },

    formatDuration(ms) {
      if (ms == null || Number.isNaN(ms)) return '—';
      const min = Math.round(ms / 60000);
      if (min < 1) return '< 1 min';
      if (min < 60) return `${min} min`;
      const h = Math.floor(min / 60);
      const m = min % 60;
      if (h < 24) return m ? `${h}h ${String(m).padStart(2, '0')}m` : `${h}h`;
      const d = Math.floor(h / 24);
      const hr = h % 24;
      return hr ? `${d}d ${hr}h` : `${d}d`;
    },

    escapeHtml(str) {
      const div = document.createElement('div');
      div.textContent = str || '';
      return div.innerHTML;
    }
  };

  document.addEventListener('DOMContentLoaded', () => AppUI.init());
})();