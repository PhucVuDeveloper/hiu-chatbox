/**
 * HIUDatabase - Hệ thống lưu trữ tạm Phiếu tiếp nhận hỗ trợ HIU (Chế độ Bảo vệ Máy công cộng)
 * ==========================================================================================
 * - Sử dụng 100% sessionStorage (kèm bộ nhớ đệm RAM trong phiên), KHÔNG ghi dữ liệu cá nhân
 *   vào LocalStorage hay IndexedDB lâu dài.
 * - Tự động xóa sạch toàn bộ dữ liệu phiếu ngay khi sinh viên / giảng viên đóng tab trình duyệt.
 * - Chủ động dọn dẹp dữ liệu tồn dư cũ trong LocalStorage / IndexedDB (nếu có) khi khởi chạy.
 */

(function(window) {
  'use strict';

  const LEGACY_DB_NAME = 'HIU_Support_DB';
  const LEGACY_LOCAL_STORAGE_KEY = 'hiu_support_tickets';
  const SESSION_STORAGE_KEY = 'hiu_support_tickets_session';

  class TicketDatabase {
    constructor() {
      this.storageMode = 'sessionStorage';
      this.memoryStore = [];
      this.listeners = {};
      this._initPromise = this.init();
    }

    /**
     * Khởi tạo bộ nhớ phiên (sessionStorage) và chủ động dọn sạch dữ liệu lưu trữ lâu dài cũ
     */
    async init() {
      this._cleanupLegacyPersistentStorage();

      // Nạp dữ liệu đang có trong phiên tab hiện tại (nếu người dùng chỉ F5 reload trang)
      this.memoryStore = this._getFromSessionStorage();
      console.log('[HIUDatabase] Chế độ Bảo vệ máy công cộng (sessionStorage) đã kích hoạt. Dữ liệu sẽ tự xóa khi đóng tab.');
      return this;
    }

    /**
     * Dọn sạch mọi dữ liệu cá nhân tồn dư trong LocalStorage và IndexedDB từ phiên bản cũ
     */
    _cleanupLegacyPersistentStorage() {
      try {
        if (window.localStorage && window.localStorage.getItem(LEGACY_LOCAL_STORAGE_KEY) !== null) {
          window.localStorage.removeItem(LEGACY_LOCAL_STORAGE_KEY);
          console.log('[HIUDatabase] Đã xóa dữ liệu phiếu cũ trong LocalStorage.');
        }
      } catch (e) {
        // Bỏ qua nếu trình duyệt chặn quyền truy cập storage
      }

      try {
        if ('indexedDB' in window && typeof window.indexedDB.deleteDatabase === 'function') {
          const req = window.indexedDB.deleteDatabase(LEGACY_DB_NAME);
          req.onsuccess = () => {
            console.log('[HIUDatabase] Đã dọn dẹp IndexedDB cũ (nếu có):', LEGACY_DB_NAME);
          };
          req.onerror = () => {};
          req.onblocked = () => {};
        }
      } catch (e) {
        // Bỏ qua nếu IndexedDB bị vô hiệu hóa
      }
    }

    /**
     * Đợi cơ sở dữ liệu sẵn sàng trước khi thực thi truy vấn
     */
    async ready() {
      if (this._initPromise) {
        await this._initPromise;
      }
      return this;
    }

    // ==============================================================
    // 1. GHI NHẬN PHIẾU VÀO BỘ NHỚ PHIÊN (RECORD / SAVE TICKET)
    // ==============================================================
    /**
     * Ghi nhận phiếu mới hoặc cập nhật phiếu đã tồn tại trong phiên hiện tại
     * @param {Object} ticket Thông tin phiếu tiếp nhận hỗ trợ
     * @returns {Promise<Object>} Phiếu đã được lưu tạm
     */
    async recordTicket(ticket) {
      await this.ready();

      if (!ticket || !ticket.ticketId) {
        throw new Error('[HIUDatabase] Dữ liệu phiếu không hợp lệ (thiếu ticketId).');
      }

      const standardizedTicket = {
        ticketId: ticket.ticketId,
        fullName: ticket.fullName || '',
        studentId: ticket.studentId || '',
        majorClass: ticket.majorClass || '',
        studentEmail: ticket.studentEmail || '',
        personalEmail: ticket.personalEmail || '',
        phone: ticket.phone || '',
        issueType: ticket.issueType || '',
        issueLabel: ticket.issueLabel || ticket.topic || 'Hỗ trợ CNTT',
        question: ticket.question || '',
        hasImage: !!ticket.hasImage || (ticket.images && ticket.images.length > 0),
        imageName: ticket.imageName || '',
        imageUrl: ticket.imageUrl || '',
        images: ticket.images || (ticket.imageUrl ? [{ dataUrl: ticket.imageUrl, name: ticket.imageName || 'Hình ảnh sự cố' }] : []),
        hasVideo: !!ticket.hasVideo || (ticket.videos && ticket.videos.length > 0),
        videoName: ticket.videoName || '',
        videoUrl: ticket.videoUrl || '',
        videos: ticket.videos || (ticket.videoUrl ? [{ dataUrl: ticket.videoUrl, name: ticket.videoName || 'Video sự cố' }] : []),
        department: ticket.department || 'Phòng Công nghệ thông tin HIU',
        status: ticket.status || 'Đã tiếp nhận',
        createdAt: ticket.createdAt || new Date().toLocaleString('vi-VN'),
        timestamp: ticket.timestamp || Date.now()
      };

      // Cập nhật bộ nhớ RAM trong phiên
      const idx = this.memoryStore.findIndex(t => t.ticketId === standardizedTicket.ticketId);
      if (idx >= 0) {
        this.memoryStore[idx] = standardizedTicket;
      } else {
        this.memoryStore.unshift(standardizedTicket);
      }

      // Lưu tạm vào sessionStorage (tự động xóa sạch khi đóng tab)
      this._saveToSessionStorage(this.memoryStore);

      this._emit('ticket:recorded', standardizedTicket);
      return standardizedTicket;
    }

    // Alias cho recordTicket
    async saveTicket(ticket) {
      return this.recordTicket(ticket);
    }

    /**
     * Cập nhật trạng thái phiếu hỗ trợ (VD: "Đã huỷ")
     * @param {string} ticketId
     * @param {string} status
     * @returns {Promise<Object|null>}
     */
    async updateTicketStatus(ticketId, status) {
      await this.ready();
      const ticket = await this.getTicket(ticketId);
      if (ticket) {
        ticket.status = status;
        await this.recordTicket(ticket);
        return ticket;
      }
      return null;
    }

    // ==============================================================
    // 2. XOÁ PHIẾU KHỎI BỘ NHỚ PHIÊN (DELETE TICKET)
    // ==============================================================
    /**
     * Xoá phiếu hỗ trợ khỏi sessionStorage và RAM
     * @param {string} ticketId Mã phiếu cần xoá
     * @returns {Promise<boolean>} true nếu xoá thành công
     */
    async deleteTicket(ticketId) {
      await this.ready();

      if (!ticketId) {
        console.warn('[HIUDatabase] Không có ticketId để xoá.');
        return false;
      }

      const prevLen = this.memoryStore.length;
      this.memoryStore = this.memoryStore.filter(t => t.ticketId !== ticketId);
      this._saveToSessionStorage(this.memoryStore);

      this._emit('ticket:deleted', { ticketId: ticketId });
      console.log('[HIUDatabase] Đã xoá phiếu #' + ticketId + ' khỏi bộ nhớ phiên.');
      return this.memoryStore.length < prevLen;
    }

    // ==============================================================
    // 3. TRUY VẤN VÀ LẤY DỮ LIỆU PHIẾU TRONG PHIÊN HIỆN TẠI (QUERIES)
    // ==============================================================
    /**
     * Lấy toàn bộ danh sách phiếu đã ghi nhận trong phiên tab hiện tại
     * @returns {Promise<Array>}
     */
    async getAllTickets() {
      await this.ready();
      const list = this.memoryStore.length > 0 ? this.memoryStore : this._getFromSessionStorage();
      return [...list].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    }

    /**
     * Lấy chi tiết một phiếu hỗ trợ theo mã phiếu
     * @param {string} ticketId
     * @returns {Promise<Object|null>}
     */
    async getTicket(ticketId) {
      await this.ready();
      const list = await this.getAllTickets();
      return list.find(t => t.ticketId === ticketId) || null;
    }

    /**
     * Tìm phiếu theo Mã số sinh viên (MSSV)
     * @param {string} studentId
     * @returns {Promise<Array>}
     */
    async getTicketsByStudent(studentId) {
      const all = await this.getAllTickets();
      if (!studentId) return all;
      const cleanMssv = studentId.trim().toLowerCase();
      return all.filter(t => t.studentId && t.studentId.trim().toLowerCase() === cleanMssv);
    }

    /**
     * Xoá toàn bộ phiếu trong phiên hiện tại
     * @returns {Promise<boolean>}
     */
    async clearAllTickets() {
      await this.ready();
      this.memoryStore = [];
      try {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      } catch (e) {}
      this._cleanupLegacyPersistentStorage();
      this._emit('database:cleared', {});
      return true;
    }

    /**
     * Đếm tổng số lượng phiếu đang có trong phiên
     * @returns {Promise<number>}
     */
    async countTickets() {
      const list = await this.getAllTickets();
      return list.length;
    }

    /**
     * Xuất dữ liệu phiên dưới dạng chuỗi JSON
     * @returns {Promise<string>}
     */
    async exportJSON() {
      const list = await this.getAllTickets();
      return JSON.stringify(list, null, 2);
    }

    // ==============================================================
    // 4. CƠ CHẾ LƯU TRỮ TẠM TRONG SESSIONSTORAGE (TỰ XÓA KHI ĐÓNG TAB)
    // ==============================================================
    _getFromSessionStorage() {
      try {
        const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }

    _saveToSessionStorage(list) {
      try {
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(list));
      } catch (e) {
        // Nếu phiếu có đính kèm video/ảnh dung lượng lớn vượt quá hạn mức 5MB của sessionStorage,
        // tự động lưu bản rút gọn (bỏ chuỗi base64 nặng) để không mất thông tin phiếu trong phiên.
        try {
          const lightweightList = list.map(t => ({
            ...t,
            imageUrl: '',
            videoUrl: '',
            images: (t.images || []).map(img => ({ name: img.name || 'Hình ảnh sự cố' })),
            videos: (t.videos || []).map(vid => ({ name: vid.name || 'Video sự cố' }))
          }));
          window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(lightweightList));
        } catch (err) {
          console.warn('[HIUDatabase] Bộ nhớ sessionStorage đầy, dữ liệu được giữ tạm trong RAM của tab:', err);
        }
      }
    }

    // ==============================================================
    // 5. EVENT EMITTER CHO GIAO DIỆN
    // ==============================================================
    on(event, callback) {
      if (!this.listeners[event]) {
        this.listeners[event] = [];
      }
      this.listeners[event].push(callback);
    }

    off(event, callback) {
      if (!this.listeners[event]) return;
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }

    _emit(event, data) {
      if (this.listeners[event]) {
        this.listeners[event].forEach(cb => {
          try {
            cb(data);
          } catch (e) {
            console.error('[HIUDatabase] Lỗi callback sự kiện:', e);
          }
        });
      }
      window.dispatchEvent(new CustomEvent('hiudb:' + event, { detail: data }));
    }
  }

  // Khởi tạo Singleton Database Instance
  window.HIUDatabase = new TicketDatabase();

})(window);
