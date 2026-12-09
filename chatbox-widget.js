/**
 * HIU IT CHATBOX & TICKET SYSTEM - STANDALONE WIDGET (VERSION 2.0.0)
 * ==================================================================
 * Tự động đóng gói, nhúng được vào bất kỳ website nào (WordPress, Landing Page, Cổng thông tin).
 * Tự động nạp HTML, CSS, Font Awesome và Google Fonts nếu chưa có.
 * Đóng gói kín hoàn toàn trong IIFE, không xung đột biến toàn cục.
 */

(function(window, document) {
  'use strict';

  // 1. TỰ ĐỘNG NHÚNG CSS NỘI TẠI & NẠP FONTS (CHỐNG CACHE VÀ XUNG ĐỘT ĐƯỜNG DẪN)
  const WIDGET_INLINE_CSS = "/* ==========================================================================\n   HIU IT CHATBOX & TICKET SYSTEM - INDEPENDENT EMBEDDABLE WIDGET CSS\n   Tương thích 100% với WordPress và mọi Website, hoàn toàn không xung đột CSS\n   ========================================================================== */\n@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Roboto:wght@300;400;500;700&display=swap');\n@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');\n\n/* Scoped Design Variables */\n.ai-chat-widget,\n.modal-overlay,\n.image-lightbox-modal {\n  --primary-navy: #0b2546;\n  --secondary-navy: #15325b;\n  --hiu-red: #c8102e;\n  --hiu-red-hover: #a50b24;\n  --active-blue: #0072bc;\n  --active-blue-hover: #005a96;\n  --light-blue-bg: #eef6ff;\n  --warm-yellow-bg: #fff9e6;\n  --warm-yellow-text: #b45309;\n  --text-dark: #1e293b;\n  --text-muted: #64748b;\n  --text-light: #f8fafc;\n  --border-color: #e2e8f0;\n  --card-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04);\n  --chat-shadow: 0 20px 45px rgba(11, 37, 70, 0.28);\n  --font-main: 'Montserrat', -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n  --font-body: 'Roboto', -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-family: var(--font-body);\n  font-size: 14px;\n  line-height: 1.5;\n  box-sizing: border-box;\n}\n\n.ai-chat-widget *,\n.modal-overlay *,\n.image-lightbox-modal * {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}\n\n.ai-chat-widget :where(a),\n.modal-overlay :where(a) {\n  text-decoration: none;\n  color: inherit;\n  transition: all 0.2s ease;\n}\n\n.ai-chat-widget :where(button),\n.modal-overlay :where(button) {\n  font-family: var(--font-main);\n  cursor: pointer;\n  border: none;\n  outline: none;\n  transition: all 0.2s ease;\n}\n\n/* Animations */\n@keyframes fadeIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n\n@keyframes slideUp {\n  from { opacity: 0; transform: translateY(16px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n@keyframes pulseLauncher {\n  0% { transform: scale(1); opacity: 0.8; }\n  50% { transform: scale(1.35); opacity: 0; }\n  100% { transform: scale(1); opacity: 0; }\n}\n\n@keyframes typingDot {\n  0%, 60%, 100% { transform: translateY(0); }\n  30% { transform: translateY(-5px); }\n}\n\n/* Ensure ultra-high z-index for embedding on top of any CMS navbar */\n.ai-chat-widget {\n  z-index: 999999 !important;\n}\n\n.modal-overlay {\n  z-index: 9999999 !important;\n}\n\n.image-lightbox-modal {\n  z-index: 99999999 !important;\n}\n\n\n/* ==========================================================================\n   POPUP MODALS & TICKET FORM\n   ========================================================================== */\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(15, 23, 42, 0.65);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: none;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n}\n\n.modal-overlay.active {\n  display: flex;\n  animation: fadeIn 0.25s ease-out;\n}\n\n.modal-overlay .modal-card {\n  background: #ffffff;\n  border-radius: 14px;\n  width: 100%;\n  max-width: 620px;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);\n  overflow: hidden;\n  display: none;\n}\n\n.modal-overlay .modal-card.show, #ticketModal .modal-overlay .modal-card {\n  display: block;\n}\n\n.modal-overlay .modal-header {\n  background: var(--primary-navy);\n  color: white;\n  padding: 16px 22px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.modal-overlay .modal-header h3 {\n  font-family: var(--font-main);\n  font-size: 15px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.modal-overlay .modal-close {\n  background: transparent;\n  color: #cbd5e1;\n  font-size: 24px;\n}\n\n.modal-overlay .modal-close:hover {\n  color: white;\n}\n\n.modal-overlay .modal-body {\n  padding: 20px 24px;\n  max-height: 75vh;\n  overflow-y: auto;\n}\n\n.guide-item {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 14px;\n  border-radius: 8px;\n  border: 1px solid #f1f5f9;\n  margin-bottom: 12px;\n  transition: all 0.2s ease;\n  cursor: pointer;\n}\n\n.guide-item:hover {\n  background: #f8fafc;\n  border-color: #38bdf8;\n  transform: translateX(4px);\n}\n\n.guide-item i {\n  font-size: 22px;\n  color: var(--active-blue);\n  width: 32px;\n  text-align: center;\n}\n\n.guide-item strong {\n  display: block;\n  font-size: 13.5px;\n  color: var(--primary-navy);\n  margin-bottom: 2px;\n}\n\n.guide-item p {\n  font-size: 12px;\n  color: var(--text-muted);\n}\n\n.btn-sm {\n  margin-left: auto;\n  background: #eff6ff;\n  color: var(--active-blue);\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n\n/* Form Styles for Ticket */\n.modal-overlay .form-group {\n  margin-bottom: 14px;\n}\n\n.modal-overlay .form-group label {\n  display: block;\n  font-size: 12.5px;\n  font-weight: 600;\n  margin-bottom: 5px;\n  color: var(--primary-navy);\n}\n\n.modal-overlay .form-group input, .modal-overlay .form-group select, .modal-overlay .form-group textarea {\n  width: 100%;\n  padding: 8px 12px;\n  font-size: 13px;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-family: inherit;\n  outline: none;\n}\n\n.modal-overlay .form-group input:focus, .modal-overlay .form-group select:focus, .modal-overlay .form-group textarea:focus {\n  border-color: var(--active-blue);\n  box-shadow: 0 0 0 3px rgba(0, 114, 188, 0.15);\n}\n\n.modal-overlay .form-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n\n.modal-overlay .modal-form-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 20px;\n}\n\n.modal-overlay .btn-cancel {\n  background: #f1f5f9;\n  color: #475569;\n  padding: 8px 16px;\n  border-radius: 6px;\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.modal-overlay .btn-submit-ticket {\n  background: var(--active-blue);\n  color: white;\n  padding: 8px 20px;\n  border-radius: 6px;\n  font-size: 13px;\n  font-weight: 700;\n}\n\n.modal-overlay .btn-submit-ticket:hover {\n  background: var(--active-blue-hover);\n}\n\n/* ==========================================================================\n   AI CHATBOT WIDGET - REDESIGNED SPECIFICALLY FOR HIU IT\n   ========================================================================== */\n.ai-chat-widget {\n  position: fixed;\n  bottom: 65px; /* Above promo bar */\n  right: 25px;\n  z-index: 999;\n}\n\n/* Floating Launcher Button */\n.chat-launcher {\n  background: linear-gradient(135deg, var(--hiu-red), #990011);\n  color: white;\n  border-radius: 40px;\n  padding: 8px 18px 8px 12px;\n  box-shadow: 0 10px 25px rgba(200, 16, 46, 0.45);\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  cursor: pointer;\n  position: relative;\n  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n.chat-launcher:hover {\n  transform: translateY(-3px) scale(1.03);\n  box-shadow: 0 14px 30px rgba(200, 16, 46, 0.55);\n}\n\n.launcher-icon {\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n}\n\n.launcher-content {\n  display: flex;\n  flex-direction: column;\n  text-align: left;\n}\n\n.launcher-label {\n  font-family: var(--font-main);\n  font-weight: 700;\n  font-size: 13.5px;\n  letter-spacing: 0.3px;\n  line-height: 1.15;\n}\n\n.launcher-sub {\n  font-size: 10px;\n  opacity: 0.85;\n}\n\n.online-indicator {\n  width: 10px;\n  height: 10px;\n  background: #22c55e;\n  border: 2px solid white;\n  border-radius: 50%;\n  position: absolute;\n  top: 6px;\n  right: 10px;\n}\n\n.launcher-pulse {\n  position: absolute;\n  top: -4px;\n  left: -4px;\n  right: -4px;\n  bottom: -4px;\n  border-radius: 44px;\n  border: 2px solid rgba(200, 16, 46, 0.6);\n  animation: pulseRing 2s cubic-bezier(0.24, 0, 0.38, 1) infinite;\n  pointer-events: none;\n}\n\n@keyframes pulseRing {\n  0% { transform: scale(0.95); opacity: 0.8; }\n  50% { transform: scale(1.06); opacity: 0.2; }\n  100% { transform: scale(1.12); opacity: 0; }\n}\n\n/* Chat Window Box */\n.ai-chat-widget.open .chat-launcher,\n.ai-chat-widget:has(.chat-window.open) .chat-launcher,\n.chat-launcher.chat-active {\n  display: none !important;\n}\n\n.chat-window {\n  position: absolute;\n  bottom: 0;\n  right: 0;\n  width: 420px;\n  height: 610px;\n  max-height: calc(100vh - 90px);\n  background: #ffffff !important;\n  border-radius: 18px;\n  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.25);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  border: 1px solid var(--border-color);\n  transform: scale(0.92) translateY(20px);\n  opacity: 0;\n  visibility: hidden;\n  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n  transform-origin: bottom right;\n  z-index: 1000;\n}\n\n.chat-window.open {\n  transform: scale(1) translateY(0);\n  opacity: 1 !important;\n  visibility: visible !important;\n}\n\n/* Chat Header */\n.chat-header {\n  background: linear-gradient(135deg, var(--primary-navy), #0f396e);\n  color: white;\n  padding: 12px 16px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.header-bot-info {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.bot-avatar {\n  width: 36px;\n  height: 36px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  border: 1.5px solid rgba(255, 255, 255, 0.3);\n}\n\n.bot-status-text h4 {\n  font-family: var(--font-main);\n  font-size: 14px;\n  font-weight: 700;\n  line-height: 1.2;\n  margin: 0;\n  padding: 0;\n}\n\n.bot-status-text p {\n  font-size: 10.5px;\n  color: #93c5fd;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  margin: 2px 0 0 0;\n  padding: 0;\n}\n\n.dot-online {\n  width: 7px;\n  height: 7px;\n  background: #4ade80;\n  border-radius: 50%;\n  display: inline-block;\n}\n\n.header-actions {\n  display: flex;\n  gap: 6px;\n}\n\n.btn-header-action {\n  background: rgba(255, 255, 255, 0.12);\n  color: white;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  font-size: 12.5px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.btn-header-action:hover {\n  background: rgba(255, 255, 255, 0.3);\n}\n\n/* Audience Role Selector Bar */\n.audience-selector {\n  display: flex;\n  background: #f1f5f9;\n  border-bottom: 1px solid var(--border-color);\n  padding: 6px 10px;\n  gap: 6px;\n}\n\n.audience-btn {\n  flex: 1;\n  background: white;\n  color: #475569;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 6px 4px;\n  border-radius: 6px;\n  border: 1px solid #cbd5e1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  white-space: nowrap;\n}\n\n.audience-btn.active {\n  background: var(--active-blue);\n  color: white;\n  border-color: var(--active-blue);\n}\n\n/* Quick Prompt Chips */\n.chat-chips-container {\n  background: #ffffff;\n  border-bottom: 1px solid #e2e8f0;\n  padding: 8px 10px;\n  display: flex;\n  gap: 6px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n\n.chat-chips-container::-webkit-scrollbar {\n  display: none;\n}\n\n.chip-btn {\n  background: #f8fafc;\n  color: #334155;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 5px 11px;\n  border-radius: 14px;\n  border: 1px solid #cbd5e1;\n  white-space: nowrap;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  flex-shrink: 0;\n}\n\n.chip-btn i {\n  color: var(--active-blue);\n}\n\n.chip-btn:hover {\n  background: var(--active-blue);\n  color: white;\n  border-color: var(--active-blue);\n}\n\n.chip-btn:hover i {\n  color: white;\n}\n\n/* Chat Body & Messages */\n.chat-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 14px;\n  background-color: #f8fafc;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.message-row {\n  display: flex;\n  gap: 8px;\n  max-width: 92%;\n}\n\n.bot-row {\n  align-self: flex-start;\n}\n\n.user-row {\n  align-self: flex-end;\n  flex-direction: row-reverse;\n}\n\n.msg-avatar {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background: var(--primary-navy);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n\n.user-row .msg-avatar {\n  background: var(--hiu-red);\n}\n\n.msg-bubble {\n  padding: 11px 13px;\n  border-radius: 12px;\n  font-size: 12.5px;\n  line-height: 1.5;\n  position: relative;\n  word-break: break-word;\n}\n\n.bot-bubble {\n  background: #ffffff;\n  color: #1e293b;\n  border: 1px solid #e2e8f0;\n  border-top-left-radius: 2px;\n  box-shadow: 0 2px 6px rgba(0,0,0,0.03);\n}\n\n.bot-bubble ul, .bot-bubble ol {\n  padding-left: 16px;\n  margin: 6px 0;\n}\n\n.bot-bubble li {\n  margin-bottom: 3px;\n}\n\n.bot-bubble code {\n  background: #f1f5f9;\n  padding: 2px 5px;\n  border-radius: 4px;\n  font-family: monospace;\n  font-size: 11.5px;\n  color: #0369a1;\n  border: 1px solid #e2e8f0;\n}\n\n.bot-bubble a {\n  color: var(--active-blue);\n  text-decoration: underline;\n  font-weight: 500;\n}\n\n.user-bubble {\n  background: var(--active-blue);\n  color: #ffffff;\n  border-top-right-radius: 2px;\n  box-shadow: 0 3px 10px rgba(0, 114, 188, 0.25);\n}\n\n.msg-time {\n  display: block;\n  font-size: 9.5px;\n  color: #94a3b8;\n  margin-top: 5px;\n  text-align: right;\n}\n\n.user-bubble .msg-time {\n  color: rgba(255, 255, 255, 0.7);\n}\n\n/* Typing Indicator Animation */\n.typing-bubble {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 10px 14px;\n}\n\n.typing-dot {\n  width: 5px;\n  height: 5px;\n  background: #94a3b8;\n  border-radius: 50%;\n  animation: typingBounce 1.4s infinite ease-in-out both;\n}\n\n.typing-dot:nth-child(1) { animation-delay: -0.32s; }\n.typing-dot:nth-child(2) { animation-delay: -0.16s; }\n\n@keyframes typingBounce {\n  0%, 80%, 100% { transform: scale(0); }\n  40% { transform: scale(1); }\n}\n\n/* Action Chips Inside Bot Response */\n.bot-action-links {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px dashed #e2e8f0;\n}\n\n.btn-bot-action {\n  background: #eff6ff;\n  color: var(--active-blue);\n  font-size: 11px;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 12px;\n  border: 1px solid #bfdbfe;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.btn-bot-action:hover {\n  background: var(--active-blue);\n  color: white;\n}\n\n/* Student Guide Link Callout Card inside Chat Bubble */\n.student-guide-callout {\n  margin-top: 10px;\n  background: #f0fdf4;\n  border: 1.5px solid #86efac;\n  border-radius: 10px;\n  padding: 10px 12px;\n  box-shadow: 0 2px 6px rgba(34, 197, 94, 0.08);\n}\n\n.sg-callout-header {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #15803d;\n  font-weight: 700;\n  font-size: 11.5px;\n  margin-bottom: 4px;\n}\n\n.sg-callout-header i {\n  font-size: 14px;\n}\n\n.sg-callout-body {\n  font-size: 11px;\n  color: #166534;\n  margin-bottom: 8px;\n  line-height: 1.4;\n}\n\n.btn-open-student-guide {\n  background: #16a34a;\n  color: #ffffff !important;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 6px 12px;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  text-decoration: none !important;\n  box-shadow: 0 2px 6px rgba(22, 163, 74, 0.25);\n  transition: all 0.2s ease;\n}\n\n.btn-open-student-guide:hover {\n  background: #15803d;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 10px rgba(22, 163, 74, 0.35);\n  color: #ffffff !important;\n}\n\n/* Faculty Guide Link Callout Card inside Chat Bubble */\n.faculty-guide-callout {\n  margin-top: 10px;\n  background: #fffbeb;\n  border: 1.5px solid #fcd34d;\n  border-radius: 10px;\n  padding: 10px 12px;\n  box-shadow: 0 2px 6px rgba(217, 119, 6, 0.08);\n}\n\n.fg-callout-header {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #b45309;\n  font-weight: 700;\n  font-size: 11.5px;\n  margin-bottom: 4px;\n}\n\n.fg-callout-header i {\n  font-size: 14px;\n}\n\n.fg-callout-body {\n  font-size: 11px;\n  color: #92400e;\n  margin-bottom: 8px;\n  line-height: 1.4;\n}\n\n.btn-open-faculty-guide {\n  background: #d97706;\n  color: #ffffff !important;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 6px 12px;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  text-decoration: none !important;\n  box-shadow: 0 2px 6px rgba(217, 119, 6, 0.25);\n  transition: all 0.2s ease;\n}\n\n.btn-open-faculty-guide:hover {\n  background: #b45309;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 10px rgba(217, 119, 6, 0.35);\n  color: #ffffff !important;\n}\n\n/* ==============================================================\n   INTERACTIVE ROLE SELECTION (SINH VIÊN HOẶC GIẢNG VIÊN)\n   ============================================================== */\n.role-selection-box {\n  margin-top: 10px;\n  background: #f8fafc;\n  border: 1.5px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 12px;\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.04);\n}\n\n.role-title {\n  font-size: 12.5px;\n  color: var(--primary-navy);\n  margin-bottom: 10px !important;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-weight: 700;\n}\n\n.role-btn-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 8px;\n}\n\n.btn-select-role {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 14px;\n  border-radius: 10px;\n  border: 1.5px solid transparent;\n  text-align: left;\n  cursor: pointer;\n  transition: all 0.25s ease;\n  width: 100%;\n}\n\n.btn-role-student {\n  background: #eff6ff;\n  border-color: #93c5fd;\n  color: #1e3a8a;\n}\n\n.btn-role-student:hover {\n  background: #dbeafe;\n  border-color: #2563eb;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.18);\n}\n\n.btn-role-student .role-icon-box {\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: #2563eb;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 17px;\n  flex-shrink: 0;\n  box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25);\n}\n\n.btn-role-faculty {\n  background: #fffbeb;\n  border-color: #fde68a;\n  color: #78350f;\n}\n\n.btn-role-faculty:hover {\n  background: #fef3c7;\n  border-color: #d97706;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(217, 119, 6, 0.18);\n}\n\n.btn-role-faculty .role-icon-box {\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: #d97706;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 17px;\n  flex-shrink: 0;\n  box-shadow: 0 2px 6px rgba(217, 119, 6, 0.25);\n}\n\n.role-desc-text {\n  display: flex;\n  flex-direction: column;\n}\n\n.role-desc-text strong {\n  font-size: 13.5px;\n  margin-bottom: 2px;\n}\n\n.role-desc-text small {\n  font-size: 11px;\n  opacity: 0.85;\n  line-height: 1.35;\n}\n\n/* User Role Current Badge in Header */\n.user-role-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 12px;\n  font-size: 10px;\n  font-weight: 700;\n  margin-left: 6px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  vertical-align: middle;\n}\n\n.badge-student {\n  background: #2563eb;\n  color: white;\n  box-shadow: 0 1px 4px rgba(37, 99, 235, 0.3);\n}\n\n.badge-faculty {\n  background: #d97706;\n  color: white;\n  box-shadow: 0 1px 4px rgba(217, 119, 6, 0.3);\n}\n\n.btn-switch-role {\n  background: rgba(255, 255, 255, 0.2);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  color: white;\n  padding: 2px 8px;\n  border-radius: 10px;\n  font-size: 10px;\n  font-weight: 600;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  transition: all 0.2s ease;\n  margin-left: 6px;\n  vertical-align: middle;\n}\n\n.btn-switch-role:hover {\n  background: white;\n  color: var(--primary-navy);\n}\n\n/* Quick Action Bar under Chat Body */\n.chat-quick-actions {\n  display: flex;\n  background: #f8fafc;\n  padding: 6px 12px;\n  border-top: 1px solid #e2e8f0;\n  gap: 6px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n\n.chat-quick-actions::-webkit-scrollbar {\n  display: none;\n}\n\n.action-pill {\n  background: white;\n  border: 1px solid #cbd5e1;\n  color: #334155;\n  font-size: 10.5px;\n  font-weight: 600;\n  padding: 3px 8px;\n  border-radius: 12px;\n  white-space: nowrap;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.action-pill i {\n  color: var(--active-blue);\n}\n\n.action-pill:hover {\n  border-color: var(--active-blue);\n  color: var(--active-blue);\n}\n\n.ticket-pill {\n  background: #fee2e2;\n  border-color: #fca5a5;\n  color: var(--hiu-red);\n}\n\n.ticket-pill i {\n  color: var(--hiu-red);\n}\n\n/* Chat Footer & Input */\n.chat-footer {\n  padding: 10px 12px 8px;\n  background: #ffffff;\n  border-top: 1px solid var(--border-color);\n}\n\n.chat-input-wrapper {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: #f1f5f9;\n  border-radius: 25px;\n  padding: 3px 5px 3px 12px;\n  border: 1px solid #cbd5e1;\n}\n\n.chat-input-wrapper:focus-within {\n  border-color: var(--active-blue);\n  background: #ffffff;\n  box-shadow: 0 0 0 3px rgba(0, 114, 188, 0.15);\n}\n\n.chat-input-wrapper input {\n  flex: 1;\n  border: none;\n  background: transparent;\n  outline: none;\n  font-size: 12.5px;\n  color: var(--text-dark);\n}\n\n.btn-send {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background: var(--active-blue);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n}\n\n.btn-send:hover {\n  background: var(--active-blue-hover);\n  transform: scale(1.05);\n}\n\n.chat-powered {\n  text-align: center;\n  margin-top: 5px;\n  font-size: 10px;\n  color: #94a3b8;\n}\n\n/* Role Selection Mode: Khi người dùng mở chatbox lên thì CHỈ CÓ CHỌN THÔI, ẨN HOÀN TOÀN thanh chat phía dưới */\n.chat-window.role-selection-mode .chat-footer,\n.chat-window.role-selection-mode .chat-quick-actions,\n.chat-window.role-selection-mode .chat-chips-container {\n  display: none !important;\n}\n\n.chat-window.role-selection-mode .chat-body {\n  flex: 1 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  justify-content: center !important;\n  align-items: center !important;\n  padding: 24px 16px !important;\n  background: #ffffff !important;\n}\n\n.chat-window.role-selection-mode .welcome-role-row {\n  max-width: 100% !important;\n  width: 100% !important;\n  margin: auto 0 !important;\n}\n\n.chat-window.role-selection-mode .welcome-role-row .msg-bubble {\n  width: 100% !important;\n  max-width: 100% !important;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08) !important;\n  border: 1px solid #e2e8f0 !important;\n  border-radius: 16px !important;\n  padding: 20px 18px !important;\n}\n\n/* Scrollable Container Wrapper with Nav Buttons (Nút cuộn trái/phải & kéo sang) */\n.scrollable-container-wrapper {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  gap: 4px;\n}\n\n.chips-wrapper {\n  background: #ffffff;\n  border-bottom: 1px solid #e2e8f0;\n  padding: 4px 6px;\n}\n\n.quick-actions-wrapper {\n  background: #f8fafc;\n  border-top: 1px solid #e2e8f0;\n  padding: 4px 6px;\n}\n\n.scrollable-container-wrapper .chat-chips-container {\n  flex: 1;\n  border-bottom: none;\n  padding: 4px 2px;\n  overflow-x: auto;\n  scroll-behavior: smooth;\n  cursor: grab;\n  scrollbar-width: none;\n}\n.scrollable-container-wrapper .chat-chips-container::-webkit-scrollbar {\n  display: none;\n}\n\n.scrollable-container-wrapper .chat-quick-actions {\n  flex: 1;\n  border-top: none;\n  padding: 4px 2px;\n  overflow-x: auto;\n  scroll-behavior: smooth;\n  cursor: grab;\n  scrollbar-width: none;\n}\n.scrollable-container-wrapper .chat-quick-actions::-webkit-scrollbar {\n  display: none;\n}\n\n.scrollable-container-wrapper .chat-chips-container.dragging,\n.scrollable-container-wrapper .chat-quick-actions.dragging {\n  cursor: grabbing;\n  user-select: none;\n}\n\n.btn-scroll-nav {\n  width: 22px;\n  height: 22px;\n  min-width: 22px;\n  border-radius: 50%;\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  color: #1e3a8a;\n  font-size: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n  padding: 0;\n  flex-shrink: 0;\n  z-index: 2;\n}\n\n.btn-scroll-nav:hover {\n  background: #1e3a8a;\n  color: #ffffff;\n  border-color: #1e3a8a;\n  transform: scale(1.12);\n}\n\n.btn-scroll-nav:active {\n  transform: scale(0.92);\n}\n\n/* Hide wrappers in role-selection-mode */\n.chat-window.role-selection-mode .chips-wrapper,\n.chat-window.role-selection-mode .quick-actions-wrapper {\n  display: none !important;\n}\n\n\n/* ==========================================================================\n   TÍCH HỢP PHIẾU HỖ TRỢ & CSDL TỪ DỰ ÁN XÂY DỰNG WEBSITE TRƯỜNG HIU\n   ========================================================================== */\n\n/* Image Preview Bar */\n.image-preview-bar {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 12px;\n  background: #F8FAFC;\n  border-radius: 8px;\n  border: 1.5px dashed #CBD5E1;\n  animation: fadeIn 0.2s ease;\n  box-sizing: border-box;\n  max-width: 100%;\n}\n\n.preview-thumbs-container {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  overflow-x: auto;\n  flex: 1;\n  min-width: 0;\n  max-width: 340px;\n  padding: 4px 0;\n}\n\n.preview-thumbs-container::-webkit-scrollbar {\n  height: 4px;\n}\n\n.preview-thumbs-container::-webkit-scrollbar-thumb {\n  background: #CBD5E1;\n  border-radius: 4px;\n}\n\n/* Thumbnail khung xem trước tệp đính kèm (Ảnh & Video) */\n.preview-thumb-box,\n.preview-thumb-item {\n  position: relative;\n  width: 52px;\n  height: 52px;\n  min-width: 52px;\n  min-height: 52px;\n  max-width: 52px;\n  max-height: 52px;\n  border-radius: 8px;\n  overflow: hidden;\n  border: 1.5px solid #CBD5E1;\n  flex-shrink: 0;\n  cursor: pointer;\n  background: #0F172A;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  transition: transform 0.15s ease, border-color 0.15s ease;\n}\n\n.preview-thumb-box:hover,\n.preview-thumb-item:hover {\n  transform: scale(1.06);\n  border-color: #A51D24;\n}\n\n.preview-thumb-box img,\n.preview-thumb-item img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.preview-thumb-box video,\n.preview-thumb-item video {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  pointer-events: none;\n}\n\n.thumb-video-icon {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: 22px;\n  height: 22px;\n  background: rgba(15, 23, 42, 0.75);\n  color: #FFFFFF;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.65rem;\n  pointer-events: none;\n}\n\n.btn-remove-thumb {\n  position: absolute;\n  top: 2px;\n  right: 2px;\n  width: 18px;\n  height: 18px;\n  background: rgba(15, 23, 42, 0.8);\n  color: #FFFFFF;\n  border: none;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.7rem;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  z-index: 2;\n  padding: 0;\n  line-height: 1;\n}\n\n.btn-remove-thumb:hover {\n  background: #DC2626;\n  transform: scale(1.15);\n}\n\n.preview-info {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  flex-shrink: 0;\n}\n\n.preview-filename {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #334155;\n  white-space: nowrap;\n}\n\n.preview-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.btn-clear-all-images {\n  background: #FEE2E2;\n  border: 1px solid #FCA5A5;\n  color: #DC2626;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 3px 8px;\n  border-radius: 4px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  transition: all 0.15s ease;\n}\n\n.btn-clear-all-images:hover {\n  background: #DC2626;\n  color: #FFFFFF;\n}\n\n/* Ticket Card Thumbnails Row */\n.ticket-thumbnails-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 4px;\n}\n\n.ticket-thumb-item {\n  position: relative;\n  width: 52px;\n  height: 52px;\n  min-width: 52px;\n  min-height: 52px;\n  max-width: 52px;\n  max-height: 52px;\n  border-radius: 6px;\n  overflow: hidden;\n  border: 1.5px solid #CBD5E1;\n  cursor: pointer;\n  transition: transform 0.15s ease, border-color 0.15s ease;\n  flex-shrink: 0;\n  background: #0F172A;\n}\n\n.ticket-thumb-item:hover {\n  transform: scale(1.08);\n  border-color: var(--hiu-red);\n}\n\n.ticket-thumb-item img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n/* Ticket Card Video Row */\n.ticket-videos-row {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-top: 4px;\n}\n\n.ticket-video-item {\n  border-radius: 8px;\n  overflow: hidden;\n  background: #F8FAFC;\n  border: 1px solid #E2E8F0;\n  padding: 4px;\n  cursor: pointer;\n  max-width: 260px;\n}\n\n.ticket-video-item video {\n  width: 100%;\n  height: 120px;\n  max-height: 140px;\n  object-fit: cover;\n  display: block;\n  border-radius: 6px;\n  background: #000;\n}\n\n/* Lightbox Modal */\n.image-lightbox-modal {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.85);\n  z-index: 999999;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  backdrop-filter: blur(4px);\n  animation: fadeIn 0.2s ease;\n}\n\n.image-lightbox-modal img {\n  max-width: 90vw;\n  max-height: 88vh;\n  border-radius: 8px;\n  box-shadow: 0 10px 40px rgba(0,0,0,0.6);\n  object-fit: contain;\n}\n\n.image-lightbox-modal video {\n  max-width: 90vw;\n  max-height: 88vh;\n  border-radius: 8px;\n  box-shadow: 0 10px 40px rgba(0,0,0,0.6);\n  object-fit: contain;\n  background: #000;\n}\n\n.lightbox-close {\n  position: absolute;\n  top: 18px;\n  right: 25px;\n  color: #fff;\n  font-size: 2.2rem;\n  font-weight: bold;\n  cursor: pointer;\n  transition: var(--transition);\n}\n\n.lightbox-close:hover {\n  color: #FCA5A5;\n  transform: scale(1.1);\n}\n\n/* Ticket Card in Chat Message */\n.hiu-ticket-card {\n  background: var(--hiu-white);\n  border: 1.5px solid #FCA5A5;\n  border-radius: 14px;\n  box-shadow: 0 4px 16px rgba(165, 29, 36, 0.09);\n  margin-top: 10px;\n  overflow: hidden;\n  animation: fadeIn 0.3s ease;\n}\n\n.ticket-header {\n  background: linear-gradient(135deg, #991B1B, #7F1D1D);\n  color: var(--hiu-white);\n  padding: 10px 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n\n.ticket-brand {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  font-size: 0.82rem;\n  font-weight: 800;\n  letter-spacing: 0.4px;\n  text-align: center;\n  width: 100%;\n}\n\n.ticket-brand i {\n  color: var(--hiu-gold);\n  font-size: 0.9rem;\n}\n\n.ticket-brand span {\n  white-space: nowrap;\n}\n\n.ticket-body {\n  padding: 12px 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  font-size: 0.82rem;\n  background: #FFF;\n}\n\n.ticket-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 12px;\n}\n\n.ticket-row.question {\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 4px;\n  margin-top: 2px;\n}\n\n.ticket-lbl {\n  color: var(--hiu-muted);\n  font-weight: 600;\n  flex-shrink: 0;\n}\n\n.ticket-val {\n  color: var(--hiu-navy);\n  text-align: right;\n  word-break: break-word;\n}\n\n.ticket-val.ticket-code {\n  font-family: monospace;\n  background: #FEE2E2;\n  color: #991B1B;\n  font-weight: 800;\n  padding: 2px 7px;\n  border-radius: 4px;\n  font-size: 0.85rem;\n}\n\n.ticket-question-box {\n  background: #F8FAFC;\n  border-left: 3px solid var(--hiu-red);\n  padding: 8px 12px;\n  border-radius: 4px;\n  width: 100%;\n  color: var(--hiu-slate);\n  font-style: italic;\n  font-size: 0.82rem;\n  line-height: 1.45;\n  box-sizing: border-box;\n}\n\n.ticket-footer {\n  background: #FEF2F2;\n  border-top: 1px solid #FEE2E2;\n  padding: 8px 14px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.ticket-footer.is-cancelled,\n.ticket-footer:has(.ticket-cancelled-pill) {\n  justify-content: center;\n  text-align: center;\n}\n\n.ticket-status-pill {\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: #047857;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n\n.btn-download-ticket,\n.btn-cancel-ticket {\n  background: #DC2626;\n  color: var(--hiu-white);\n  border: 1px solid #B91C1C;\n  padding: 5px 11px;\n  border-radius: 6px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--transition);\n}\n\n.btn-cancel-ticket:hover {\n  background: #991B1B;\n  border-color: #7F1D1D;\n  transform: translateY(-1px);\n}\n\n.ticket-cancelled-pill {\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: #DC2626;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  background: #FEE2E2;\n  padding: 5px 14px;\n  border-radius: 6px;\n  border: 1px solid #FCA5A5;\n  text-align: center;\n}\n\n.ticket-footer .ticket-cancelled-pill {\n  margin: 0 auto;\n}\n\n/* -------------------------------------------------------------\n   TICKETS VIEWER MODAL\n   ------------------------------------------------------------- */\n.hiu-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.65);\n  backdrop-filter: blur(4px);\n  z-index: 20000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  animation: fadeIn 0.2s ease;\n}\n\n.hiu-modal-box {\n  background: var(--hiu-white);\n  width: 100%;\n  max-width: 620px;\n  max-height: 88vh;\n  border-radius: var(--radius-lg);\n  box-shadow: var(--shadow-xl);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  border: 1px solid var(--hiu-border);\n}\n\n/* Google Sheets / Excel Online Sync Card */\n.sheets-sync-card {\n  background: #F0FDF4;\n  border: 1px solid #BBF7D0;\n  border-radius: var(--radius-md);\n  padding: 12px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.sheets-sync-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.sheets-sync-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.88rem;\n  color: #166534;\n}\n\n.sheets-sync-badge {\n  font-size: 0.72rem;\n  padding: 3px 8px;\n  border-radius: 12px;\n  font-weight: 600;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n\n.sheets-sync-badge.active {\n  background: #DCFCE7;\n  color: #15803D;\n  border: 1px solid #86EFAC;\n}\n\n.sheets-sync-badge.inactive {\n  background: #F1F5F9;\n  color: #64748B;\n  border: 1px solid #CBD5E1;\n}\n\n.tickets-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.ticket-item-card {\n  background: var(--hiu-white);\n  border: 1px solid var(--hiu-border);\n  border-radius: var(--radius-md);\n  padding: 14px 16px;\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  transition: var(--transition);\n}\n\n.ticket-item-card:hover {\n  border-color: var(--hiu-red);\n  box-shadow: var(--shadow-md);\n}\n\n.ticket-item-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px dashed var(--hiu-border);\n  padding-bottom: 8px;\n}\n\n.ticket-item-id {\n  font-family: monospace;\n  font-weight: 800;\n  color: var(--hiu-red);\n  font-size: 0.9rem;\n}\n\n.ticket-item-time {\n  font-size: 0.76rem;\n  color: var(--hiu-muted);\n}\n\n.ticket-item-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px 14px;\n  font-size: 0.84rem;\n}\n\n.ticket-item-question {\n  background: #F1F5F9;\n  padding: 8px 12px;\n  border-radius: 6px;\n  font-size: 0.84rem;\n  color: var(--hiu-slate);\n  font-style: italic;\n  line-height: 1.4;\n}\n\n.btn-modal-action {\n  padding: 9px 18px;\n  border-radius: var(--radius-sm);\n  font-weight: 700;\n  font-size: 0.85rem;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  border: none;\n  transition: var(--transition);\n}\n\n.btn-modal-action.clear {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n\n.btn-modal-action.clear:hover {\n  background: #FCA5A5;\n}\n\n.btn-modal-action.primary {\n  background: var(--hiu-red);\n  color: var(--hiu-white);\n}\n\n.btn-modal-action.primary:hover {\n  background: var(--hiu-red-dark);\n}\n\n.tickets-empty-state {\n  text-align: center;\n  padding: 40px 20px;\n  color: var(--hiu-muted);\n}\n\n.tickets-empty-state i {\n  font-size: 2.5rem;\n  color: #CBD5E1;\n  margin-bottom: 12px;\n}\n\n/* Database Management Modal Enhancements */\n.db-stats-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 10px;\n  background: var(--hiu-white);\n  padding: 10px 14px;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--hiu-border);\n}\n\n.db-stats-info {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 0.85rem;\n  color: var(--hiu-slate);\n}\n\n.db-search-box {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: #F8FAFC;\n  border: 1px solid var(--hiu-border);\n  border-radius: var(--radius-sm);\n  padding: 6px 12px;\n  flex: 1;\n  max-width: 280px;\n}\n\n.db-search-box input {\n  border: none;\n  background: transparent;\n  outline: none;\n  font-size: 0.82rem;\n  width: 100%;\n  color: var(--hiu-navy);\n}\n\n.ticket-item-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n/* =========================================================\n   GOOGLE SHEETS / EXCEL ONLINE REAL-TIME SYNC\n   ========================================================= */\n.sheets-sync-card {\n  background: linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%);\n  border: 1px solid #86EFAC;\n  border-radius: var(--radius-md);\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.sheets-sync-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.sheets-sync-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.88rem;\n  color: #166534;\n}\n\n.sheets-sync-badge {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: var(--radius-full);\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  transition: all 0.2s ease;\n}\n\n.sheets-sync-badge.active {\n  background: #16A34A;\n  color: #FFFFFF;\n  box-shadow: 0 2px 6px rgba(22, 163, 74, 0.25);\n}\n\n.sheets-sync-badge.inactive {\n  background: #E2E8F0;\n  color: #64748B;\n}\n\n.sheets-sync-body {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n\n/* Modal Ticket Form Expanded */\n.modal-ticket-expanded {\n  max-width: 680px !important;\n  width: 95% !important;\n  max-height: 90vh !important;\n  display: flex !important;\n  flex-direction: column !important;\n}\n\n.modal-ticket-expanded .modal-body {\n  overflow-y: auto !important;\n  max-height: calc(90vh - 70px) !important;\n  padding: 18px 22px !important;\n}\n\n#ticketModal .modal-header {\n  background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);\n  color: #FFFFFF;\n  padding: 16px 22px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.modal-header-title {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\n.modal-header-title i {\n  font-size: 1.5rem;\n  color: #EF4444; /* Đỏ sáng nổi bật, nhận diện thương hiệu HIU */\n  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.25));\n}\n\n.modal-header-title h3 {\n  margin: 0;\n  font-size: 1.12rem;\n  font-weight: 700;\n  color: #FFFFFF !important; /* Màu trắng sáng tuyệt đối, cực kỳ rõ nét và dễ nhìn */\n  letter-spacing: -0.2px;\n  line-height: 1.35;\n}\n\n.modal-subtext {\n  font-size: 0.8rem;\n  color: #CBD5E1 !important; /* Màu xám sáng dịu mắt, dễ đọc trên nền tối */\n  display: block;\n  margin-top: 3px;\n  font-weight: 400;\n  opacity: 0.95;\n}\n\n.modal-header .modal-close {\n  background: transparent;\n  color: #E2E8F0;\n  font-size: 26px;\n  border: none;\n  cursor: pointer;\n  line-height: 1;\n  padding: 4px 8px;\n  border-radius: 6px;\n  transition: all 0.2s ease;\n}\n\n.modal-header .modal-close:hover {\n  color: #FFFFFF;\n  background: rgba(255, 255, 255, 0.15);\n}\n\n.required-star {\n  color: #EF4444;\n  font-weight: bold;\n}\n\n/* Notice Box inside Ticket Modal */\n.onboard-notice-box {\n  background: #FFFBEB;\n  border: 1px solid #FCD34D;\n  border-left: 4px solid #F59E0B;\n  border-radius: 8px;\n  padding: 10px 14px;\n  margin-bottom: 16px;\n  font-size: 0.85rem;\n}\n\n.notice-header {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-weight: 700;\n  color: #B45309;\n  margin-bottom: 4px;\n  font-size: 0.88rem;\n}\n\n.onboard-notice-box p {\n  margin: 0 0 6px 0;\n  color: #78350F;\n  line-height: 1.4;\n}\n\n.notice-contacts {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4px 12px;\n  font-size: 0.78rem;\n  color: #92400E;\n  margin-top: 6px;\n  padding-top: 6px;\n  border-top: 1px dashed #FDE68A;\n}\n\n.ticket-media-uploader {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.btn-attach-media {\n  background: #F1F5F9;\n  border: 1.5px dashed #94A3B8;\n  color: #334155;\n  padding: 8px 14px;\n  border-radius: 6px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  width: fit-content;\n  transition: all 0.2s ease;\n}\n\n.btn-attach-media:hover {\n  background: #E2E8F0;\n  border-color: #64748B;\n  color: #0F172A;\n}\n\n.media-hint-text {\n  font-size: 0.75rem;\n  color: #64748B;\n}\n\n/* Topbar DB button */\n.topbar-db-btn {\n  background: #0F172A;\n  color: #FFFFFF;\n  border: 1px solid #334155;\n  border-radius: 4px;\n  padding: 2px 8px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin-right: 6px;\n  transition: all 0.2s;\n}\n\n.topbar-db-btn:hover {\n  background: #1E293B;\n  border-color: #475569;\n}\n\n/* Khung hiển thị thông báo lỗi kiểm tra điều kiện form */\n.form-error-alert {\n  background: #FEE2E2;\n  border-left: 4px solid #A51D24;\n  color: #991B1B;\n  padding: 10px 14px;\n  font-size: 0.84rem;\n  border-radius: 6px;\n  display: none;\n  margin-bottom: 14px;\n  line-height: 1.5;\n  font-weight: 500;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n\n\n/* Responsive Chatbox & Modal */\n@media (max-width: 640px) {\n  .ai-chat-widget {\n    bottom: 16px !important;\n    right: 16px !important;\n  }\n  .chat-launcher .launcher-content {\n    display: none;\n  }\n  .chat-launcher {\n    padding: 12px;\n    border-radius: 50%;\n  }\n  .chat-window {\n    width: calc(100vw - 24px) !important;\n    right: -6px !important;\n    bottom: 74px !important;\n    max-height: calc(100vh - 90px) !important;\n  }\n  .modal-overlay {\n    padding: 10px !important;\n  }\n  .modal-overlay .modal-card {\n    max-height: 94vh !important;\n  }\n  .modal-overlay .form-row {\n    grid-template-columns: 1fr !important;\n    gap: 10px !important;\n  }\n}\n";

  function ensureExternalAssets() {
    // Tự động chèn CSS nội tại vào <head> nếu chưa có
    if (!document.getElementById('hiuChatboxInlineStyles')) {
      const styleEl = document.createElement('style');
      styleEl.id = 'hiuChatboxInlineStyles';
      styleEl.textContent = WIDGET_INLINE_CSS;
      document.head.appendChild(styleEl);
    }
    // Font Awesome 6
    if (!document.querySelector('link[href*="font-awesome"]')) {
      const faLink = document.createElement('link');
      faLink.rel = 'stylesheet';
      faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css';
      document.head.appendChild(faLink);
    }
    // Google Fonts: Montserrat & Roboto
    if (!document.querySelector('link[href*="Montserrat"]')) {
      const gfPreconnect1 = document.createElement('link');
      gfPreconnect1.rel = 'preconnect';
      gfPreconnect1.href = 'https://fonts.googleapis.com';
      document.head.appendChild(gfPreconnect1);

      const gfPreconnect2 = document.createElement('link');
      gfPreconnect2.rel = 'preconnect';
      gfPreconnect2.href = 'https://fonts.gstatic.com';
      gfPreconnect2.crossOrigin = 'anonymous';
      document.head.appendChild(gfPreconnect2);

      const gfLink = document.createElement('link');
      gfLink.rel = 'stylesheet';
      gfLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Roboto:wght@300;400;500;700&display=swap';
      document.head.appendChild(gfLink);
    }
  }

  // 2. TỰ ĐỘNG CHÈN KHUNG GIAO DIỆN CHATBOX NẾU CHƯA CÓ TRÊN TRANG
  const WIDGET_HTML_TEMPLATE = "<div class=\"ai-chat-widget\" id=\"aiChatWidget\">\n    <!-- Floating Launcher Button -->\n    <button class=\"chat-launcher\" id=\"chatLauncher\" title=\"Trợ lý AI Phòng CNTT HIU\" onclick=\"toggleChatWindow()\">\n      <div class=\"launcher-icon\">\n        <i class=\"fa-solid fa-headset\"></i>\n      </div>\n      <div class=\"launcher-pulse\"></div>\n      <div class=\"launcher-content\">\n        <span class=\"launcher-label\">Hỏi IT Office</span>\n        <span class=\"launcher-sub\">Giải đáp kỹ thuật 24/7</span>\n      </div>\n      <span class=\"online-indicator\"></span>\n    </button>\n\n    <!-- Chatbox Window -->\n    <div class=\"chat-window role-selection-mode\" id=\"chatWindow\">\n      <!-- Window Header -->\n      <div class=\"chat-header\">\n        <div class=\"header-bot-info\">\n          <div class=\"bot-avatar\">\n            <i class=\"fa-solid fa-robot\"></i>\n          </div>\n          <div class=\"bot-status-text\">\n            <h4>Phòng CNTT <span id=\"headerRoleBadge\"></span></h4>\n            <p><span class=\"dot-online\"></span> Trực tuyến - Phòng CNTT ĐH QT Hồng Bàng</p>\n          </div>\n        </div>\n        <div class=\"header-actions\">\n          <button class=\"btn-header-action\" id=\"ticketModalBtn\" title=\"Gửi phiếu yêu cầu kỹ thuật (Ticket)\">\n            <i class=\"fa-solid fa-ticket\"></i>\n          </button>\n          <button class=\"btn-header-action\" id=\"clearChatBtn\" title=\"Làm mới đoạn chat\">\n            <i class=\"fa-solid fa-rotate-right\"></i>\n          </button>\n          <button class=\"btn-header-action\" id=\"closeChatBtn\" title=\"Thu nhỏ\" onclick=\"closeChat()\">\n            <i class=\"fa-solid fa-xmark\"></i>\n          </button>\n        </div>\n      </div>\n      <!-- Quick Prompt Suggestions Bar with Scroll Buttons -->\n      <div class=\"scrollable-container-wrapper chips-wrapper\">\n        <button type=\"button\" class=\"btn-scroll-nav btn-scroll-left\" id=\"chipsScrollLeft\" title=\"Cuộn sang trái\" onclick=\"scrollContainer('chipsContainer', -200)\">\n          <i class=\"fa-solid fa-chevron-left\"></i>\n        </button>\n        <div class=\"chat-chips-container\" id=\"chipsContainer\">\n          <!-- Injected via JS based on role -->\n        </div>\n        <button type=\"button\" class=\"btn-scroll-nav btn-scroll-right\" id=\"chipsScrollRight\" title=\"Cuộn sang phải\" onclick=\"scrollContainer('chipsContainer', 200)\">\n          <i class=\"fa-solid fa-chevron-right\"></i>\n        </button>\n      </div>\n\n      <!-- Chat Messages Container -->\n      <div class=\"chat-body\" id=\"chatBody\">\n        <!-- Initial Welcome Message with Interactive Role Selection from AI -->\n        <div class=\"message-row bot-row welcome-role-row\">\n          <div class=\"msg-avatar\"><i class=\"fa-solid fa-robot\"></i></div>\n          <div class=\"msg-bubble bot-bubble\">\n            <p>👋 <strong>Xin chào! Tôi là Trợ lý AI Phòng Công nghệ thông tin HIU.</strong></p>\n            <p>Để tôi có thể tự động áp dụng <strong>tất cả câu trả lời, tài liệu và đường dẫn hướng dẫn chuẩn xác nhất</strong> cho bạn, xin vui lòng cho biết:</p>\n            \n            <div class=\"role-selection-box\">\n              <p class=\"role-title\"><i class=\"fa-solid fa-circle-question\"></i> <strong>Bạn là Giảng viên hay Sinh viên?</strong></p>\n              <div class=\"role-btn-grid\">\n                <button type=\"button\" class=\"btn-select-role btn-role-student\" onclick=\"setUserRole('student')\">\n                  <div class=\"role-icon-box\"><i class=\"fa-solid fa-graduation-cap\"></i></div>\n                  <div class=\"role-desc-text\">\n                    <strong>🎓 Tôi là Sinh viên</strong>\n                    <small>Mật khẩu Office 365, student.hiu.vn, học phí, đăng ký môn, E-learning</small>\n                  </div>\n                </button>\n                <button type=\"button\" class=\"btn-select-role btn-role-faculty\" onclick=\"setUserRole('faculty')\">\n                  <div class=\"role-icon-box\"><i class=\"fa-solid fa-chalkboard-user\"></i></div>\n                  <div class=\"role-desc-text\">\n                    <strong>👨‍🏫 Tôi là Giảng viên</strong>\n                    <small>Lịch giảng dạy, lecturer.hiu.vn, báo nghỉ/bù, điểm danh, vượt giờ, Teams</small>\n                  </div>\n                </button>\n              </div>\n            </div>\n            \n            <span class=\"msg-time\" id=\"welcomeTime\">Vừa xong</span>\n          </div>\n        </div>\n      </div>\n      <!-- Quick IT Action Bar with Scroll Buttons -->\n      <div class=\"scrollable-container-wrapper quick-actions-wrapper\">\n        <button type=\"button\" class=\"btn-scroll-nav btn-scroll-left\" id=\"actionsScrollLeft\" title=\"Cuộn sang trái\" onclick=\"scrollContainer('quickActionsContainer', -160)\">\n          <i class=\"fa-solid fa-chevron-left\"></i>\n        </button>\n        <div class=\"chat-quick-actions\" id=\"quickActionsContainer\">\n          <a href=\"https://hiu.vn/huong-dan-su-dung/huong-dan-danh-cho-sinh-vien/\" target=\"_blank\" class=\"action-pill\"><i class=\"fa-solid fa-graduation-cap\"></i> HD Sinh viên</a>\n          <a href=\"https://hiu.vn/huong-dan-su-dung/huong-dan-danh-cho-giang-vien/\" target=\"_blank\" class=\"action-pill\"><i class=\"fa-solid fa-chalkboard-user\"></i> HD Giảng viên</a>\n          <a href=\"https://student.hiu.vn\" target=\"_blank\" class=\"action-pill\"><i class=\"fa-solid fa-globe\"></i> student.hiu.vn</a>\n          <a href=\"https://lecturer.hiu.vn\" target=\"_blank\" class=\"action-pill\"><i class=\"fa-solid fa-globe\"></i> lecturer.hiu.vn</a>\n          <a href=\"mailto:itoffice@hiu.vn\" class=\"action-pill\"><i class=\"fa-solid fa-envelope\"></i> itoffice@hiu.vn</a>\n          <button type=\"button\" class=\"action-pill ticket-pill\" onclick=\"openTicketForm()\"><i class=\"fa-solid fa-ticket\"></i> Tạo Ticket</button>\n        </div>\n        <button type=\"button\" class=\"btn-scroll-nav btn-scroll-right\" id=\"actionsScrollRight\" title=\"Cuộn sang phải\" onclick=\"scrollContainer('quickActionsContainer', 160)\">\n          <i class=\"fa-solid fa-chevron-right\"></i>\n        </button>\n      </div>\n\n      <!-- Chat Input Area -->\n      <div class=\"chat-footer\">\n        <form id=\"chatForm\" class=\"chat-input-wrapper\">\n          <input \n            type=\"text\" \n            id=\"chatInput\" \n            placeholder=\"Hỏi về Office 365, pass student, Teams, OneUni...\" \n            autocomplete=\"off\"\n            required\n          >\n          <button type=\"submit\" id=\"sendBtn\" class=\"btn-send\" title=\"Gửi câu hỏi\">\n            <i class=\"fa-solid fa-paper-plane\"></i>\n          </button>\n        </form>\n        <div class=\"chat-powered\">\n          <span>Phòng Công nghệ thông tin HIU | Hotline: 028.7308.3456 (ext 3435)</span>\n        </div>\n      </div>\n\n    </div>\n  </div>\n<div class=\"modal-overlay\" id=\"ticketModal\">\n    <div class=\"modal-card modal-ticket-expanded\">\n      <div class=\"modal-header\">\n        <div class=\"modal-header-title\">\n          <i class=\"fa-solid fa-receipt\"></i>\n          <div>\n            <h3>Phiếu Tiếp Nhận Hỗ Trợ Công Nghệ Thông Tin - HIU</h3>\n            <span class=\"modal-subtext\">Hệ thống tiếp nhận & xử lý yêu cầu kỹ thuật trực tuyến (IT Helpdesk)</span>\n          </div>\n        </div>\n        <button class=\"modal-close\" onclick=\"closeTicketModal()\">&times;</button>\n      </div>\n      <div class=\"modal-body\">\n        <!-- Khung thông báo lưu ý phản hồi chính thức từ HIU -->\n        <div class=\"onboard-notice-box\">\n          <div class=\"notice-header\">\n            <i class=\"fa-solid fa-circle-info\"></i>\n            <span>Lưu ý tiếp nhận & phản hồi</span>\n          </div>\n          <p>Kết quả xử lý sự cố sẽ <strong>phản hồi qua cổng thông tin sinh viên / email sau 06g</strong> kể từ lúc bạn gửi phiếu. Bạn đăng nhập vào mục <strong>Thông báo nhắc nhở</strong> để theo dõi kết quả.</p>\n          <div class=\"notice-contacts\">\n            <div><i class=\"fa-solid fa-location-dot\"></i> <strong>Trụ sở:</strong> 215 Điện Biên Phủ, P. Gia Định, TP.HCM (Lầu 09 phòng 9.9)</div>\n            <div><i class=\"fa-solid fa-location-dot\"></i> <strong>Cơ sở 2:</strong> 36/70 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM</div>\n            <div><i class=\"fa-solid fa-location-dot\"></i> <strong>Cơ sở 3:</strong> 120 Hòa Bình, P. Tân Phú, TP.HCM (Khu D lầu 04)</div>\n            <div><i class=\"fa-solid fa-envelope\"></i> <strong>Email:</strong> itoffice@hiu.vn</div>\n            <div><i class=\"fa-solid fa-phone\"></i> <strong>Hotline:</strong> 0817.971.901 (Zalo) | <strong>ĐT:</strong> 028.7308.3456 – ext: 3435</div>\n          </div>\n        </div>\n\n        <!-- Khung hiển thị thông báo lỗi kiểm tra điều kiện nhập liệu -->\n        <div class=\"form-error-alert\" id=\"ticketFormErrorAlert\" style=\"display: none;\"></div>\n\n        <form id=\"itTicketForm\" autocomplete=\"off\" onsubmit=\"handleTicketSubmit(event)\">\n          <!-- Họ và tên -->\n          <div class=\"form-group\">\n            <label for=\"ticketFullName\">Họ và Tên sinh viên <span class=\"required-star\">*</span>:</label>\n            <input type=\"text\" id=\"ticketFullName\" required placeholder=\"Nhập đầy đủ Họ và tên (VD: Nguyễn Văn An)\" autocomplete=\"new-password\" data-lpignore=\"true\">\n          </div>\n\n          <!-- Hàng 2 cột: MSSV và Ngành - Lớp -->\n          <div class=\"form-row\">\n            <div class=\"form-group\">\n              <label for=\"ticketStudentId\">Mã số sinh viên (MSSV) <span class=\"required-star\">*</span>:</label>\n              <input type=\"text\" id=\"ticketStudentId\" required placeholder=\"Nhập 10 chữ số (VD: 2211004567)\" maxlength=\"10\" minlength=\"10\" pattern=\"[0-9]{10}\" inputmode=\"numeric\" autocomplete=\"new-password\" data-lpignore=\"true\">\n            </div>\n            <div class=\"form-group\">\n              <label for=\"ticketMajorClass\">Sinh viên học ngành - lớp <span class=\"required-star\">*</span>:</label>\n              <input type=\"text\" id=\"ticketMajorClass\" required placeholder=\"Ví dụ: YHCT - KY26QĐV-YC4\" autocomplete=\"new-password\" data-lpignore=\"true\">\n            </div>\n          </div>\n\n          <!-- Hàng 2 cột: Email trường và Email cá nhân -->\n          <div class=\"form-row\">\n            <div class=\"form-group\">\n              <label for=\"ticketStudentEmail\">Email sinh viên (@student.hiu.vn) <span class=\"required-star\">*</span>:</label>\n              <input type=\"text\" inputmode=\"email\" id=\"ticketStudentEmail\" required placeholder=\"Ví dụ: 2211004567@student.hiu.vn\" autocapitalize=\"none\" spellcheck=\"false\" autocomplete=\"new-password\" data-lpignore=\"true\">\n            </div>\n            <div class=\"form-group\">\n              <label for=\"ticketPersonalEmail\">Email cá nhân nhận thông tin (ví dụ: abc@gmail.com) <span class=\"required-star\">*</span>:</label>\n              <input type=\"text\" inputmode=\"email\" id=\"ticketPersonalEmail\" required placeholder=\"Ví dụ: nguyenvanan@gmail.com (Không nhập @student.hiu.vn)\" autocapitalize=\"none\" spellcheck=\"false\" autocomplete=\"new-password\" data-lpignore=\"true\">\n            </div>\n          </div>\n\n          <!-- Số điện thoại -->\n          <div class=\"form-group\">\n            <label for=\"ticketPhone\">Số điện thoại <span class=\"required-star\">*</span>:</label>\n            <input type=\"text\" inputmode=\"tel\" id=\"ticketPhone\" required placeholder=\"Ví dụ: 0938692015\" autocomplete=\"new-password\" data-lpignore=\"true\">\n          </div>\n\n          <!-- Bạn đang gặp vấn đề gì? (Theo dự án Xây Dựng Website Trường HIU) -->\n          <div class=\"form-group\">\n            <label for=\"ticketCategory\">Bạn đang gặp vấn đề gì? <span class=\"required-star\">*</span>:</label>\n            <select id=\"ticketCategory\" required>\n              <option value=\"Gặp sự cố truy cập student.hiu.vn / OneUni\">Gặp sự cố truy cập student.hiu.vn / OneUni</option>\n              <option value=\"Quên mật khẩu đăng nhập Office 365\">Quên mật khẩu đăng nhập Office 365</option>\n              <option value=\"Vấn đề ứng dụng xác thực (Authenticator) / đổi thiết bị\">Vấn đề ứng dụng xác thực (Authenticator) / đổi thiết bị</option>\n              <option value=\"Sự cố sử dụng Microsoft Teams\">Sự cố sử dụng Microsoft Teams</option>\n            </select>\n          </div>\n\n          <!-- Mô tả chi tiết -->\n          <div class=\"form-group\">\n            <label for=\"ticketDescription\">Mô tả chi tiết sự cố:</label>\n            <textarea id=\"ticketDescription\" rows=\"3\" placeholder=\"Vui lòng mô tả cụ thể sự cố gặp phải hoặc đính kèm mã môn học, tên bài tập...\"></textarea>\n          </div>\n\n          <!-- Đính kèm hình ảnh hoặc video sự cố (Tính năng nổi bật từ dự án Xây Dựng Website Trường HIU) -->\n          <div class=\"form-group\">\n            <label>Đính kèm hình ảnh hoặc video sự cố (không bắt buộc):</label>\n            <div class=\"ticket-media-uploader\">\n              <button type=\"button\" class=\"btn-attach-media\" onclick=\"document.getElementById('ticketMediaFile').click()\">\n                <i class=\"fa-solid fa-paperclip\"></i> Chọn hình ảnh / video đính kèm\n              </button>\n              <input type=\"file\" id=\"ticketMediaFile\" accept=\"image/*,video/*\" multiple style=\"display: none;\" onchange=\"handleTicketMediaSelect(event)\">\n              <span class=\"media-hint-text\">Hỗ trợ định dạng ảnh (JPG, PNG, GIF) và video (MP4, MOV, WEBM)</span>\n            </div>\n            \n            <!-- Khung xem trước hình ảnh / video -->\n            <div class=\"image-preview-bar\" id=\"ticketMediaPreviewBar\" style=\"display: none; margin-top: 8px;\">\n              <div class=\"preview-thumbs-container\" id=\"ticketMediaThumbs\"></div>\n              <div class=\"preview-info\">\n                <span class=\"preview-filename\" id=\"ticketMediaCountText\">0 tệp đính kèm</span>\n                <div class=\"preview-actions\">\n                  <button type=\"button\" class=\"btn-clear-all-images\" onclick=\"clearTicketAttachedMedia()\" title=\"Gỡ tất cả tệp\">\n                    <i class=\"fa-solid fa-trash-can\"></i> Xoá hết\n                  </button>\n                </div>\n              </div>\n            </div>\n          </div>\n\n          <div class=\"modal-form-actions\">\n            <button type=\"button\" class=\"btn-cancel\" onclick=\"closeTicketModal()\">Hủy</button>\n            <button type=\"submit\" class=\"btn-submit-ticket\">\n              <i class=\"fa-solid fa-paper-plane\"></i> Gửi phiếu tiếp nhận hỗ trợ\n            </button>\n          </div>\n        </form>\n      </div>\n    </div>\n  </div>\n<div id=\"imageLightbox\" class=\"image-lightbox-modal\" style=\"display: none;\" onclick=\"closeMediaLightbox()\">\n    <span class=\"lightbox-close\">&times;</span>\n    <img id=\"imageLightboxImg\" src=\"\" alt=\"Ảnh phóng to\" onclick=\"event.stopPropagation()\" style=\"display: none;\">\n    <video id=\"mediaLightboxVideo\" src=\"\" controls autoplay onclick=\"event.stopPropagation()\" style=\"display: none; max-width: 90%; max-height: 85vh; border-radius: 10px;\"></video>\n  </div>";

  function ensureWidgetDOM() {
    if (!document.getElementById('aiChatWidget')) {
      const container = document.createElement('div');
      container.id = 'hiuChatboxRootContainer';
      container.innerHTML = WIDGET_HTML_TEMPLATE;
      document.body.appendChild(container);
    }
  }

  // 3. TÍCH HỢP HỆ THỐNG CƠ SỞ DỮ LIỆU TICKET (DATABASE LAYER)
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


function initTicketInputListeners() {
  const nameInput = document.getElementById('ticketFullName');
  const majorInput = document.getElementById('ticketMajorClass');
  const studentEmailInput = document.getElementById('ticketStudentEmail');
  const personalEmailInput = document.getElementById('ticketPersonalEmail');
  const studentIdInput = document.getElementById('ticketStudentId');
  const phoneInput = document.getElementById('ticketPhone');

  if (nameInput) {
    nameInput.addEventListener('blur', () => {
      if (nameInput.value) {
        nameInput.value = nameInput.value.replace(/\s+/g, ' ').trim();
      }
    });
  }
  if (majorInput) {
    majorInput.addEventListener('blur', () => {
      if (majorInput.value) {
        majorInput.value = majorInput.value.replace(/\s+/g, ' ').trim();
      }
    });
  }
  if (studentEmailInput) {
    studentEmailInput.addEventListener('blur', () => {
      if (studentEmailInput.value) {
        studentEmailInput.value = studentEmailInput.value.trim();
      }
    });
  }
  if (personalEmailInput) {
    personalEmailInput.addEventListener('blur', () => {
      if (personalEmailInput.value) {
        personalEmailInput.value = personalEmailInput.value.trim();
      }
    });
  }
  if (studentIdInput) {
    studentIdInput.addEventListener('blur', () => {
      if (studentIdInput.value) {
        studentIdInput.value = studentIdInput.value.trim();
      }
    });
    studentIdInput.addEventListener('input', () => {
      studentIdInput.value = studentIdInput.value.replace(/\D/g, '').slice(0, 10);
    });
  }
  if (phoneInput) {
    phoneInput.addEventListener('blur', () => {
      if (phoneInput.value) {
        phoneInput.value = phoneInput.value.replace(/\s+/g, '').trim();
      }
    });
  }
}

window.openModal = function(modalId) {
  const overlay = document.getElementById('modalOverlay');
  const cards = document.querySelectorAll('.modal-card');

  cards.forEach(card => card.classList.remove('show'));

  const targetCard = document.getElementById(modalId);
  if (targetCard && overlay) {
    targetCard.classList.add('show');
    overlay.classList.add('active');
  }
};

window.closeModal = function() {
  const overlay = document.getElementById('modalOverlay');
  const cards = document.querySelectorAll('.modal-card');

  if (overlay) overlay.classList.remove('active');
  cards.forEach(card => card.classList.remove('show'));
};

window.openTicketForm = function() {
  const ticketModal = document.getElementById('ticketModal');
  const alertEl = document.getElementById('ticketFormErrorAlert');
  if (alertEl) {
    alertEl.textContent = '';
    alertEl.style.display = 'none';
  }
  if (ticketModal) {
    ticketModal.classList.add('active');
  }
};

window.closeTicketModal = function() {
  const ticketModal = document.getElementById('ticketModal');
  const alertEl = document.getElementById('ticketFormErrorAlert');
  if (alertEl) {
    alertEl.textContent = '';
    alertEl.style.display = 'none';
  }
  if (ticketModal) {
    ticketModal.classList.remove('active');
  }
};

window.openChatWithTicket = function() {
  window.openTicketForm();
};

const AUDIENCE_CHIPS = {
  all: [
    { text: 'Mật khẩu Office 365 ở đâu?', query: 'Mật khẩu Office 365 xem ở đâu?' },
    { text: 'Quên pass student.hiu.vn', query: 'Reset mật khẩu trên cổng thông tin sinh viên liên hệ đơn vị nào?' },
    { text: 'Đăng nhập E-learning LMS', query: 'Hướng dẫn đăng nhập trên Cổng E-learning' },
    { text: 'Xác thực Microsoft Authenticator', query: 'Hướng dẫn xác thực 2 bước Microsoft Authenticator' },
    { text: 'Hotline & Địa chỉ IT', query: 'Thông tin liên hệ và địa chỉ phòng CNTT' }
  ],
  student: [
    { text: 'Mật khẩu Office 365', query: 'Mật khẩu Office 365 xem ở đâu trên student.hiu.vn?' },
    { text: 'Quên mật khẩu student.hiu.vn', query: 'Quên mật khẩu student.hiu.vn liên hệ ai để reset?' },
    { text: 'Đăng ký học phần & Tín chỉ', query: 'Hướng dẫn đăng ký học phần trên student.hiu.vn' },
    { text: 'Xem điểm thi & Điểm rèn luyện', query: 'Hướng dẫn xem kết quả học tập và điểm rèn luyện' },
    { text: 'Đăng ký thi lại học phần', query: 'Hướng dẫn sinh viên đăng ký thi lại trên student.hiu.vn' },
    { text: 'Nộp học phí online', query: 'Hướng dẫn thanh toán học phí lệ phí trực tuyến' },
    { text: 'Tham gia lớp học trực tuyến', query: 'Hướng dẫn tham gia vào lớp học trực tuyến' },
    { text: 'Phần mềm Turnitin SV', query: 'Hướng dẫn sinh viên sử dụng phần mềm chống đạo văn Turnitin' },
    { text: 'Thi trắc nghiệm trên máy', query: 'Hướng dẫn thi trắc nghiệm trên máy và nộp bài' },
    { text: 'Điểm danh QR OneUni', query: 'Hướng dẫn sinh viên điểm danh qua app OneUni' }
  ],
  faculty: [
    { text: 'Mật khẩu Office 365 GV', query: 'Hướng dẫn giảng viên sử dụng và đổi mật khẩu Office 365' },
    { text: 'Xem lịch giảng dạy', query: 'Hướng dẫn giảng viên tra cứu lịch giảng dạy trên lecturer.hiu.vn' },
    { text: 'Đăng ký nghỉ & dạy bù', query: 'Hướng dẫn giảng viên đăng ký nghỉ, dạy bù, dạy thay' },
    { text: 'Sổ tay giảng dạy & Điểm danh', query: 'Hướng dẫn giảng viên sử dụng sổ tay giảng dạy và điểm danh sinh viên' },
    { text: 'Sổ tay Cố vấn học tập (CVHT)', query: 'Hướng dẫn sử dụng sổ tay cố vấn học tập trên portal' },
    { text: 'Quản lý tính vượt giờ & EMS', query: 'Hướng dẫn quản lý tính vượt giờ và phần mềm EMS cấp khoa' },
    { text: 'Cổng Nghiên cứu khoa học', query: 'Hướng dẫn giảng viên sử dụng cổng nghiên cứu khoa học NCKH' },
    { text: 'Tạo lớp học ảo Teams & E-learning', query: 'Hướng dẫn giảng viên tạo lớp học ảo và thêm mã code trên Elearning và Teams' },
    { text: 'Tích hợp MS-Team vào lịch giảng', query: 'Hướng dẫn giảng viên tích hợp MS-Team vào lịch giảng trực tuyến' },
    { text: 'Chống đạo văn Turnitin GV', query: 'Hướng dẫn giảng viên sử dụng phần mềm chống đạo văn Turnitin' },
    { text: 'Ứng dụng di động OneUni', query: 'Hướng dẫn giảng viên sử dụng ứng dụng OneUni điểm danh QR' },
    { text: 'Reset pass lecturer.hiu.vn', query: 'Hướng dẫn đặt lại mật khẩu cổng thông tin giảng viên lecturer.hiu.vn' }
  ],
  tips: [
    { text: '📘 Mẹo Word (Kẻ dòng, Sóng đỏ, Full màn hình)', query: 'Thủ thuật trong Word' },
    { text: '📗 Mẹo Excel (Đơn vị tính, Phím F1-F12, Ô trống)', query: 'Thủ thuật trong Excel' },
    { text: '📙 Mẹo PowerPoint (Lỗi font, Gộp slide, Cọ vẽ)', query: 'Thủ thuật trong PowerPoint' },
    { text: '⚙️ Mẹo PDF & Phím tắt bàn phím', query: 'Thủ thuật khác PDF và phím tắt' }
  ],
  support: [
    { text: 'Phòng máy ĐBP (Lầu 9)', query: 'Phòng máy thực hành cơ sở Điện Biên Phủ' },
    { text: 'Cơ sở Nguyễn Gia Trí', query: 'Hỗ trợ thiết bị CNTT cơ sở Nguyễn Gia Trí' },
    { text: 'Tạo phiếu IT Ticket', query: 'Tôi muốn tạo phiếu yêu cầu hỗ trợ IT kỹ thuật' }
  ]
};

// ==========================================================================
// CỔNG HƯỚNG DẪN DÀNH CHO SINH VIÊN HIU (THEO YÊU CẦU CỦA NHÀ TRƯỜNG)
// ==========================================================================
const STUDENT_GUIDE_URL = "https://hiu.vn/huong-dan-su-dung/huong-dan-danh-cho-sinh-vien/";

function getStudentGuideCalloutHTML() {
  return `
  <div class="student-guide-callout">
    <div class="sg-callout-header">
      <i class="fa-solid fa-graduation-cap"></i>
      <span>Cổng Hướng Dẫn Dành Cho Sinh Viên HIU</span>
    </div>
    <div class="sg-callout-body">
      Bạn có thể xem toàn bộ bài viết, hình ảnh hướng dẫn từng bước và tài liệu tải về tại đường link chính thức của trường:
    </div>
    <a href="${STUDENT_GUIDE_URL}" target="_blank" class="btn-open-student-guide">
      <i class="fa-solid fa-arrow-up-right-from-square"></i> Mở trang Hướng dẫn Sinh viên (hiu.vn)
    </a>
  </div>`;
}

function isStudentGuideQuery(query) {
  const q = query.toLowerCase();
  // Nếu câu hỏi dành riêng cho giảng viên/nghiệp vụ giảng dạy thì không kích hoạt nhãn sinh viên
  if (q.includes('giảng viên') || q.includes('giang vien') || q.includes('cán bộ') || q.includes('can bo') ||
      q.includes('thầy cô') || q.includes('thay co') || q.includes('lecturer') || 
      q.includes('dạy bù') || q.includes('báo nghỉ') || q.includes('báo bù') || q.includes('dạy thay') || 
      q.includes('sổ tay') || q.includes('vượt giờ') || q.includes('cố vấn học tập') || 
      q.includes('lớp học ảo') || q.includes('ems') || q.includes('nckh') || q.includes('xây dựng bài giảng')) {
    return false;
  }
  const studentKeywords = [
    'sinh viên', 'sinh vien', 'sv', 'student', 'student.hiu.vn',
    'office 365', 'office', 'authenticator', 'xác thực 2 bước', 'xac thuc 2 buoc',
    'onedrive', 'mật khẩu', 'mat khau', 'quên mật khẩu', 'reset mật khẩu', 'pass', 'password',
    'học phần', 'hoc phan', 'đăng ký học phần', 'dang ky hoc phan', 'khôi phục học phần', 'tín chỉ', 'tin chi',
    'học phí', 'hoc phi', 'lệ phí', 'le phi', 'thanh toán học phí', 'đóng học phí', 'vnpay', 'bảo kim', 'cổng phụ huynh',
    'điểm danh', 'diem danh', 'lịch học', 'lich hoc', 'thời khóa biểu', 'thoi khoa bieu',
    'kết quả học tập', 'ket qua hoc tap', 'bảng điểm', 'bang diem', 'điểm rèn luyện', 'diem ren luyen',
    'thi lại', 'thi lai', 'đăng ký thi lại', 'thi trắc nghiệm', 'nộp bài', 'nộp đồ án',
    'turnitin', 'turtini', 'turntin', 'turtin', 'turnit', 'đạo văn', 'dao van', 'chống đạo văn', 'chong dao van', 'phần mềm chống đạo văn',
    'teams', 'ms teams', 'microsoft teams',
    'elearning', 'e-learning', 'elearning.hiu.vn',
    'thư ký khoa', 'thu ky khoa', 'nhập học', 'tân sinh viên',
    'khung chương trình', 'cập nhật thông tin sinh viên', 'sau đại học', 'học viên',
    'oneuni', 'qr'
  ];
  return studentKeywords.some(kw => q.includes(kw));
}

// ==========================================================================
// CỔNG HƯỚNG DẪN DÀNH CHO GIẢNG VIÊN HIU (THEO YÊU CẦU CỦA NHÀ TRƯỜNG)
// ==========================================================================
const FACULTY_GUIDE_URL = "https://hiu.vn/huong-dan-su-dung/huong-dan-danh-cho-giang-vien/";

function getFacultyGuideCalloutHTML() {
  return `
  <div class="faculty-guide-callout">
    <div class="fg-callout-header">
      <i class="fa-solid fa-chalkboard-user"></i>
      <span>Cổng Hướng Dẫn Dành Cho Quý Thầy/Cô - Giảng Viên HIU</span>
    </div>
    <div class="fg-callout-body">
      Kính mời Quý Thầy/Cô xem toàn bộ bài viết hướng dẫn chi tiết, quy trình học vụ và tài liệu nghiệp vụ dành cho Cán bộ - Giảng viên tại đường link chính thức của Nhà trường:
    </div>
    <a href="${FACULTY_GUIDE_URL}" target="_blank" class="btn-open-faculty-guide">
      <i class="fa-solid fa-arrow-up-right-from-square"></i> Mở trang Hướng dẫn Giảng viên (hiu.vn)
    </a>
  </div>`;
}

function isFacultyGuideQuery(query) {
  const q = query.toLowerCase();
  const facultyKeywords = [
    'giảng viên', 'giang vien', 'cán bộ', 'can bo', 'thầy cô', 'thay co', 'thầy', 'cô', 'gv', 'cbgv',
    'lecturer', 'lecturer.hiu.vn', 'portal giảng viên', 'portal giang vien',
    'lịch giảng dạy', 'lich giang day', 'lịch dạy', 'lich day', 'thời khóa biểu giảng dạy', 'thoi khoa bieu giang day', 'thời khóa biểu gv',
    'turnitin', 'turtini', 'turntin', 'turtin', 'turnit', 'đạo văn', 'dao van', 'chống đạo văn', 'chong dao van',
    'báo nghỉ', 'bao nghi', 'dạy bù', 'day bu', 'báo bù', 'bao bu', 'dạy thay', 'day thay', 'đề xuất dạy thay',
    'sổ tay giảng dạy', 'so tay giang day', 'sổ tay cố vấn', 'so tay co van', 'cố vấn học tập', 'co van hoc tap', 'cvht',
    'sổ điểm', 'nhập điểm', 'nhập điểm thi', 'nhập điểm quá trình', 'khóa sổ điểm',
    'tính vượt giờ', 'tinh vuot gio', 'vượt giờ', 'vuot gio', 'quản lý tính vượt giờ', 'tiết chuẩn',
    'cấp khoa', 'cap khoa', 'duyệt báo nghỉ', 'duyet bao nghi', 'phần mềm ems', 'phan mem ems', 'ems cấp khoa', 'ems',
    'nghiên cứu khoa học', 'nghien cuu khoa hoc', 'nckh', 'cổng nckh', 'đề tài nckh', 'bài báo khoa học',
    'chuẩn bị giảng dạy trực tuyến', 'chuan bi giang day truc tuyen',
    'xây dựng bài giảng', 'xay dung bai giang', 'bài giảng e-learning', 'bai giang e-learning', 'bài giảng elearning',
    'backup bài giảng', 'restore bài giảng', 'sao lưu bài giảng',
    'tạo lớp học ảo', 'tao lop hoc ao', 'mã code lớp học', 'ma code lop hoc', 'mã code lớp',
    'công cụ đánh giá', 'công cụ chấm điểm', 'cong cu cham diem', 'chấm điểm',
    'oneuni', 'qr giảng viên', 'điểm danh qr', 'oneuni gv'
  ];
  return facultyKeywords.some(kw => q.includes(kw));
}

// Official HIU IT Knowledge Base compiled from https://hiu.vn/phong/phong-cong-nghe-thong-tin/
// và https://hiu.vn/huong-dan-su-dung/huong-dan-danh-cho-sinh-vien/
// Phân tách rõ vai trò role: 'student' | 'faculty' | 'all'
const HIU_KNOWLEDGE_BASE = [
  // ================= CÂU TRẢ LỜI DÀNH CHO SINH VIÊN (NGUỒN: HIU.VN/HUONG-DAN-SU-DUNG/HUONG-DAN-DANH-CHO-SINH-VIEN/) =================,
  {
    role: 'student',
    keywords: [
      "office 365", "office365", "office", "microsoft 365", "ms 365", "ms365", "m365",
      "hướng dẫn office 365", "hướng dẫn office", "tài khoản office 365", "cài đặt office 365",
      "cài office 365", "tải office 365", "bản quyền office 365", "bản quyền office",
      "office sinh viên", "office 365 sinh viên", "gói office 365", "microsoft office",
      "cài đặt office", "tải office", "download office",
      "word", "excel", "powerpoint", "word excel", "tải word", "tải excel", "tải powerpoint",
      "cài word", "cài excel", "cài powerpoint", "bản quyền microsoft", "key office",
      "kích hoạt office", "active office", "office miễn phí", "office 365 miễn phí",
      "cài đặt microsoft office", "cài microsoft 365", "office macbook", "cài office mac",
      "cài office máy tính", "office 5 thiết bị", "portal office", "portal.office.com", "office.com"
    ],
    response: `<strong>HƯỚNG DẪN TỔNG QUAN TÀI KHOẢN & BẢN QUYỀN OFFICE 365 SINH VIÊN HIU</strong><br><br>
    Chào bạn! Toàn bộ sinh viên Trường Đại học Quốc tế Hồng Bàng (HIU) đều được Nhà trường cấp miễn phí tài khoản Microsoft Office 365 bản quyền chính hãng trong suốt thời gian học tập:<br><br>
• <strong>1. Quyền lợi bản quyền Office 365 dành cho sinh viên HIU:</strong><br>
  - Sử dụng trọn bộ ứng dụng văn phòng: <strong>Word, Excel, PowerPoint, OneNote, Outlook, Microsoft Teams</strong>...<br>
  - Được phép <strong>cài đặt bản quyền trên tối đa 05 thiết bị cá nhân</strong> (Máy tính để bàn PC, Laptop, Máy tính bảng, Điện thoại).<br><br>
• <strong>2. Thông tin đăng nhập tài khoản:</strong><br>
  - <strong>Tên đăng nhập (Email sinh viên):</strong> Dạng <code>[MSSV]@hiu.vn</code> hoặc email trường cấp.<br>
  - <strong>Mật khẩu khởi tạo:</strong> Bạn đăng nhập vào <a href="https://student.hiu.vn" target="_blank">student.hiu.vn</a> ➔ Chọn menu <strong>"Thông tin chung"</strong> ➔ chọn <strong>"Thông tin sinh viên"</strong> để xem mật khẩu Office 365.<br><br>
• <strong>3. Cách đăng nhập & Cài đặt ứng dụng Office 365 về máy tính:</strong><br>
  - <em>Bước 1:</em> Mở trình duyệt web và truy cập: <a href="https://portal.office.com" target="_blank">https://portal.office.com</a>.<br>
  - <em>Bước 2:</em> Đăng nhập bằng tài khoản Email sinh viên và mật khẩu trường cấp.<br>
  - <em>Bước 3:</em> Tại trang chủ Microsoft, bấm nút <strong>"Cài đặt ứng dụng" (Install apps)</strong> ở góc trên bên phải màn hình ➔ chọn <strong>"Ứng dụng Microsoft 365" (Microsoft 365 apps)</strong> để tải bộ cài.<br>
  - <em>Bước 4:</em> Khởi chạy bộ cài đặt và hoàn tất kích hoạt bằng tài khoản HIU.<br><br>
• <strong>4. Xác thực bảo mật 2 bước:</strong><br>
  - Sinh viên cần cài đặt ứng dụng <strong>Microsoft Authenticator</strong> trên điện thoại thông minh để quét mã QR và xác thực 2 bước an toàn khi đăng nhập.<br><br>
• <strong>5. Đổi mật khẩu hoặc khôi phục khi quên:</strong><br>
  - Bạn có thể chủ động đổi mật khẩu tại <a href="https://myaccount.microsoft.com" target="_blank">myaccount.microsoft.com</a> hoặc dùng chức năng Self-Service Password Reset (SSPR) của Microsoft.<br><br>
    <div class="bot-action-links">
      <a href="https://portal.office.com" target="_blank" class="btn-bot-action"><i class="fa-brands fa-microsoft"></i> Đăng nhập Office 365</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Xem pass trên student.hiu.vn</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-dat-lai-mat-khau-tai-khoan-office-365/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-key"></i> Đổi mật khẩu Office 365</a>
      <button type="button" class="btn-bot-action" onclick="openTicketForm()"><i class="fa-solid fa-ticket"></i> Tạo phiếu hỗ trợ kỹ thuật</button>
    </div>`
  },
  {
    role: 'student',
    keywords: ["mật khẩu office", "mật khẩu office 365", "pass office", "xem mật khẩu office", "xem pass 365", "mật khẩu xem ở đâu", "tài khoản office 365 sinh viên", "mật khẩu 365"],
    response: `<strong>MẬT KHẨU TÀI KHOẢN OFFICE 365 XEM Ở ĐÂU?</strong><br><br>
    Chào bạn! Theo tài liệu hướng dẫn chính thức từ Cổng thông tin sinh viên HIU, sinh viên tra cứu mật khẩu Office 365 theo các bước sau:<br><br>
• <strong>Bước 1:</strong> Truy cập cổng thông tin sinh viên: <a href="https://student.hiu.vn" target="_blank">https://student.hiu.vn</a>.<br>
• <strong>Bước 2:</strong> Đăng nhập bằng <strong>Mã số sinh viên (MSSV)</strong> và mật khẩu portal sinh viên.<br>
• <strong>Bước 3:</strong> Vào menu <strong>"Thông tin chung"</strong> ➔ chọn mục <strong>"Thông tin sinh viên"</strong>.<br>
• <strong>Bước 4:</strong> Mật khẩu tài khoản Office 365 do Nhà trường cấp sẽ hiển thị rõ tại dòng thông tin tài khoản của bạn.<br>
• <strong>Bước 5:</strong> Sử dụng tài khoản này để đăng nhập vào <a href="https://portal.office.com" target="_blank">portal.office.com</a> hoặc hệ thống <a href="https://elearning.hiu.vn" target="_blank">elearning.hiu.vn</a>.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-xem-thong-tin-tren-cong-thong-tin-sinh-vien/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-file-lines"></i> Xem bài viết hướng dẫn chi tiết</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Vào cổng student.hiu.vn</a>
      <a href="https://portal.office.com" target="_blank" class="btn-bot-action"><i class="fa-brands fa-microsoft"></i> Đăng nhập Office 365</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["authenticator", "xác thực 2 bước", "bảo mật 2 bước", "mã xác thực", "microsoft authenticator sinh viên", "cài authenticator"],
    response: `<strong>HƯỚNG DẪN ĐĂNG NHẬP OFFICE 365 & XÁC THỰC 2 BƯỚC MICROSOFT AUTHENTICATOR</strong><br><br>
    Chào bạn! Nhằm bảo vệ an toàn cho tài khoản Office 365 và dữ liệu học tập, Trường ĐH Quốc tế Hồng Bàng áp dụng xác thực 2 bước qua Microsoft Authenticator:<br><br>
• <strong>Bước 1:</strong> Tải ứng dụng <strong>Microsoft Authenticator</strong> từ Google Play Store (Android) hoặc Apple App Store (iOS) về điện thoại thông minh.<br>
• <strong>Bước 2:</strong> Trên máy tính, truy cập <a href="https://portal.office.com" target="_blank">portal.office.com</a> và đăng nhập bằng email sinh viên trường cấp.<br>
• <strong>Bước 3:</strong> Khi màn hình hiển thị thông báo <em>"More information required / Cần thêm thông tin"</em>, bấm <strong>Next (Tiếp tục)</strong> cho đến khi xuất hiện <strong>mã QR Code</strong>.<br>
• <strong>Bước 4:</strong> Mở ứng dụng Microsoft Authenticator trên điện thoại ➔ Bấm dấu <strong>+</strong> ➔ Chọn <strong>"Tài khoản cơ quan hoặc trường học" (Work or school account)</strong> ➔ Quét mã QR hiển thị trên máy tính.<br>
• <strong>Bước 5:</strong> Nhập số xác thực hiển thị trên màn hình máy tính vào điện thoại để hoàn tất liên kết bảo mật.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/xac-thuc-2-buoc-qua-ung-dung-microsoft-authenticator/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-shield-halved"></i> Xem bài viết Xác thực 2 bước</a>
      <a href="https://hiu.vn/huong-dan-su-dung/tai-lieu-huong-dan-danh-cho-sinh-vien-dang-nhap-tai-khoan-office-365-va-xac-thuc-tai-khoan-microsoft-authenticator/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-book-open"></i> Tài liệu PDF hướng dẫn sinh viên</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["đổi máy", "chuyển authenticator", "mất mã xác thực", "đổi điện thoại", "cập nhật số điện thoại office 365", "mất authenticator", "chuyển thiết bị mới"],
    response: `<strong>HƯỚNG DẪN CHUYỂN ỨNG DỤNG AUTHENTICATOR KHI ĐỔI ĐIỆN THOẠI MỚI</strong><br><br>
    Chào bạn! Khi bạn thay đổi điện thoại mới hoặc cần cập nhật số điện thoại khôi phục tài khoản Office 365, hãy thực hiện theo quy trình sau:<br><br>
• <strong>1. Khi thiết bị cũ vẫn còn sử dụng được:</strong><br>
  - Truy cập trang quản lý thông tin bảo mật của Microsoft: <a href="https://mysignins.microsoft.com/security-info" target="_blank">mysignins.microsoft.com/security-info</a>.<br>
  - Đăng nhập bằng tài khoản Office 365 sinh viên.<br>
  - Bấm chọn <strong>"Add sign-in method" (Thêm phương thức đăng nhập)</strong> ➔ Chọn <strong>Authenticator app</strong> ➔ Dùng điện thoại mới quét mã QR để thêm thiết bị.<br>
  - Sau khi thêm thành công máy mới, bạn có thể xóa phương thức của máy cũ.<br>
• <strong>2. Khi bạn đã mất điện thoại, hỏng máy hoặc không nhận được mã OTP:</strong><br>
  - Vui lòng mang theo <strong>Thẻ sinh viên</strong> hoặc <strong>CCCD</strong> đến trực tiếp Văn phòng Phòng CNTT tại <strong>Lầu 09 - Tòa nhà 215 Điện Biên Phủ</strong> hoặc <strong>Cơ sở Nguyễn Gia Trí</strong>.<br>
  - Hoặc gửi email về <code>itoffice@hiu.vn</code> (đính kèm ảnh chụp 2 mặt Thẻ sinh viên/CCCD và MSSV) để kỹ thuật viên IT hỗ trợ gỡ xác thực cũ.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-chuyen-ung-dung-microsoft-authenticator-khi-chuyen-thiet-bi-moi-va-cap-nhat-so-dien-thoai-tren-office-365/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-mobile-screen-button"></i> Xem bài hướng dẫn chuyển thiết bị</a>
      <a href="https://mysignins.microsoft.com/security-info" target="_blank" class="btn-bot-action"><i class="fa-solid fa-shield-halved"></i> Vào trang MySignIns</a>
    </div>`
  },
  {
    role: 'student',
    keywords: [
      "quên mật khẩu student", "reset mật khẩu student", "pass student", "mật khẩu student.hiu.vn",
      "thư ký khoa", "quên pass portal", "quên mật khẩu portal sinh viên", "reset pass student",
      "lấy lại mật khẩu student", "quên pass student.hiu.vn", "mất mật khẩu student", "mất pass student",
      "quên mật khẩu cổng sinh viên", "lấy lại pass student", "mật khẩu student", "mất pass portal"
    ],
    response: `<strong>QUY TRÌNH ĐẶT LẠI MẬT KHẨU CỔNG THÔNG TIN SINH VIÊN (STUDENT.HIU.VN)</strong><br><br>
    ⚠️ <strong>QUY ĐỊNH CHÍNH THỨC CỦA NHÀ TRƯỜNG:</strong><br><br>
Khi các bạn sinh viên bị quên hoặc mất mật khẩu đăng nhập trên Cổng thông tin sinh viên <code>https://student.hiu.vn/</code>:<br><br>
• 📢 <strong>Đơn vị hỗ trợ:</strong> Các bạn <strong>vui lòng liên hệ Thầy/Cô Thư ký Khoa</strong> thuộc Khoa/Viện bạn đang theo học để được hỗ trợ cấp lại mật khẩu.<br>
• <strong>Giấy tờ chuẩn bị:</strong> Sinh viên chuẩn bị sẵn <strong>Thẻ sinh viên</strong> hoặc <strong>Căn cước công dân (CCCD)</strong> khi liên hệ văn phòng Khoa để được xác thực danh tính nhanh chóng.<br>
• <em>Lưu ý:</em> Sau khi Thư ký Khoa cấp mật khẩu tạm thời, bạn đăng nhập ngay vào <a href="https://student.hiu.vn" target="_blank">student.hiu.vn</a> và tiến hành đổi mật khẩu mới để bảo mật thông tin học tập.<br><br>
    <div class="bot-action-links">
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Cổng student.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: [
      "đăng ký học phần", "dang ky hoc phan", "tín chỉ", "tin chi", "hủy học phần", "đăng ký môn",
      "mở lớp học phần", "dkhp", "đăng ký môn học", "dang ky mon hoc", "hủy môn học", "đăng ký tín chỉ",
      "dang ky tin chi", "lịch đăng ký học phần", "rút học phần", "chọn môn học"
    ],
    response: `<strong>HƯỚNG DẪN ĐĂNG KÝ HỌC PHẦN TRÊN CỔNG STUDENT.HIU.VN</strong><br><br>
    Chào bạn! Để đăng ký môn học và tích lũy tín chỉ theo từng học kỳ, sinh viên thao tác trực tuyến như sau:<br><br>
• <strong>Bước 1:</strong> Truy cập cổng thông tin: <a href="https://student.hiu.vn" target="_blank">https://student.hiu.vn</a> và đăng nhập bằng MSSV.<br>
• <strong>Bước 2:</strong> Trong thời gian mở cổng đăng ký học phần (theo thông báo của Phòng Đào tạo), vào menu <strong>"Đăng ký học phần"</strong>.<br>
• <strong>Bước 3:</strong> Chọn các học phần theo khung chương trình đào tạo hoặc học phần tương đương/tự chọn.<br>
• <strong>Bước 4:</strong> Chọn nhóm lớp/thời khóa biểu phù hợp với lịch học của bạn, sau đó nhấn <strong>"Lưu đăng ký"</strong>.<br>
• <strong>Bước 5:</strong> Kiểm tra lại danh sách môn học đã đăng ký thành công trong mục <em>"Kết quả đăng ký học phần"</em> và theo dõi học phí cần nộp.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-dang-ky-hoc-phan/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-clipboard-check"></i> Xem bài viết Đăng ký học phần</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Vào student.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["khôi phục học phần", "khôi phục học phần hủy", "học phần hủy", "mở lại lớp hủy"],
    response: `<strong>HƯỚNG DẪN ĐĂNG KÝ KHÔI PHỤC HỌC PHẦN HỦY</strong><br><br>
    Chào bạn! Trong trường hợp lớp học phần bị hủy do không đủ sĩ số hoặc bạn có nhu cầu đăng ký lại môn đã bị hủy:<br><br>
• <strong>Bước 1:</strong> Đăng nhập vào cổng: <a href="https://student.hiu.vn" target="_blank">https://student.hiu.vn</a>.<br>
• <strong>Bước 2:</strong> Vào menu <strong>"Đăng ký khôi phục học phần hủy"</strong> theo thời gian Nhà trường thông báo.<br>
• <strong>Bước 3:</strong> Chọn học phần cần đề xuất khôi phục và xác nhận gửi yêu cầu trực tuyến.<br>
• <strong>Bước 4:</strong> Phòng Quản lý Đào tạo sẽ xem xét nguyện vọng và cập nhật danh sách lớp học phần chính thức trên cổng thông tin.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/dang-ky-khoi-phuc-hoc-phan-huy-sinh-vien/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-rotate-left"></i> Xem hướng dẫn khôi phục học phần</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Vào student.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["thi lại", "đăng ký thi lại", "rớt môn thi lại", "lệ phí thi lại", "lịch thi lại"],
    response: `<strong>HƯỚNG DẪN ĐĂNG KÝ THI LẠI TRÊN STUDENT.HIU.VN</strong><br><br>
    Chào bạn! Khi có thông báo tổ chức đợt thi lại từ Phòng Đào tạo dành cho sinh viên chưa đạt học phần:<br><br>
• <strong>Bước 1:</strong> Sinh viên truy cập: <a href="https://student.hiu.vn" target="_blank">https://student.hiu.vn</a>.<br>
• <strong>Bước 2:</strong> Vào menu <strong>"Đăng ký thi lại"</strong> ➔ Chọn các học phần cần thi lại.<br>
• <strong>Bước 3:</strong> Xác nhận đăng ký và tiến hành thanh toán lệ phí thi lại theo quy định trực tuyến (qua VNPAY hoặc Bảo Kim).<br>
• <strong>Bước 4:</strong> Theo dõi danh sách phòng thi, số báo danh và lịch thi chính thức trên cổng student trước ngày thi.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-dang-ky-thi-lai/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-file-pen"></i> Xem hướng dẫn Đăng ký thi lại</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Vào student.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["kết quả học tập", "xem điểm", "bảng điểm", "điểm thi", "gpa", "điểm rèn luyện", "xem điểm rèn luyện", "kết quả rèn luyện"],
    response: `<strong>HƯỚNG DẪN XEM KẾT QUẢ HỌC TẬP & ĐIỂM RÈN LUYỆN</strong><br><br>
    Chào bạn! Sinh viên theo dõi quá trình học tập và rèn luyện trên cổng student.hiu.vn như sau:<br><br>
• <strong>1. Xem Kết quả học tập & Điểm thi:</strong><br>
  - Đăng nhập <a href="https://student.hiu.vn" target="_blank">student.hiu.vn</a> ➔ Vào mục <strong>"Kết quả học tập"</strong>.<br>
  - Bạn có thể xem chi tiết: Điểm quá trình (chuyên cần, kiểm tra giữa kỳ), điểm thi kết thúc học phần, điểm chữ (A, B, C, D, F) và điểm trung bình tích lũy (GPA).<br>
• <strong>2. Xem Điểm rèn luyện:</strong><br>
  - Chọn menu <strong>"Kết quả rèn luyện"</strong> để theo dõi điểm đánh giá rèn luyện từng học kỳ.<br>
  - Nếu có thắc mắc hoặc khiếu nại về điểm, sinh viên liên hệ Giảng viên bộ môn hoặc Thư ký Khoa trong thời hạn quy định.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-xem-ket-qua-hoc-tap-sinh-vien/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-chart-simple"></i> Hướng dẫn xem kết quả học tập</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-xem-diem-ren-luyen/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-award"></i> Hướng dẫn xem điểm rèn luyện</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Vào student.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["lịch học", "thời khóa biểu", "tiến độ", "xem lịch học", "xem tiến độ", "phòng học", "ca học", "điểm danh", "xem điểm danh", "chuyên cần"],
    response: `<strong>HƯỚNG DẪN XEM LỊCH HỌC, TIẾN ĐỘ ĐÀO TẠO & THÔNG TIN ĐIỂM DANH</strong><br><br>
    Chào bạn! Sinh viên có thể chủ động theo dõi thời khóa biểu và chuyên cần của mình:<br><br>
• <strong>1. Xem Lịch học theo tuần & Tiến độ:</strong><br>
  - Đăng nhập <a href="https://student.hiu.vn" target="_blank">student.hiu.vn</a> ➔ Vào menu <strong>"Lịch học theo tuần / Tiến độ"</strong>.<br>
  - Xem chi tiết: Thứ, ngày, ca học, phòng học, cơ sở (Điện Biên Phủ hoặc Nguyễn Gia Trí) và tên Giảng viên phụ trách.<br>
• <strong>2. Xem Thông tin Điểm danh chuyên cần:</strong><br>
  - Vào mục <strong>"Thông tin điểm danh"</strong> trên cổng student để tra cứu số buổi hiện diện, vắng có phép hoặc vắng không phép từng môn học.<br>
  - Bạn cũng có thể cài đặt app <strong>OneUni</strong> trên điện thoại để nhận thông báo lịch học mỗi ngày và quét mã QR điểm danh trên lớp.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-xem-lich-hoc-theo-tuan-tien-do/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-calendar-week"></i> Hướng dẫn xem lịch học theo tuần</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-xem-thong-tin-diem-danh/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-user-check"></i> Hướng dẫn xem thông tin điểm danh</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-xem-khung-chuong-trinh-dao-tao/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-graduation-cap"></i> Xem khung chương trình đào tạo</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["học phí", "thanh toán học phí", "đóng học phí", "lệ phí", "bảo kim", "vnpay", "tiền học", "thanh toán trực tuyến", "cổng phụ huynh"],
    response: `<strong>HƯỚNG DẪN THANH TOÁN HỌC PHÍ, LỆ PHÍ TRỰC TUYẾN TẠI HIU</strong><br><br>
    Chào bạn! Sinh viên và Phụ huynh có thể nộp học phí nhanh chóng và an toàn qua các kênh trực tuyến của trường:<br><br>
• <strong>Cách 1 (Thanh toán qua cổng student.hiu.vn):</strong><br>
  - Đăng nhập <a href="https://student.hiu.vn" target="_blank">https://student.hiu.vn</a> ➔ Vào mục <strong>"Thanh toán học phí trực tuyến"</strong>.<br>
  - Chọn các khoản học phí, lệ phí cần nộp ➔ Chọn cổng thanh toán (VNPAY / Thẻ ATM nội địa / Thẻ quốc tế Visa, Master / Quét mã QR ngân hàng) ➔ Hoàn tất giao dịch.<br>
• <strong>Cách 2 (Thanh toán qua cổng Bảo Kim):</strong> Thực hiện theo hướng dẫn trên cổng liên kết Bảo Kim.<br>
• <strong>Dành cho Phụ huynh:</strong> Phụ huynh có thể vào cổng thanh toán học phí dành riêng cho phụ huynh bằng cách nhập MSSV để thanh toán trực tiếp.<br>
• <em>Học viên / Sinh viên đã tốt nghiệp:</em> Cũng có thể thanh toán các khoản dịch vụ trực tuyến (cấp bảng điểm, chứng nhận) tại cổng student.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-thanh-toan-hoc-phi-le-phi-truc-tuyen/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-credit-card"></i> Hướng dẫn thanh toán học phí online</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-thanh-toan-hoc-phi-le-phi-bao-kim/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-wallet"></i> Hướng dẫn thanh toán Bảo Kim</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-thanh-toan-le-phi-cong-danh-cho-phu-huynh/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-users"></i> Cổng thanh toán dành cho Phụ huynh</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["thi trắc nghiệm", "phần mềm thi trắc nghiệm", "thi trên máy", "thi trắc nghiệm cuối kỳ", "nộp bài thi trắc nghiệm", "phần mềm thi"],
    response: `<strong>HƯỚNG DẪN THI TRẮC NGHIỆM TRÊN MÁY TÍNH DÀNH CHO SINH VIÊN</strong><br><br>
    Chào bạn! Đối với các học phần thi kết thúc môn bằng hình thức trắc nghiệm trên máy tính tại phòng máy thực hành HIU:<br><br>
• <strong>1. Chuẩn bị trước giờ thi:</strong> Sinh viên có mặt tại phòng máy trước giờ thi 15 phút, xuất trình Thẻ SV hoặc CCCD cho cán bộ coi thi.<br>
• <strong>2. Đăng nhập phần mềm thi trắc nghiệm:</strong><br>
  - Mở phần mềm thi trắc nghiệm trên máy tính phòng máy.<br>
  - Nhập thông tin: Mã số sinh viên (MSSV), Mật khẩu và Mã ca thi/Mã đề thi do Cán bộ coi thi cung cấp.<br>
  - Kiểm tra kỹ thông tin cá nhân và môn thi hiển thị trên màn hình trước khi bấm <em>"Bắt đầu làm bài"</em>.<br>
• <strong>3. Làm bài & Nộp bài thi:</strong><br>
  - Chọn đáp án cho từng câu hỏi. Đồng hồ đếm ngược sẽ hiển thị thời gian làm bài còn lại.<br>
  - Sau khi hoàn thành tất cả câu hỏi, bấm nút <strong>"Nộp bài thi"</strong> và xác nhận nộp bài.<br>
  - Ký tên vào bảng điểm danh / biên bản phòng thi trước khi rời phòng máy.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-phan-mem-thi-trac-nghiem-tren-may-cho-sinh-vien/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-desktop"></i> Hướng dẫn phần mềm thi trắc nghiệm</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-thi-trac-nghiem-cuoi-ky/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-file-circle-check"></i> Hướng dẫn thi trắc nghiệm cuối kỳ</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-sinh-vien-nop-bai-thi-trac-nghiem/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-from-bracket"></i> Hướng dẫn nộp bài thi trắc nghiệm</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["elearning", "e-learning", "elearning.hiu.vn", "lms", "nộp đồ án", "nộp tiểu luận", "học trực tuyến", "đăng nhập elearning"],
    response: `<strong>HƯỚNG DẪN SỬ DỤNG HỆ THỐNG E-LEARNING (ELEARNING.HIU.VN) & NỘP ĐỒ ÁN</strong><br><br>
    Chào bạn! Cổng E-learning là nền tảng học tập và nộp bài tập trực tuyến chính thức của Trường ĐH Quốc tế Hồng Bàng:<br><br>
• <strong>1. Địa chỉ truy cập chính thức:</strong> <a href="https://elearning.hiu.vn" target="_blank">https://elearning.hiu.vn</a><br>
• <strong>2. Cách đăng nhập:</strong> Bấm nút <strong>"OpenID Connect / Microsoft"</strong> và đăng nhập bằng <strong>Email + Mật khẩu tài khoản Office 365</strong> trường cấp.<br>
• <strong>3. Học tập & Tải tài liệu:</strong> Vào mục <em>"My courses / Khóa học của tôi"</em> để tải slide bài giảng, giáo trình PDF, xem video và tham gia diễn đàn môn học.<br>
• <strong>4. Nộp bài tập & Nộp đồ án tốt nghiệp:</strong><br>
  - Nhấp vào mục bài tập/đồ án tương ứng (Assignment) ➔ Bấm <strong>"Add submission / Nộp bài"</strong>.<br>
  - Kéo thả file tiểu luận, đồ án (định dạng PDF hoặc Word theo yêu cầu) ➔ Bấm <strong>"Save changes"</strong> để nộp bài.<br>
• <em>Lưu ý:</em> Nếu quên mật khẩu E-learning/Office 365, gửi email hỗ trợ về: <code>itoffice@hiu.vn</code>.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-dang-nhap-he-thong-e-learning/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-graduation-cap"></i> Hướng dẫn đăng nhập Elearning</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-sinh-vien-nop-do-an/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-file-arrow-up"></i> Hướng dẫn sinh viên nộp đồ án</a>
      <a href="https://elearning.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Mở cổng elearning.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: [
      "tham gia vào lớp học trực tuyến", "tham gia lớp học trực tuyến",
      "hướng dẫn tham gia vào lớp học trực tuyến", "hướng dẫn tham gia lớp học trực tuyến",
      "vào lớp học trực tuyến", "lớp học trực tuyến", "cách vào lớp học trực tuyến",
      "ms teams", "teams", "microsoft teams sinh viên", "lớp học ảo teams", "vào lớp học ảo",
      "teams trên điện thoại", "teams trên máy tính", "mã code teams"
    ],
    response: `<strong>HƯỚNG DẪN THAM GIA VÀO LỚP HỌC TRỰC TUYẾN</strong><br><br>
    Chào bạn! Để tham gia vào lớp học trực tuyến theo lịch học của Trường Đại học Quốc tế Hồng Bàng (HIU), bạn thực hiện theo hướng dẫn chính thức sau:<br><br>
• <strong>1. Đăng nhập hệ thống:</strong> Sử dụng tài khoản <strong>Cổng thông tin sinh viên (<a href="https://student.hiu.vn" target="_blank">student.hiu.vn</a>)</strong> và tài khoản <strong>Microsoft Office 365 (<code>@hiu.vn</code>)</strong> do Nhà trường cấp.<br>
• <strong>2. Truy cập lớp học trực tuyến theo lịch:</strong> Kiểm tra lịch học trực tuyến của học phần ➔ bấm vào liên kết tham gia lớp học trực tuyến tương ứng để vào phòng học đúng ca học.<br>
• <strong>3. Xem hướng dẫn chi tiết từng bước (kèm hình ảnh minh họa):</strong> Bạn vui lòng bấm vào nút bên dưới để xem đầy đủ tài liệu hướng dẫn chính thức từ Trường.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-tham-gia-vao-lop-hoc-truc-tuyen/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-chalkboard-user"></i> Hướng dẫn tham gia vào lớp học trực tuyến</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-globe"></i> Vào cổng student.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: [
      "turnitin", "turtini", "turntin", "turtin", "turnit", "đạo văn", "chống đạo văn", "phần mềm chống đạo văn",
      "kiểm tra đạo văn", "trùng lặp", "độ tương đồng", "turnitin sinh viên", "check đạo văn", "check turnitin",
      "tài khoản turnitin", "lớp turnitin", "nộp bài turnitin", "tỷ lệ trùng lặp"
    ],
    response: `<strong>HƯỚNG DẪN SỬ DỤNG PHẦN MỀM CHỐNG ĐẠO VĂN TURNITIN CHO SINH VIÊN</strong><br><br>
    Chào bạn! Phần mềm chống đạo văn Turnitin được HIU tích hợp nhằm hỗ trợ sinh viên và học viên cao học kiểm tra tính liêm chính học thuật và tỷ lệ trùng lặp tài liệu:<br><br>
• <strong>1. Phương thức sử dụng:</strong><br>
  - <em>Cách 1 (Tích hợp trên E-learning):</em> Khi Thầy/Cô yêu cầu nộp bài qua Turnitin, sinh viên nộp bài trực tiếp tại mục Assignment trên <a href="https://elearning.hiu.vn" target="_blank">elearning.hiu.vn</a>. Hệ thống sẽ tự động quét và trả về báo cáo tỷ lệ tương đồng (Similarity Report).<br>
  - <em>Cách 2 (Tài khoản độc lập):</em> Đối với khóa luận tốt nghiệp hoặc đề tài NCKH, sinh viên được Khoa/Bộ môn hướng dẫn nộp bài kiểm tra qua tài khoản Turnitin do Khoa điều phối.<br>
• <strong>2. Quy định tỷ lệ trùng lặp:</strong> Tỷ lệ phần trăm tương đồng cho phép tuân theo Quy chế đào tạo và Liêm chính học thuật của Nhà trường.<br>
• <strong>3. Xem chi tiết báo cáo:</strong> Sinh viên có thể bấm vào chỉ số phần trăm màu sắc để xem chi tiết các đoạn văn bản bị trùng lặp nguồn nhằm trích dẫn và chỉnh sửa hợp lệ.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-turnitin-cho-hoc-vien/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-shield-halved"></i> Xem bài viết Turnitin cho sinh viên - học viên</a>
      <a href="https://elearning.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-graduation-cap"></i> Vào cổng elearning.hiu.vn</a>
      <a href="https://www.turnitin.com" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Trang chủ Turnitin.com</a>
    </div>`
  },
  {
    role: 'student',
    keywords: [
      "oneuni", "ứng dụng oneuni", "app oneuni", "app sinh viên", "oneuni sinh viên", "quét qr điểm danh",
      "điểm danh app", "tải app oneuni", "cài đặt oneuni", "điểm danh oneuni", "hướng dẫn oneuni",
      "sử dụng oneuni", "qr code điểm danh", "điểm danh trên điện thoại", "điểm danh lớp học"
    ],
    response: `<strong>HƯỚNG DẪN SINH VIÊN SỬ DỤNG ỨNG DỤNG ĐẠI HỌC SỐ ONEUNI</strong><br><br>
    Chào bạn! Ứng dụng OneUni là ứng dụng di động đại học số tiện ích cho sinh viên HIU:<br><br>
• <strong>1. Tải và cài đặt:</strong> Tìm kiếm từ khóa <em>"OneUni"</em> trên App Store (iOS) hoặc Google Play Store (Android).<br>
• <strong>2. Đăng nhập:</strong> Chọn đơn vị <strong>Đại học Quốc tế Hồng Bàng</strong> ➔ Đăng nhập bằng Mã số sinh viên (MSSV) và mật khẩu portal student.<br>
• <strong>3. Các tính năng nổi bật:</strong><br>
  - <strong>Điểm danh bằng mã QR:</strong> Mở app OneUni ➔ Bật chức năng quét mã QR ➔ Quét mã QR Code động do Giảng viên hiển thị trên màn hình máy chiếu lớp học.<br>
  - <strong>Tra cứu thời khóa biểu & Lịch thi:</strong> Xem phòng học, ca học, tên môn học và cập nhật tiến độ đào tạo mỗi ngày.<br>
  - <strong>Theo dõi kết quả học tập & Điểm rèn luyện:</strong> Tra cứu điểm số học kỳ nhanh chóng ngay trên điện thoại.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-ung-dung-oneuni/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-mobile-screen"></i> Xem bài viết hướng dẫn OneUni</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Cổng student.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["tân sinh viên", "nhập học", "chọn nguyện vọng", "nhập học trực tuyến", "hồ sơ nhập học", "thí sinh nhập học"],
    response: `<strong>HƯỚNG DẪN TÂN SINH VIÊN CHỌN NGUYỆN VỌNG & NHẬP HỌC TRỰC TUYẾN</strong><br><br>
    Chào bạn! Dành cho thí sinh trúng tuyển và tân sinh viên hoàn tất thủ tục nhập học vào Trường ĐH Quốc tế Hồng Bàng:<br><br>
• <strong>Bước 1:</strong> Thí sinh truy cập trang thông tin nhập học: <a href="https://student.hiu.vn" target="_blank">student.hiu.vn</a> (hoặc cổng tuyển sinh HIU).<br>
• <strong>Bước 2:</strong> Vào mục <em>"Chọn nguyện vọng nhập học"</em> ➔ Xác nhận ngành học trúng tuyển chính thức.<br>
• <strong>Bước 3:</strong> Kê khai hồ sơ tân sinh viên trực tuyến, tải lên bản chụp/scan các giấy tờ theo yêu cầu (Học bạ, Bằng/Giấy chứng nhận tốt nghiệp THPT, CCCD).<br>
• <strong>Bước 4:</strong> Nộp học phí tạm thu nhập học qua cổng thanh toán trực tuyến.<br>
• <strong>Bước 5:</strong> Sau khi hoàn tất, Nhà trường sẽ cấp Mã số sinh viên (MSSV) chính thức và tài khoản dịch vụ CNTT để sinh viên sử dụng suốt khóa học.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-thi-sinh-nhap-hoc-truc-tuyen/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-user-plus"></i> Hướng dẫn thí sinh nhập học trực tuyến</a>
      <a href="https://student.hiu.vn/sinh-vien/tin-tuc/huong-dan-chon-nguyen-vong-nhap-hoc.html" target="_blank" class="btn-bot-action"><i class="fa-solid fa-list-check"></i> Hướng dẫn chọn nguyện vọng nhập học</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["cập nhật thông tin sinh viên", "đề xuất cập nhật", "sửa thông tin", "đổi số điện thoại sinh viên", "đổi cccd", "thông tin sinh viên"],
    response: `<strong>HƯỚNG DẪN XEM & ĐỀ XUẤT CẬP NHẬT THÔNG TIN SINH VIÊN</strong><br><br>
    Chào bạn! Khi có thay đổi về thông tin cá nhân (Số điện thoại, địa chỉ liên hệ, email cá nhân, CCCD):<br><br>
• <strong>Bước 1:</strong> Đăng nhập cổng: <a href="https://student.hiu.vn" target="_blank">https://student.hiu.vn</a>.<br>
• <strong>Bước 2:</strong> Vào menu <strong>"Thông tin chung"</strong> ➔ chọn <strong>"Đề xuất cập nhật thông tin sinh viên"</strong>.<br>
• <strong>Bước 3:</strong> Chỉnh sửa các trường thông tin cần thay đổi và tải đính kèm hình ảnh minh chứng (nếu có, ví dụ bản chụp CCCD mới).<br>
• <strong>Bước 4:</strong> Bấm <strong>"Gửi đề xuất"</strong> để Phòng Quản lý Đào tạo / Phòng Công tác Sinh viên xét duyệt và cập nhật trên hệ thống quản lý học vụ.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-xem-de-xuat-cap-nhat-thong-tin-sinh-vien/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-user-gear"></i> Hướng dẫn đề xuất cập nhật thông tin</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Vào student.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["sau đại học", "sđh", "học viên cao học", "thạc sĩ", "tiến sĩ", "cổng student sđh"],
    response: `<strong>HƯỚNG DẪN DÀNH CHO HỌC VIÊN SAU ĐẠI HỌC (SĐH) TRÊN CỔNG STUDENT</strong><br><br>
    Chào bạn! Học viên các chương trình đào tạo Sau đại học (Thạc sĩ, Tiến sĩ, Chuyên khoa) tại HIU quản lý việc học tập trên cổng student.hiu.vn:<br><br>
• Đăng nhập bằng Mã học viên và mật khẩu do Viện Đào tạo Sau đại học cấp.<br>
• Tra cứu kế hoạch học tập, thời khóa biểu các chuyên đề học phần SĐH.<br>
• Nộp học phí và lệ phí trực tuyến.<br>
• Theo dõi tiến độ luận văn, luận án và tra cứu điểm số học phần chuyên ngành.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/hdsd-xem-thong-tin-tren-cong-student_danh-cho-hoc-vien-sdh/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-graduation-cap"></i> Hướng dẫn xem thông tin dành cho HV SĐH</a>
      <a href="https://student.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Vào student.hiu.vn</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["đổi mật khẩu office 365", "đổi mật khẩu office", "đổi pass office", "đổi mật khẩu 365", "đặt lại mật khẩu office 365", "thay đổi mật khẩu office 365", "quên mật khẩu office 365", "quên mật khẩu office", "quên pass office", "quên pass 365", "lấy lại mật khẩu office 365", "đổi pass tài khoản trường", "đổi mật khẩu tài khoản office 365", "reset pass office 365", "reset mật khẩu office 365", "đổi pass office 365", "đổi mật khẩu email sinh viên", "đặt lại mật khẩu office", "đổi mật khẩu tài khoản"],
    response: `<strong>HƯỚNG DẪN THAY ĐỔI & ĐẶT LẠI MẬT KHẨU TÀI KHOẢN OFFICE 365 SINH VIÊN</strong><br><br>
    Chào bạn! Để thay đổi hoặc đặt lại mật khẩu tài khoản Microsoft Office 365 (Email sinh viên @hiu.vn), bạn thực hiện như sau:<br><br>
• <strong>1. Thay đổi mật khẩu khi còn đăng nhập được:</strong><br>
  - Truy cập <a href="https://portal.office.com" target="_blank">portal.office.com</a> hoặc <a href="https://myaccount.microsoft.com" target="_blank">myaccount.microsoft.com</a>.<br>
  - Nhấp vào biểu tượng ảnh đại diện (góc trên bên phải) ➔ chọn <strong>"Xem tài khoản" (View account)</strong>.<br>
  - Tại thẻ <strong>"Mật khẩu" (Password)</strong> ➔ bấm <strong>"Thay đổi mật khẩu"</strong>.<br>
  - Nhập mật khẩu cũ, sau đó nhập mật khẩu mới và xác nhận (tối thiểu 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt).<br><br>
• <strong>2. Đặt lại mật khẩu khi quên (Self-Service Password Reset - SSPR):</strong><br>
  - Truy cập trang đăng nhập Microsoft ➔ nhập email sinh viên ➔ bấm <strong>Tiếp theo</strong>.<br>
  - Bấm chọn <strong>"Bạn quên mật khẩu?" (Forgot my password)</strong>.<br>
  - Xác thực qua ứng dụng <strong>Microsoft Authenticator</strong> hoặc mã OTP gửi về số điện thoại đã đăng ký.<br>
  - Tiến hành thiết lập mật khẩu mới.<br><br>
• <em>Lưu ý:</em> Bạn cũng có thể vào <a href="https://student.hiu.vn" target="_blank">student.hiu.vn</a> (mục Thông tin chung ➔ Thông tin sinh viên) để xem mật khẩu khởi tạo, hoặc liên hệ trực tiếp Thư ký Khoa / Phòng CNTT nếu gặp sự cố.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-dat-lai-mat-khau-tai-khoan-office-365/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-key"></i> Hướng dẫn đặt lại mật khẩu Office 365</a>
      <a href="https://passwordreset.microsoftonline.com/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-shield-halved"></i> Cổng khôi phục mật khẩu Microsoft</a>
    </div>`
  },
  {
    role: 'student',
    keywords: ["onedrive", "lưu trữ đám mây", "onedrive sinh viên", "dung lượng onedrive", "chia sẻ file onedrive", "tải file lên onedrive", "cài onedrive"],
    response: `<strong>HƯỚNG DẪN SỬ DỤNG ONEDRIVE LƯU TRỮ ĐÁM MÂY DÀNH CHO SINH VIÊN</strong><br><br>
    Chào bạn! Tài khoản Microsoft Office 365 trường cấp đi kèm dung lượng lưu trữ đám mây OneDrive dung lượng lớn phục vụ học tập:<br><br>
• <strong>1. Truy cập OneDrive:</strong> Đăng nhập tại <a href="https://portal.office.com" target="_blank">portal.office.com</a> ➔ bấm vào biểu tượng 9 dấu chấm (App Launcher) góc trên bên trái ➔ chọn <strong>OneDrive</strong> (hoặc truy cập trực tiếp <a href="https://onedrive.live.com" target="_blank">onedrive.live.com</a>).<br>
• <strong>2. Tải lên và đồng bộ dữ liệu:</strong> Bấm <strong>"Upload" (Tải lên)</strong> để lưu trữ tài liệu học tập, slide bài giảng, đồ án, video bài tập an toàn tuyệt đối.<br>
• <strong>3. Chia sẻ tài liệu làm việc nhóm:</strong> Chọn file/thư mục ➔ bấm <strong>"Share" (Chia sẻ)</strong> ➔ nhập email @hiu.vn của bạn học cùng lớp hoặc giảng viên để cùng xem hoặc chỉnh sửa bài thuyết trình thời gian thực.<br>
• <strong>4. Ứng dụng OneDrive trên máy tính & điện thoại:</strong> Tải app OneDrive về máy tính/smartphone để tự động sao lưu dữ liệu và mở tài liệu mọi lúc mọi nơi.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-onedrive/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-cloud"></i> Hướng dẫn sử dụng OneDrive</a>
      <a href="https://onedrive.live.com" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Mở OneDrive Microsoft</a>
    </div>`
  },
  // ================= CÂU TRẢ LỜI DÀNH CHO GIẢNG VIÊN (NGUỒN: HIU.VN/HUONG-DAN-SU-DUNG/HUONG-DAN-DANH-CHO-GIANG-VIEN/) =================,
  {
    role: 'faculty',
    keywords: [
      "office 365", "office", "office365", "mật khẩu office", "pass office", "xem mật khẩu office", "xem pass 365",
      "đổi mật khẩu office 365", "quên mật khẩu office 365", "reset mật khẩu office 365", "tài khoản office 365",
      "email giảng viên", "mail giảng viên", "mail hiu", "outlook", "cài đặt office 365", "bản quyền office 365",
      "office 365 giảng viên", "office 365 gv", "microsoft 365", "ms 365", "ms365", "m365",
      "tải office giảng viên", "word excel gv", "hướng dẫn office 365 gv", "portal office giảng viên",
      "tài khoản email công vụ", "bản quyền microsoft cán bộ"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: TÀI KHOẢN MICROSOFT OFFICE 365 & EMAIL CÔNG VỤ</strong><br><br>
    Kính thưa Quý Thầy/Cô, tài khoản Microsoft Office 365 của Cán bộ - Giảng viên HIU được Nhà trường trang bị phục vụ công tác giảng dạy, nghiên cứu khoa học và liên lạc công vụ với các quyền lợi và quy trình như sau:<br><br>
• <strong>1. Quyền lợi & Tiện ích bản quyền dành cho Quý Thầy/Cô:</strong><br>
  - <strong>Tên đăng nhập (Email công vụ):</strong> Dạng <code>ten.ho@hiu.vn</code> (hoặc mã định danh CBGV theo quyết định tiếp nhận công tác).<br>
  - <strong>Bản quyền trọn gói:</strong> Miễn phí cài đặt bộ ứng dụng Microsoft Office 365 (Word, Excel, PowerPoint, Outlook, Teams...) trên tối đa <strong>05 thiết bị cá nhân</strong> (Máy tính để bàn, Laptop, Tablet, Điện thoại).<br>
  - <strong>Tích hợp giảng dạy:</strong> Dùng tài khoản Office 365 để đăng nhập hệ thống giảng dạy trực tuyến <a href="https://elearning.hiu.vn" target="_blank">elearning.hiu.vn</a> và giảng dạy qua <strong>Microsoft Teams</strong>.<br><br>
• <strong>2. Hướng dẫn Đăng nhập & Đổi mật khẩu Office 365 định kỳ:</strong><br>
  - <em>Bước 1:</em> Quý Thầy/Cô truy cập cổng Microsoft: <a href="https://portal.office.com" target="_blank">https://portal.office.com</a> hoặc <a href="https://office.com" target="_blank">https://office.com</a>.<br>
  - <em>Bước 2:</em> Đăng nhập bằng địa chỉ email <code>@hiu.vn</code> và mật khẩu hiện tại.<br>
  - <em>Bước 3:</em> Bấm vào biểu tượng <strong>Cài đặt</strong> (hình bánh răng ⚙️ ở góc trên bên phải màn hình) ➔ Chọn <strong>Password (Change your password / Đổi mật khẩu)</strong>.<br>
  - <em>Bước 4:</em> Nhập mật khẩu cũ (Old password), sau đó nhập mật khẩu mới (Create new password) và xác nhận lại ➔ Bấm <strong>Submit</strong>.<br>
  - <em>Lưu ý quy chuẩn mật khẩu:</em> Độ dài tối thiểu 10 ký tự, bao gồm chữ hoa, chữ thường, chữ số và ít nhất 01 ký tự đặc biệt (không trùng với họ tên của Thầy/Cô).<br><br>
• <strong>3. Quy trình cấp lại khi Quý Thầy/Cô quên mật khẩu Office 365:</strong><br>
  - 📢 <em>Lưu ý quan trọng:</em> Đối với Cán bộ - Giảng viên, khi quên hoặc cần đặt lại mật khẩu Office 365, Quý Thầy/Cô <strong>liên hệ trực tiếp Phòng Công nghệ thông tin</strong> để được hỗ trợ kỹ thuật reset tức thì (không cần thông qua đơn vị trung gian):<br>
  - <strong>Email tiếp nhận ưu tiên:</strong> <code>itoffice@hiu.vn</code> (Kính mong Thầy/Cô ghi rõ: Họ tên, Mã Cán bộ - Giảng viên, Khoa/Viện công tác).<br>
  - <strong>Đường dây nóng IT:</strong> <code>028.7308.3456 (ext: 3435)</code> | Hotline trực 24/7: <strong>081 7971 901</strong>.<br>
  - <strong>Văn phòng IT hỗ trợ trực tiếp:</strong> Lầu 09 – 215 Điện Biên Phủ hoặc Cơ sở Nguyễn Gia Trí.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-office-365/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-file-lines"></i> Xem bài viết Hướng dẫn sử dụng Office 365</a>
      <a href="https://portal.office.com" target="_blank" class="btn-bot-action"><i class="fa-brands fa-microsoft"></i> Cổng đăng nhập Office 365</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "authenticator", "xác thực 2 bước", "bảo mật 2 bước", "mã xác thực", "đổi máy", "mfa",
      "authenticator giảng viên", "authenticator gv", "chuyển authenticator", "đổi điện thoại giảng viên",
      "mất mã xác thực gv", "cài authenticator giảng viên", "mã otp giảng viên", "quên mã authenticator",
      "hướng dẫn authenticator cho thầy cô", "2fa giảng viên", "mfa gv"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: XÁC THỰC BẢO MẬT MICROSOFT AUTHENTICATOR</strong><br><br>
    Kính thưa Quý Thầy/Cô, ứng dụng <strong>Microsoft Authenticator</strong> là giải pháp xác thực 2 lớp (MFA) bắt buộc nhằm bảo vệ an toàn tài khoản email công vụ, dữ liệu bài giảng và thông tin nội bộ của Nhà trường:<br><br>
• <strong>1. Kích hoạt ban đầu:</strong> Quý Thầy/Cô tải ứng dụng <em>Microsoft Authenticator</em> từ App Store (iOS) hoặc Google Play (Android). Khi đăng nhập Office 365 trên máy tính, hệ thống sẽ hiển thị mã QR Code để Thầy/Cô dùng camera quét kích hoạt.<br>
• <strong>2. Khi chuyển sang điện thoại mới hoặc đổi số:</strong> Trước khi xóa app hoặc thanh lý điện thoại cũ, Quý Thầy/Cô vui lòng truy cập trang quản trị bảo mật <a href="https://mysignins.microsoft.com/security-info" target="_blank">mysignins.microsoft.com/security-info</a> bằng máy tính, chọn <em>"Add sign-in method"</em> để thêm thiết bị điện thoại mới.<br>
• <strong>3. Khi Quý Thầy/Cô mất máy, hỏng thiết bị hoặc không nhận được mã OTP:</strong> Kính mời Quý Thầy/Cô liên hệ Phòng CNTT qua Hotline <code>028.7308.3456 (ext 3435)</code>, Hotline di động <code>081 7971 901</code> hoặc email <code>itoffice@hiu.vn</code> để kỹ thuật viên gỡ xác thực cũ và cấp mã tạm thời đăng nhập ngay.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/xac-thuc-2-buoc-qua-ung-dung-microsoft-authenticator/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-shield-halved"></i> Xem bài viết Xác thực 2 bước</a>
      <a href="https://mysignins.microsoft.com/security-info" target="_blank" class="btn-bot-action"><i class="fa-solid fa-lock"></i> Trang bảo mật MySignIns</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "onedrive", "onedrive giảng viên", "lưu trữ đám mây", "lưu trữ bài giảng", "drive hiu",
      "dung lượng onedrive", "tải file lên onedrive gv", "chia sẻ giáo trình", "lưu giáo trình đám mây",
      "onedrive 1tb giảng viên", "đồng bộ onedrive", "dung lượng onedrive gv"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: LƯU TRỮ ĐÁM MÂY ONEDRIVE</strong><br><br>
    Kính thưa Quý Thầy/Cô, tài khoản Office 365 do HIU cấp đi kèm dịch vụ lưu trữ đám mây OneDrive bảo mật cao phục vụ công tác giảng dạy:<br><br>
• <strong>1. Truy cập OneDrive:</strong> Đăng nhập cổng <a href="https://portal.office.com" target="_blank">portal.office.com</a> ➔ Bấm vào biểu tượng ứng dụng (App launcher ở góc trên bên trái) ➔ Chọn <strong>OneDrive</strong>.<br>
• <strong>2. Lưu trữ & Đồng bộ dữ liệu:</strong> Thầy/Cô có thể tải lên bài giảng, đề thi, tài liệu nghiên cứu và đồng bộ tự động giữa máy tính cá nhân và đám mây.<br>
• <strong>3. Chia sẻ tài liệu cho sinh viên và đồng nghiệp:</strong> Tạo liên kết chia sẻ quyền Xem (View only) hoặc Chỉnh sửa (Edit) thuận tiện mà không sợ thất lạc dữ liệu.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-onedrive/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-cloud"></i> Hướng dẫn sử dụng OneDrive trên Office 365</a>
      <a href="https://portal.office.com" target="_blank" class="btn-bot-action"><i class="fa-brands fa-microsoft"></i> Cổng đăng nhập Office 365</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "lịch giảng dạy", "lich giang day", "xem lịch dạy", "xem lich day", "lịch dạy giảng viên",
      "đổi mật khẩu lecturer", "pass lecturer", "quên mật khẩu giảng viên", "quên mật khẩu portal",
      "quên mật khẩu portal giảng viên", "quên pass portal", "quên mật khẩu lecturer",
      "quên mật khẩu lecturer.hiu.vn", "đổi mật khẩu portal giảng viên", "đổi mật khẩu portal",
      "reset mật khẩu giảng viên", "mật khẩu lecturer", "mật khẩu cổng giảng viên", "cổng giảng viên",
      "lecturer.hiu.vn", "tra cứu lịch dạy", "xem thời khóa biểu giảng dạy", "lịch dạy học kỳ",
      "thời khóa biểu gv", "đăng nhập portal giảng viên", "đăng nhập lecturer", "quên pass lecturer.hiu.vn",
      "reset pass portal gv", "mất mật khẩu portal giảng viên", "cổng thông tin cán bộ giảng viên",
      "portal giảng viên", "portal cbgv", "thời khóa biểu giảng viên", "lịch dạy tuần này"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: LỊCH GIẢNG DẠY & ĐỔI MẬT KHẨU CỔNG LECTURER.HIU.VN</strong><br><br>
    Kính thưa Quý Thầy/Cô, Cổng thông tin Cán bộ - Giảng viên (lecturer.hiu.vn) hỗ trợ Quý Thầy/Cô tra cứu kế hoạch giảng dạy và quản lý tài khoản portal thuận tiện:<br><br>
• <strong>Cổng thông tin giảng viên:</strong> <a href="https://lecturer.hiu.vn" target="_blank">https://lecturer.hiu.vn</a><br>
• <strong>1. Tra cứu Lịch giảng dạy:</strong><br>
  - Quý Thầy/Cô đăng nhập vào <code>lecturer.hiu.vn</code> bằng tài khoản Cán bộ - Giảng viên.<br>
  - Chọn menu <strong>"Lịch giảng dạy"</strong> (hoặc tra cứu nhanh trên ứng dụng di động <strong>OneUni</strong>).<br>
  - Quý Thầy/Cô có thể theo dõi chi tiết theo tuần, tháng, xem phòng học, ca học, cơ sở (Điện Biên Phủ hoặc Nguyễn Gia Trí) và danh sách sĩ số lớp.<br>
• <strong>2. Đổi mật khẩu đăng nhập cổng giảng viên:</strong><br>
  - Quý Thầy/Cô vào menu <strong>"Thông tin cá nhân"</strong> ➔ chọn mục <strong>"Đổi mật khẩu"</strong>.<br>
  - Nhập mật khẩu hiện tại, nhập mật khẩu mới và xác nhận.<br>
  - <em>Trường hợp Quý Thầy/Cô quên mật khẩu portal:</em> Kính mời Thầy/Cô liên hệ Phòng CNTT qua email <code>itoffice@hiu.vn</code> hoặc hotline <code>028.7308.3456 (ext 3435)</code> / <code>081 7971 901</code> để được hỗ trợ reset ngay.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-xem-lich-giang-day/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-calendar-days"></i> Hướng dẫn xem lịch giảng dạy</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-su-dung-tich-hop-ms-team-vao-lich-giang/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-calendar-plus"></i> Tích hợp MS-Team vào lịch giảng</a>
      <a href="https://lecturer.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-chalkboard-user"></i> Vào cổng lecturer.hiu.vn</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "báo nghỉ", "bao nghi", "dạy bù", "day bu", "báo bù", "bao bu", "dạy thay", "day thay",
      "đề xuất dạy thay", "duyệt báo nghỉ", "duyệt cấp khoa", "xin nghỉ dạy", "đăng ký dạy bù",
      "lịch dạy bù", "thủ tục báo nghỉ", "đơn xin báo nghỉ", "phần mềm báo nghỉ",
      "quy trình báo nghỉ dạy bù", "đổi lịch dạy", "xin đổi lịch dạy", "báo vắng dạy"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: ĐĂNG KÝ BÁO NGHỈ, DẠY BÙ & ĐỀ XUẤT DẠY THAY</strong><br><br>
    Kính thưa Quý Thầy/Cô, để thực hiện các thủ tục báo vắng, đăng ký dạy bù hoặc phân công dạy thay trên hệ thống quản lý đào tạo, Quý Thầy/Cô thực hiện các bước sau:<br><br>
• <strong>Bước 1:</strong> Quý Thầy/Cô đăng nhập cổng thông tin <a href="https://lecturer.hiu.vn" target="_blank">lecturer.hiu.vn</a>.<br>
• <strong>Bước 2:</strong> Vào menu <strong>"Sổ tay giảng dạy lớp học phần"</strong> ➔ Chọn lớp học phần và buổi học tương ứng.<br>
• <strong>Bước 3:</strong> Tại buổi học cần thao tác, Quý Thầy/Cô lựa chọn:<br>
  - <strong>Báo nghỉ / Báo dạy bù:</strong> Bấm <em>"Đăng ký nghỉ / Đăng ký dạy bù"</em> ➔ Nhập lý do, chọn thời gian và phòng học bù dự kiến.<br>
  - <strong>Đề xuất dạy thay:</strong> Bấm <em>"Đề xuất dạy thay"</em> ➔ Tìm kiếm và chọn Thầy/Cô Giảng viên dạy thay đã thỏa thuận.<br>
• <strong>Bước 4 (Duyệt cấp Khoa):</strong> Ban Chủ nhiệm Khoa hoặc Thư ký Khoa truy cập phân hệ Quản lý cấp Khoa trên <code>lecturer.hiu.vn</code> để phê duyệt trực tuyến phiếu báo nghỉ/bù/dạy thay của Quý Thầy/Cô.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-dang-ky-nghi-dang-ky-day-bu/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-file-signature"></i> Hướng dẫn đăng ký nghỉ/dạy bù</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-de-xuat-day-thay/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-user-clock"></i> Hướng dẫn đề xuất dạy thay</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-duyet-bao-nghi-bao-bu-day-thay-cap-khoa/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-check-double"></i> Hướng dẫn duyệt cấp Khoa</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "sổ tay giảng dạy", "so tay giang day", "điểm danh sinh viên", "diem danh sinh vien",
      "điểm danh gv", "điểm danh giảng viên", "chuyên cần sinh viên", "nhập điểm portal",
      "nhập điểm thi", "nhập điểm quá trình", "sổ điểm điện tử", "sổ tay lớp học phần",
      "quản lý chuyên cần", "điểm danh lớp học phần", "khóa sổ điểm", "nhập điểm sinh viên",
      "chấm điểm chuyên cần", "sổ tay điện tử"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: SỔ TAY GIẢNG DẠY & ĐIỂM DANH SINH VIÊN</strong><br><br>
    Kính thưa Quý Thầy/Cô, hệ thống Sổ tay giảng dạy trực tuyến hỗ trợ Thầy/Cô theo dõi tiến độ học phần và điểm danh sinh viên chính xác:<br><br>
• <strong>Truy cập:</strong> Quý Thầy/Cô đăng nhập <a href="https://lecturer.hiu.vn" target="_blank">lecturer.hiu.vn</a> ➔ Vào mục <strong>"Sổ tay giảng dạy lớp học phần"</strong>.<br>
• <strong>1. Quản lý sổ tay học phần:</strong> Quý Thầy/Cô xem danh sách lớp, đề cương chi tiết học phần, lịch trình buổi học và cập nhật nội dung bài giảng sau mỗi buổi dạy.<br>
• <strong>2. Điểm danh chuyên cần sinh viên:</strong><br>
  - <em>Cách 1 (Thao tác trên Web portal):</em> Quý Thầy/Cô chọn buổi học trong Sổ tay giảng dạy ➔ Đánh dấu trạng thái Hiện diện / Vắng có phép / Vắng không phép ➔ Nhấn <strong>"Lưu điểm danh"</strong>.<br>
  - <em>Cách 2 (Quét mã QR Code nhanh qua App OneUni):</em> Thầy/Cô mở app OneUni trên điện thoại, chọn lớp học và bật tính năng hiển thị <strong>mã QR điểm danh động</strong> lên màn hình máy chiếu để sinh viên trong lớp dùng app quét trực tiếp.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-so-tay-giang-day-lop-hoc-phan/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-book-open"></i> Hướng dẫn Sổ tay giảng dạy</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-diem-danh-sinh-vien/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-clipboard-user"></i> Hướng dẫn điểm danh sinh viên</a>
      <a href="https://lecturer.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-chalkboard-user"></i> Vào cổng lecturer.hiu.vn</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "sổ tay cố vấn", "so tay co van", "cố vấn học tập", "co van hoc tap", "cvht",
      "sổ tay cvht", "công tác cố vấn học tập", "quản lý lớp chủ nhiệm", "sinh viên cảnh báo học vụ",
      "duyệt học phần cvht", "tư vấn học tập sinh viên", "lớp chủ nhiệm", "cảnh báo học vụ sinh viên"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: SỔ TAY CỐ VẤN HỌC TẬP (CVHT)</strong><br><br>
    Kính thưa Quý Thầy/Cô phụ trách công tác Cố vấn học tập tại các Khoa/Viện trường Đại học Quốc tế Hồng Bàng:<br><br>
• <strong>Truy cập hệ thống:</strong> Quý Thầy/Cô đăng nhập cổng <a href="https://lecturer.hiu.vn" target="_blank">lecturer.hiu.vn</a> ➔ Chọn menu <strong>"Sổ tay cố vấn học tập"</strong>.<br>
• <strong>Các chức năng nghiệp vụ trọng tâm dành cho Quý Thầy/Cô:</strong><br>
  - <strong>Quản lý danh sách lớp chủ nhiệm:</strong> Tra cứu nhanh MSSV, thông tin liên lạc, hồ sơ học vụ và tình trạng bảo lưu/thôi học của từng sinh viên.<br>
  - <strong>Theo dõi tiến độ tích lũy tín chỉ & GPA:</strong> Kịp thời nắm bắt sinh viên có nguy cơ cảnh cáo học vụ, nợ môn hoặc chưa đạt chuẩn đầu ra để có giải pháp đồng hành, tư vấn.<br>
  - <strong>Tư vấn và duyệt kế hoạch học tập:</strong> Hỗ trợ sinh viên đăng ký học phần đúng tiến độ khung chương trình đào tạo từng học kỳ.<br>
  - <strong>Đánh giá rèn luyện:</strong> Ghi nhận và phê duyệt điểm đánh giá rèn luyện học kỳ của sinh viên.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-so-tay-co-van-hoc-tap/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-user-graduate"></i> Xem hướng dẫn Sổ tay CVHT</a>
      <a href="https://lecturer.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-chalkboard-user"></i> Vào cổng lecturer.hiu.vn</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "tính vượt giờ", "tinh vuot gio", "vượt giờ", "vuot gio", "quản lý tính vượt giờ",
      "phần mềm ems", "ems cấp khoa", "ems", "tiết chuẩn giảng viên", "tính giờ giảng",
      "nghiệm thu giờ giảng", "thanh toán vượt giờ", "phần mềm tính vượt giờ", "ems giảng viên",
      "quy đổi giờ giảng", "định mức giờ giảng", "kê khai vượt giờ", "vượt định mức",
      "vượt định mức giảng viên", "tính giờ vượt định mức", "tính vượt định mức", "giờ vượt định mức"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: QUẢN LÝ TÍNH VƯỢT GIỜ & PHẦN MỀM EMS CẤP KHOA</strong><br><br>
    Kính thưa Quý Thầy/Cô, hệ thống quản lý đào tạo hỗ trợ Thầy/Cô theo dõi định mức và thanh toán giờ giảng dạy chuẩn xác:<br><br>
• <strong>1. Phân hệ Quản lý tính vượt giờ dành cho Quý Thầy/Cô:</strong><br>
  - Quý Thầy/Cô đăng nhập <a href="https://lecturer.hiu.vn" target="_blank">lecturer.hiu.vn</a> ➔ Chọn mục <strong>"Quản lý tính vượt giờ"</strong>.<br>
  - Hệ thống tự động tổng hợp số tiết chuẩn, số giờ giảng dạy thực tế, giờ quy đổi hướng dẫn thực hành/khóa luận/đồ án và số giờ vượt định mức giảng dạy hàng năm.<br>
  - Quý Thầy/Cô kiểm tra, đối soát và gửi xác nhận trực tuyến về Văn phòng Khoa/Phòng Nhân sự.<br>
• <strong>2. Phần mềm quản lý đào tạo EMS cấp Khoa:</strong><br>
  - Dành cho Quý Thầy/Cô Ban Chủ nhiệm Khoa, Trưởng Bộ môn và Thư ký Khoa trong công tác phân công giảng dạy, duyệt khối lượng giờ giảng và quản lý tiến độ đào tạo.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-quan-ly-tinh-vuot-gio/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-clock"></i> Hướng dẫn Quản lý tính vượt giờ</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-phan-mem-ems-cap-khoa/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-network-wired"></i> Hướng dẫn Phần mềm EMS cấp Khoa</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "nghiên cứu khoa học", "nghien cuu khoa hoc", "nckh", "cổng nckh", "đề tài nckh",
      "đăng ký đề tài nckh", "nộp thuyết minh nckh", "nghiệm thu nckh", "cổng nckh.hiu.vn",
      "hệ thống quản lý khoa học", "bài báo khoa học", "nghiên cứu khoa học giảng viên",
      "kê khai nckh", "đề tài khoa học công nghệ", "nckh gv"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: CỔNG THÔNG TIN NGHIÊN CỨU KHOA HỌC (NCKH)</strong><br><br>
    Kính thưa Quý Thầy/Cô, Cổng thông tin NCKH phục vụ Quý Thầy/Cô đăng ký, quản lý đề tài nghiên cứu và kê khai thành tích khoa học hàng năm:<br><br>
• <strong>Đăng nhập:</strong> Quý Thầy/Cô sử dụng tài khoản Cán bộ - Giảng viên để đăng nhập vào phân hệ Nghiên cứu khoa học của Nhà trường.<br>
• <strong>Quy trình thực hiện dành cho Quý Thầy/Cô:</strong><br>
  - <strong>Đăng ký thuyết minh đề tài:</strong> Đăng ký đề tài NCKH các cấp (Cấp Trường, Cấp Tỉnh/Bộ, Đề tài trọng điểm).<br>
  - <strong>Báo cáo tiến độ & Nghiệm thu:</strong> Cập nhật hồ sơ tiến độ, báo cáo tài chính và biên bản nghiệm thu trực tuyến.<br>
  - <strong>Kê khai công bố khoa học:</strong> Khai báo danh mục bài báo khoa học (Scopus/WoS, Tạp chí chuyên ngành trong nước), kỷ yếu hội thảo và bằng sở hữu trí tuệ để hệ thống ghi nhận giờ nghiên cứu khoa học chuẩn.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-su-dung-cong-nghien-cuu-khoa-hoc/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-flask"></i> Hướng dẫn Cổng NCKH HIU</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-su-dung-cong-nghien-cuu-khoa-hoc_2/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-microscope"></i> Hướng dẫn Cổng NCKH mới</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "hướng dẫn sử dụng e-learning", "hướng dẫn sử dụng elearning", "hướng dẫn e-learning",
      "hướng dẫn elearning", "sử dụng e-learning", "sử dụng elearning", "e-learning", "elearning",
      "lms", "cổng e-learning", "cổng elearning", "elearning.hiu.vn", "e-learning giảng viên",
      "elearning giảng viên", "e-learning gv", "elearning gv", "đăng nhập e-learning",
      "đăng nhập elearning", "tài khoản e-learning", "tài khoản elearning", "moodle", "moodle hiu",
      "học trực tuyến", "giảng dạy trực tuyến", "xây dựng bài giảng", "bài giảng elearning",
      "bài giảng e-learning", "lớp học ảo", "tạo lớp học ảo", "mã code lớp", "backup bài giảng",
      "restore bài giảng", "chấm điểm elearning", "công cụ đánh giá", "gradebook", "chuẩn bị giảng dạy",
      "tạo bài tập elearning", "tạo quiz elearning", "tạo đề thi trắc nghiệm gv", "tạo phòng teams",
      "tạo lớp học teams", "mã code teams", "lên lịch dạy teams", "ghi hình bài giảng teams",
      "record teams", "dạy online gv", "nộp bài e-learning", "tải bài giảng elearning"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: GIẢNG DẠY TRỰC TUYẾN E-LEARNING & MICROSOFT TEAMS</strong><br><br>
    Kính thưa Quý Thầy/Cô, Cổng E-learning chính thức kết hợp Microsoft Teams là nền tảng giảng dạy trực tuyến đồng bộ của Nhà trường:<br>
• <strong>Địa chỉ cổng E-learning:</strong> <a href="https://elearning.hiu.vn" target="_blank">https://elearning.hiu.vn</a><br><br>
• <strong>1. Chuẩn bị giảng dạy:</strong> Quý Thầy/Cô đăng nhập bằng tài khoản email <code>@hiu.vn</code> (Microsoft Office 365) để truy cập danh sách lớp học phần được phân công.<br>
• <strong>2. Xây dựng bài giảng E-learning:</strong> Kích hoạt <em>"Turn editing on"</em> ➔ Đăng tải tài liệu (PDF, Slide, Video, SCORM) ➔ Thiết lập bài tập (Assignment) và tạo bộ câu hỏi trắc nghiệm (Quiz).<br>
• <strong>3. Tạo lớp học ảo & gắn mã code Teams:</strong> Quý Thầy/Cô tạo phòng học trên <strong>Microsoft Teams</strong> ➔ Lấy liên kết phòng họp hoặc mã Code lớp học ➔ Chèn trực tiếp vào khóa học trên E-learning để sinh viên tham gia đúng lịch.<br>
• <strong>4. Sao lưu (Backup) & Phục hồi (Restore) khóa học:</strong> Quý Thầy/Cô sử dụng tính năng Course Management để sao lưu toàn bộ cấu trúc bài giảng và phục hồi sang học kỳ tiếp theo thuận tiện.<br>
• <strong>5. Đánh giá & Chấm điểm:</strong> Thầy/Cô sử dụng sổ điểm điện tử Gradebook để chấm bài tập, bài kiểm tra và xuất file Excel bảng điểm quá trình.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-cac-buoc-chuan-bi-giang-day-hoc-truc-tuyen-cho-giang-vien/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-list-check"></i> Các bước chuẩn bị giảng dạy</a>
      <a href="https://hiu.vn/huong-dan-su-dung/cac-buoc-xay-dung-bai-giang-e-elearning/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-chalkboard"></i> Các bước xây dựng bài giảng</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-tao-lop-hoc-ao-tren-elearing/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-video"></i> Tạo lớp học ảo & mã code</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-su-dung-tich-hop-ms-team-vao-lich-giang/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-calendar-plus"></i> Tích hợp MS-Team vào lịch giảng</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-backup-restore-bai-giang/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-box-archive"></i> Hướng dẫn Backup & Restore</a>
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-su-dung-cong-cu-danh-gia-cham-diem/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-marker"></i> Công cụ đánh giá/chấm điểm</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "tích hợp ms-team", "tích hợp ms-team vào lịch giảng", "tích hợp ms team", "tích hợp ms teams",
      "tích hợp teams vào lịch giảng", "tích hợp microsoft teams vào lịch giảng", "ms-team lịch giảng",
      "lịch giảng trực tuyến", "tích hợp lịch giảng trực tuyến", "gắn link teams vào lịch giảng",
      "liên kết teams vào lịch giảng", "thêm ms-team vào lịch giảng", "hướng dẫn giảng viên tích hợp ms-team",
      "tích hợp teams lecturer", "tích hợp teams cổng giảng viên"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: TÍCH HỢP MS-TEAM VÀO LỊCH GIẢNG TRỰC TUYẾN</strong><br><br>
    Kính thưa Quý Thầy/Cô, tính năng tích hợp <strong>Microsoft Teams (MS-Team)</strong> trực tiếp vào lịch giảng trực tuyến giúp Thầy/Cô đồng bộ phòng học ảo ngay trên lịch giảng dạy của Nhà trường, để sinh viên truy cập đúng lớp học nhanh chóng và thuận tiện:<br><br>
• <strong>1. Chuẩn bị tài khoản:</strong> Quý Thầy/Cô sử dụng tài khoản <strong>Cổng thông tin giảng viên (<a href="https://lecturer.hiu.vn" target="_blank">lecturer.hiu.vn</a>)</strong> và tài khoản <strong>Microsoft Office 365 (<code>@hiu.vn</code>)</strong> đã kích hoạt MS Teams.<br>
• <strong>2. Quy trình tích hợp MS-Team vào lịch giảng:</strong><br>
  - Đăng nhập hệ thống giảng dạy trực tuyến và mở mục <strong>Lịch giảng dạy</strong> của lớp học phần.<br>
  - Chọn buổi dạy / lớp học phần trực tuyến cần tạo phòng học ➔ thực hiện thao tác <strong>tích hợp / gắn liên kết phòng họp MS-Team</strong> theo đúng hướng dẫn chi tiết từng bước của Trường.<br>
  - Sau khi lưu, liên kết phòng học MS-Team sẽ tự động đồng bộ để Quý Thầy/Cô và sinh viên vào lớp đúng giờ.<br>
• <strong>3. Xem tài liệu hướng dẫn chi tiết từng bước (kèm hình ảnh minh họa):</strong> Quý Thầy/Cô vui lòng bấm vào nút bên dưới để mở bài viết chính thức trên cổng thông tin HIU.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-su-dung-tich-hop-ms-team-vao-lich-giang/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-calendar-plus"></i> Hướng dẫn tích hợp MS-Team vào lịch giảng trực tuyến</a>
      <a href="https://lecturer.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-chalkboard-user"></i> Vào cổng lecturer.hiu.vn</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "turnitin", "turtini", "turntin", "turtin", "turnit", "đạo văn", "chống đạo văn",
      "phần mềm chống đạo văn", "kiểm tra đạo văn", "trùng lặp", "độ tương đồng",
      "similarity report", "tài khoản turnitin", "turnitin giảng viên", "turnitin gv",
      "tạo lớp turnitin", "cấp tài khoản turnitin", "turnitin feedback studio", "chấm bài turnitin",
      "kiểm tra trùng lặp khóa luận", "check đạo văn giảng viên", "turnitin instructor"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: SỬ DỤNG PHẦN MỀM CHỐNG ĐẠO VĂN TURNITIN</strong><br><br>
    Kính thưa Quý Thầy/Cô, giải pháp chống đạo văn Turnitin được HIU tích hợp giúp Thầy/Cô kiểm tra tính liêm chính học thuật và độ tương đồng tài liệu thuận tiện:<br><br>
• <strong>1. Mục đích sử dụng phục vụ công tác giảng dạy:</strong><br>
  - Kiểm tra chống đạo văn và độ trùng lặp đối với tiểu luận học phần, báo cáo thực tập, đồ án/khóa luận tốt nghiệp của sinh viên, cũng như đề tài Nghiên cứu khoa học (NCKH).<br>
  - Sử dụng bộ công cụ <em>Turnitin Feedback Studio</em> để chấm điểm điện tử, ghi chú và phản hồi trực tiếp cho sinh viên.<br>
• <strong>2. Tích hợp trực tiếp trên Cổng E-learning (elearning.hiu.vn):</strong><br>
  - Khi tạo bài tập (Assignment) trên môn học E-learning, Quý Thầy/Cô kích hoạt tính năng <strong>Turnitin Plagiarism Plugin</strong>.<br>
  - Hệ thống tự động quét bài nộp của sinh viên và xuất báo cáo tỷ lệ tương đồng (Similarity Report) kèm chi tiết nguồn trùng lặp.<br>
• <strong>3. Cấp và hỗ trợ tài khoản Turnitin Instructor (Giảng viên):</strong><br>
  - Tài khoản của Quý Thầy/Cô được phân quyền qua sự điều phối của Phòng Quản lý Đào tạo, Khoa/Viện hoặc Phòng CNTT.<br>
  - <em>Khi Quý Thầy/Cô cần hỗ trợ tài khoản hoặc kỹ thuật:</em> Kính mời Thầy/Cô liên hệ Phòng CNTT qua email <code>itoffice@hiu.vn</code> hoặc hotline <code>028.7308.3456 (ext 3435)</code> / <code>081 7971 901</code>.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-su-dung-chong-dao-van-turnitin/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-shield-halved"></i> Hướng dẫn Giảng viên sử dụng Turnitin</a>
      <a href="https://elearning.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-graduation-cap"></i> Vào cổng elearning.hiu.vn</a>
      <a href="https://www.turnitin.com" target="_blank" class="btn-bot-action"><i class="fa-solid fa-arrow-up-right-from-square"></i> Trang chủ Turnitin.com</a>
    </div>`
  },
  {
    role: 'faculty',
    keywords: [
      "oneuni", "ứng dụng oneuni", "app giảng viên", "app sinh viên", "oneuni giảng viên",
      "oneuni gv", "app oneuni", "điểm danh oneuni gv", "điểm danh qr giảng viên", "mở qr điểm danh",
      "chiếu mã qr điểm danh", "app oneuni giảng viên", "tải oneuni giảng viên", "lịch dạy trên oneuni",
      "oneuni cho thầy cô", "quét qr oneuni gv"
    ],
    response: `<strong>HƯỚNG DẪN DÀNH CHO QUÝ THẦY/CÔ: SỬ DỤNG ỨNG DỤNG DI ĐỘNG ONEUNI</strong><br><br>
    Kính thưa Quý Thầy/Cô, ứng dụng đại học số OneUni trên điện thoại thông minh hỗ trợ Thầy/Cô tra cứu lịch dạy và quản lý lớp học mọi lúc mọi nơi:<br><br>
• <strong>1. Cài đặt ứng dụng:</strong> Quý Thầy/Cô tìm kiếm từ khóa <em>"OneUni"</em> trên Apple App Store (iOS) hoặc Google Play Store (Android).<br>
• <strong>2. Đăng nhập hệ thống:</strong> Chọn đơn vị <strong>Đại học Quốc tế Hồng Bàng</strong> ➔ Đăng nhập bằng tài khoản và mật khẩu portal Cán bộ - Giảng viên.<br>
• <strong>3. Tiện ích nổi bật dành cho Quý Thầy/Cô:</strong><br>
  - <strong>Tra cứu lịch giảng dạy:</strong> Xem chi tiết phòng học, ca học, cơ sở (Điện Biên Phủ / Nguyễn Gia Trí) theo từng ngày và từng tuần.<br>
  - <strong>Điểm danh QR Code động:</strong> Bật mã QR Code điểm danh trên app để sinh viên trên lớp quét ngay bằng điện thoại.<br>
  - <strong>Sổ tay lớp học phần:</strong> Theo dõi danh sách sinh viên và nhận thông báo học vụ tức thời từ Nhà trường.<br><br>
    <div class="bot-action-links">
      <a href="https://hiu.vn/huong-dan-su-dung/huong-dan-giang-vien-su-dung-ung-dung-oneuni/" target="_blank" class="btn-bot-action"><i class="fa-solid fa-mobile-screen"></i> Hướng dẫn chi tiết OneUni GV</a>
      <a href="https://lecturer.hiu.vn" target="_blank" class="btn-bot-action"><i class="fa-solid fa-chalkboard-user"></i> Cổng lecturer.hiu.vn</a>
    </div>`
  },
  // ================= CÁC MỤC DÙNG CHUNG & THỦ THUẬT TIN HỌC =================,
  {
    role: 'all',
    keywords: ['nhân sự', 'ai phụ trách', 'liên hệ ai', 'thầy khánh', 'thầy hải', 'thầy hiếu', 'thầy sáng', 'thầy khai', 'thầy tín', 'cô giang', 'thầy dương'],
    response: `👥 <strong>ĐỘI NGŨ NHÂN SỰ PHÒNG CNTT HIU:</strong><br><br>
    • <strong>Lê Hoàng Nhật Khánh:</strong> Phụ trách chung, tham mưu Ban Giám hiệu về dự án phần mềm, hệ thống mạng.<br>
    • <strong>Trần Ngọc Hải:</strong> Phụ trách hệ thống mạng & thiết bị CNTT tất cả các cơ sở.<br>
    • <strong>Trần Trọng Hiếu:</strong> Phụ trách phòng máy thực hành Cơ sở Điện Biên Phủ.<br>
    • <strong>Nghiêm Đình Sáng & Phí Ngọc Sơn:</strong> Phụ trách mạng & thiết bị Cơ sở Nguyễn Gia Trí.<br>
    • <strong>Đinh Bá Khai & Đặng Trần Tín:</strong> Phụ trách mạng & thiết bị Cơ sở Điện Biên Phủ.<br>
    • <strong>Nguyễn Đại Dương & Dương Thị Xuân Giang:</strong> Phụ trách hỗ trợ phần mềm sinh viên & giảng viên.`
  },
  {
    role: 'all',
    keywords: ['liên hệ', 'hotline', 'địa chỉ', 'sđt', 'điện thoại', 'email', 'ở đâu', 'cơ sở', 'lầu 9', 'lầu 09'],
    response: `📍 <strong>THÔNG TIN LIÊN HỆ PHÒNG CÔNG NGHỆ THÔNG TIN (IT OFFICE):</strong><br><br>
    🏢 <strong>Văn phòng làm việc:</strong><br>
    • <strong>Trụ sở:</strong> 215 Điện Biên Phủ, P. Gia Định, TP.HCM (Lầu 09 phòng 9.9)<br>
    • <strong>Cơ sở 2:</strong> 36/70 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM<br>
    • <strong>Cơ sở 3:</strong> 120 Hòa Bình, P. Tân Phú, TP.HCM (Khu D lầu 04)<br><br>
    📞 <strong>Điện thoại:</strong> 028.7308.3456 – Ext: <strong>3435</strong><br>
    📱 <strong>Hotline IT:</strong> <strong>081 7971 901</strong> | 0938.69.2015 - 0964.239.172<br>
    ✉️ <strong>Email chính thức:</strong> <code>itoffice@hiu.vn</code><br>
    🌐 <strong>Fanpage hỗ trợ:</strong> <a href="https://www.facebook.com/hiu.itoffice" target="_blank">facebook.com/hiu.itoffice</a>`
  },
  {
    role: 'all',
    keywords: ['thủ thuật word', 'mẹo word', 'kẻ dòng', 'gạch chân đỏ', 'full màn hình word', 'soạn thảo word'],
    response: `📘 <strong>CHUYÊN MỤC 1: THỦ THUẬT TRONG MICROSOFT WORD</strong><br><br>
    <strong>1. 2 cách kẻ dòng nhanh trong Word:</strong><br>
    • <em>Cách 1 (Phím tắt):</em> Gõ 3 dấu gạch ngang <code>---</code> rồi nhấn <code>Enter</code> (đường kẻ đơn), 3 dấu gạch dưới <code>___</code> (đường đậm), hoặc 3 dấu bằng <code>===</code> (đường đôi).<br>
    • <em>Cách 2 (Border):</em> Bôi đen đoạn văn bản ➔ chọn biểu tượng <strong>Borders</strong> trên tab Home ➔ chọn <strong>Horizontal Line</strong> hoặc <strong>Bottom Border</strong>.<br><br>
    <strong>2. Tắt dấu gạch chân sóng đỏ kiểm tra chính tả:</strong><br>
    • Vào <strong>File</strong> ➔ <strong>Options</strong> ➔ chọn mục <strong>Proofing</strong>.<br>
    • Tại phần <em>"When correcting spelling and grammar in Word"</em>, bỏ tích chọn: <strong>Check spelling as you type</strong> và <strong>Mark grammar errors as you type</strong> ➔ Nhấn <strong>OK</strong>.<br><br>
    <strong>3. Mở Full màn hình tập trung đọc duyệt tài liệu:</strong><br>
    • Nhấn vào biểu tượng <strong>Focus</strong> ở góc dưới thanh trạng thái bên phải, hoặc chọn tab <strong>View</strong> ➔ <strong>Focus</strong> (hoặc nhấn nút <code>Ctrl + F1</code> để ẩn nhanh thanh Ribbon).`
  },
  {
    role: 'all',
    keywords: ['thủ thuật excel', 'mẹo excel', 'đơn vị tính', 'f1 đến f12', 'ô trống', 'bảng tính excel'],
    response: `📗 <strong>CHUYÊN MỤC 2: THỦ THUẬT TRONG MICROSOFT EXCEL</strong><br><br>
    <strong>1. Thêm đơn vị tính (đồng, kg, cái...) mà vẫn tính toán được:</strong><br>
    • Chọn các ô cần thêm đơn vị ➔ Nhấn <code>Ctrl + 1</code> để mở hộp thoại <em>Format Cells</em>.<br>
    • Tại thẻ <strong>Number</strong> ➔ chọn <strong>Custom</strong>.<br>
    • Tại ô <em>Type</em>, nhập cú pháp: <code>#,##0 "đồng"</code> (hoặc <code>#,##0 "kg"</code>) ➔ Nhấn <strong>OK</strong>.<br>
    • <em>Kết quả:</em> Ô vừa hiển thị đơn vị chữ vừa cộng trừ nhân chia hàm SUM, AVERAGE hoàn toàn chuẩn xác!<br><br>
    <strong>2. Phím tắt F1 đến F12 thần thánh trong Excel:</strong><br>
    • <code>F2</code>: Chỉnh sửa nhanh nội dung trong ô (không cần click đúp).<br>
    • <code>F4</code>: Khóa cố định tham chiếu công thức (thêm ký tự <code>$A$1</code>).<br>
    • <code>F12</code>: Mở nhanh cửa sổ Lưu tệp (Save As).<br><br>
    <strong>3. Đánh dấu và tô màu nhanh các ô dữ liệu còn trống:</strong><br>
    • Bôi đen toàn bộ bảng dữ liệu ➔ Nhấn <code>F5</code> (hoặc <code>Ctrl + G</code>) ➔ Chọn <strong>Special...</strong><br>
    • Tích chọn mục <strong>Blanks</strong> ➔ Nhấn <strong>OK</strong>.<br>
    • Giờ tất cả các ô trống đã được chọn cùng lúc, bạn chỉ cần chọn màu đổ nền (Fill Color) để đánh dấu!`
  },
  {
    role: 'all',
    keywords: ['thủ thuật powerpoint', 'mẹo powerpoint', 'ppt', 'lỗi font', 'gộp file', 'ghép slide', 'cọ vẽ', 'thuyết trình'],
    response: `📙 <strong>CHUYÊN MỤC 3: THỦ THUẬT TRONG MICROSOFT POWERPOINT</strong><br><br>
    <strong>1. Lưu file không bị lỗi font khi mang sang máy tính khác:</strong><br>
    • Vào <strong>File</strong> ➔ <strong>Options</strong> ➔ chọn thẻ <strong>Save</strong>.<br>
    • Kéo xuống dưới cùng tại mục <em>"Preserve fidelity when sharing this presentation"</em>, tích chọn: <strong>Embed fonts in the file</strong>.<br>
    • Chọn <em>"Embed all characters (best for editing by other people)"</em> ➔ Nhấn <strong>OK</strong>.<br>
    • <em>Lợi ích:</em> Khi mang slide sang máy tính phòng học hoặc hội trường, toàn bộ font chữ đẹp mắt vẫn giữ nguyên 100%.<br><br>
    <strong>2. Ghép 2 file PowerPoint thành một file hoàn chỉnh (Reuse Slides):</strong><br>
    • Mở file slide chính ➔ Tab <strong>Home</strong> ➔ Bấm mũi tên dưới nút <strong>New Slide</strong> ➔ Chọn <strong>Reuse Slides...</strong><br>
    • Bấm <strong>Browse</strong> để chọn file PowerPoint thứ 2 ➔ Tích chọn <strong>Keep source formatting</strong> (để giữ nguyên thiết kế) ➔ Nhấp vào các slide cần chèn.<br><br>
    <strong>3. Tạo hiệu ứng cọ vẽ nghệ thuật (Brush Stroke):</strong><br>
    • Chèn hình ảnh cọ vẽ dạng PNG không nền ➔ Chèn ảnh cần hiển thị đè lên trên ➔ Dùng tính năng <em>Merge Shapes > Intersect</em> để ảnh hiển thị nghệ thuật trong vệt cọ vẽ.`
  },
  {
    role: 'all',
    keywords: ['thủ thuật khác', 'chuột phải bằng bàn phím', 'phần mềm pdf', 'đọc pdf', 'foxit reader', 'acrobat'],
    response: `⚙️ <strong>CHUYÊN MỤC 4: THỦ THUẬT TIỆN ÍCH, PHÍM TẮT & PHẦN MỀM PDF</strong><br><br>
    <strong>1. 3 cách nhấn chuột phải bằng bàn phím (Cứu nguy khi hỏng chuột):</strong><br>
    • <em>Cách 1:</em> Nhấn phím <strong>Menu</strong> (biểu tượng danh sách/hình chữ nhật có 3 gạch, nằm cạnh phím Ctrl bên phải bàn phím).<br>
    • <em>Cách 2:</em> Nhấn tổ hợp phím <code>Shift + F10</code> (trên laptop có thể là <code>Shift + Fn + F10</code>).<br>
    • <em>Cách 3:</em> Bật tính năng <strong>Mouse Keys</strong> trong Windows (nhấn <code>Alt trái + Shift trái + NumLock</code>) để điều khiển trỏ chuột và click bằng bàn phím số.<br><br>
    <strong>2. 4 phần mềm đọc file PDF nhanh và chính xác nhất:</strong><br>
    • <strong>Adobe Acrobat Reader:</strong> Phần mềm chuẩn mực nhất từ nhà phát triển định dạng PDF, hỗ trợ chữ ký số và đọc biểu mẫu chuẩn.<br>
    • <strong>Foxit Reader:</strong> Nhẹ, khởi động cực nhanh, hỗ trợ ghi chú và đánh dấu tài liệu bài giảng tiện lợi.<br>
    • <strong>Sumatra PDF:</strong> Phần mềm siêu nhẹ chỉ vài MB, mở lập tức các tài liệu dung lượng hàng trăm trang.<br>
    • <strong>Trình duyệt Microsoft Edge:</strong> Tích hợp sẵn trong Windows, mở PDF siêu mượt mà không cần cài thêm phần mềm ngoài.`
  }
];

let userRole = null;

// Global chip renderer
function renderChips(role) {
  const chipsContainer = document.getElementById('chipsContainer');
  if (!chipsContainer) return;
  chipsContainer.innerHTML = '';
  if (!role || !AUDIENCE_CHIPS[role]) return;
  const chips = AUDIENCE_CHIPS[role];
  chips.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'chip-btn';
    btn.innerHTML = `<i class="fa-solid fa-circle-question"></i> ${item.text}`;
    btn.addEventListener('click', () => {
      handleUserMessage(item.query);
    });
    chipsContainer.appendChild(btn);
  });
}

function getInitialWelcomeHTML() {
  return `
    <div class="message-row bot-row welcome-role-row">
      <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
      <div class="msg-bubble bot-bubble">
        <p>👋 <strong>Xin chào! Tôi là Trợ lý AI Phòng Công nghệ thông tin HIU.</strong></p>
        <p>Để tôi có thể tự động áp dụng <strong>tất cả câu trả lời, tài liệu và đường dẫn hướng dẫn chuẩn xác nhất</strong> cho bạn, xin vui lòng cho biết:</p>
        
        <div class="role-selection-box">
          <p class="role-title"><i class="fa-solid fa-circle-question"></i> <strong>Bạn là Giảng viên hay Sinh viên?</strong></p>
          <div class="role-btn-grid">
            <button type="button" class="btn-select-role btn-role-student" onclick="setUserRole('student')">
              <div class="role-icon-box"><i class="fa-solid fa-graduation-cap"></i></div>
              <div class="role-desc-text">
                <strong>🎓 Tôi là Sinh viên</strong>
                <small>Mật khẩu Office 365, student.hiu.vn, học phí, đăng ký môn, E-learning</small>
              </div>
            </button>
            <button type="button" class="btn-select-role btn-role-faculty" onclick="setUserRole('faculty')">
              <div class="role-icon-box"><i class="fa-solid fa-chalkboard-user"></i></div>
              <div class="role-desc-text">
                <strong>👨‍🏫 Tôi là Giảng viên</strong>
                <small>Lịch giảng dạy, lecturer.hiu.vn, báo nghỉ/bù, điểm danh, vượt giờ, Teams</small>
              </div>
            </button>
          </div>
        </div>
        
        <span class="msg-time" id="welcomeTime">${getCurrentTime()}</span>
      </div>
    </div>
  `;
}

// Reset chatbox state back to initial role selection screen
function updateTicketControlsVisibility(role) {
  const isFaculty = (role === 'faculty');
  const ticketModalBtn = document.getElementById('ticketModalBtn');
  if (ticketModalBtn) {
    ticketModalBtn.style.display = isFaculty ? 'none' : '';
  }
  const ticketPills = document.querySelectorAll('.ticket-pill');
  ticketPills.forEach(el => {
    el.style.display = isFaculty ? 'none' : '';
  });
}

window.resetChatboxState = function() {
  userRole = null;
  updateTicketControlsVisibility(null);
  const chatWindow = document.getElementById('chatWindow');
  if (chatWindow) {
    chatWindow.classList.add('role-selection-mode');
  }

  const headerRoleBadge = document.getElementById('headerRoleBadge');
  if (headerRoleBadge) headerRoleBadge.innerHTML = '';

  const chipsContainer = document.getElementById('chipsContainer');
  if (chipsContainer) chipsContainer.innerHTML = '';

  const chatBody = document.getElementById('chatBody');
  if (chatBody) {
    chatBody.innerHTML = getInitialWelcomeHTML();
  }

  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.value = '';
  }
};

// Global role selector function
window.setUserRole = function(role) {
  userRole = role;
  updateTicketControlsVisibility(role);

  // Bỏ role-selection-mode để hiển thị thanh chat phía dưới và các công cụ
  const chatWindow = document.getElementById('chatWindow');
  if (chatWindow) {
    chatWindow.classList.remove('role-selection-mode');
  }
  userRole = role;

  // 1. Update header role badge without switch button
  const headerRoleBadge = document.getElementById('headerRoleBadge');
  if (headerRoleBadge) {
    if (role === 'student') {
      headerRoleBadge.innerHTML = `<span class="user-role-badge badge-student"><i class="fa-solid fa-graduation-cap"></i> Sinh viên</span>`;
    } else if (role === 'faculty') {
      headerRoleBadge.innerHTML = `<span class="user-role-badge badge-faculty"><i class="fa-solid fa-chalkboard-user"></i> Giảng viên</span>`;
    } else {
      headerRoleBadge.innerHTML = '';
    }
  }

  // 2. Enable chat input and focus
  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.disabled = false;
    chatInput.placeholder = (role === 'student')
      ? "Hỏi về Office 365, pass student, Teams, OneUni..."
      : "Thầy/Cô cần hỗ trợ thông tin gì về giảng dạy, portal, IT?...";
    setTimeout(() => chatInput.focus(), 100);
  }

  // 3. Render suggestion chips according to selected role
  renderChips(role);

  // 4. Bắt đầu cuộc trò chuyện: xóa phần chọn vai trò khỏi lịch sử chat, CHỈ hiện duy nhất câu chào ban đầu và đợi người dùng hỏi mới trả lời
  const chatBody = document.getElementById('chatBody');
  if (chatBody) {
    if (role === 'student') {
      chatBody.innerHTML = `
        <div class="message-row bot-row">
          <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
          <div class="msg-bubble bot-bubble">
            <p>👋 <strong>Xin chào bạn sinh viên! Tôi là Trợ lý AI Phòng Công nghệ thông tin HIU.</strong></p>
            <p>Tôi đã sẵn sàng hỗ trợ bạn. Bạn có thể chọn câu hỏi gợi ý nhanh bên dưới hoặc nhập câu hỏi bất kỳ để tôi giải đáp nhé!</p>
            <span class="msg-time">${getCurrentTime()}</span>
          </div>
        </div>
      `;
    } else if (role === 'faculty') {
      chatBody.innerHTML = `
        <div class="message-row bot-row">
          <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
          <div class="msg-bubble bot-bubble">
            <p>💐 <strong>Kính chào Quý Thầy/Cô! Tôi là Trợ lý AI Phòng Công nghệ thông tin HIU.</strong></p>
            <p>Hệ thống đã sẵn sàng hỗ trợ Quý Thầy/Cô về tài khoản Office 365 & Email công vụ, lịch giảng dạy, báo nghỉ/bù, sổ tay giảng dạy, CVHT, tính vượt giờ, NCKH, Turnitin hay E-learning. Kính mời Thầy/Cô chọn gợi ý bên dưới hoặc nhập câu hỏi ạ!</p>
            <span class="msg-time">${getCurrentTime()}</span>
          </div>
        </div>
      `;
    }
    scrollToBottom();
  }
};


// Horizontal scrolling helper for buttons
window.scrollContainer = function(containerId, delta) {
  const container = document.getElementById(containerId);
  if (container) {
    container.scrollBy({ left: delta, behavior: 'smooth' });
  }
};

// Enable mouse drag scrolling
function enableDragScroll(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  let isDown = false;
  let startX;
  let scrollLeft;

  container.addEventListener('mousedown', (e) => {
    isDown = true;
    container.classList.add('dragging');
    startX = e.pageX - container.offsetLeft;
    scrollLeft = container.scrollLeft;
  });

  container.addEventListener('mouseleave', () => {
    isDown = false;
    container.classList.remove('dragging');
  });

  container.addEventListener('mouseup', () => {
    isDown = false;
    container.classList.remove('dragging');
  });

  container.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5;
    container.scrollLeft = scrollLeft - walk;
  });
}

function initAIChatbot() {
  enableDragScroll("chipsContainer");
  enableDragScroll("quickActionsContainer");
  window.resetChatboxState();
  const launcher = document.getElementById('chatLauncher');
  const chatWindow = document.getElementById('chatWindow');
  const closeChatBtn = document.getElementById('closeChatBtn');
  const clearChatBtn = document.getElementById('clearChatBtn');
  const ticketModalBtn = document.getElementById('ticketModalBtn');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatBody = document.getElementById('chatBody');

  const welcomeTime = document.getElementById('welcomeTime');
  if (welcomeTime) {
    welcomeTime.textContent = getCurrentTime();
  }

  // Launcher Toggle
  if (launcher) {
    launcher.addEventListener('click', (e) => {
      e.preventDefault();
      window.openChat();
    });
  }

  if (closeChatBtn) {
    closeChatBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.closeChat();
    });
  }

  if (ticketModalBtn) {
    ticketModalBtn.addEventListener('click', () => {
      window.openTicketForm();
    });
  }

  if (clearChatBtn) {
    clearChatBtn.addEventListener('click', () => {
      window.resetChatboxState();
    });
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = chatInput.value.trim();
      if (message) {
        handleUserMessage(message);
        chatInput.value = '';
      }
    });
  }
}

// Global triggers to control chatbox window
window.openChat = function() {
  const chatWindow = document.getElementById('chatWindow');
  const chatLauncher = document.getElementById('chatLauncher');
  const aiChatWidget = document.getElementById('aiChatWidget');
  const chatInput = document.getElementById('chatInput');
  if (chatWindow) {
    chatWindow.classList.add('open');
    if (aiChatWidget) aiChatWidget.classList.add('open');
    if (chatLauncher) chatLauncher.classList.add('chat-active');
    if (chatInput) setTimeout(() => chatInput.focus(), 150);
  }
};

window.closeChat = function() {
  const chatWindow = document.getElementById('chatWindow');
  const chatLauncher = document.getElementById('chatLauncher');
  const aiChatWidget = document.getElementById('aiChatWidget');
  if (chatWindow) {
    chatWindow.classList.remove('open');
    if (aiChatWidget) aiChatWidget.classList.remove('open');
    if (chatLauncher) chatLauncher.classList.remove('chat-active');
  }
  // Khi người dùng ấn dấu "x" đóng chatbox thì khi mở lên lại sẽ hiện lại phần chọn dành cho người dùng
  window.resetChatboxState();
};

window.toggleChatWindow = function() {
  const chatWindow = document.getElementById('chatWindow');
  if (chatWindow && chatWindow.classList.contains('open')) {
    window.closeChat();
  } else {
    window.openChat();
  }
};

// Global trigger to ask chatbot from anywhere
window.openChatWithPrompt = function(promptText) {
  window.closeModal();
  window.openChat();
  if (promptText) {
    handleUserMessage(promptText);
  }
};

function handleUserMessage(text) {
  if (!userRole) {
    alert("Vui lòng chọn vai trò (Sinh viên hoặc Giảng viên) trước khi gửi tin nhắn!");
    return;
  }
  appendUserMessage(text);
  showTypingIndicator();

  setTimeout(() => {
    removeTypingIndicator();
    const reply = generateSmartResponse(text);
    appendBotMessage(reply);
  }, 600);
}

function appendUserMessage(text) {
  const chatBody = document.getElementById('chatBody');
  const row = document.createElement('div');
  row.className = 'message-row user-row';
  row.innerHTML = `
    <div class="msg-avatar"><i class="fa-solid fa-user"></i></div>
    <div class="msg-bubble user-bubble">
      <p>${escapeHTML(text)}</p>
      <span class="msg-time">${getCurrentTime()}</span>
    </div>
  `;
  chatBody.appendChild(row);
  scrollToBottom();
}

function appendBotMessage(htmlContent) {
  const chatBody = document.getElementById('chatBody');
  const row = document.createElement('div');
  row.className = 'message-row bot-row';
  row.innerHTML = `
    <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
    <div class="msg-bubble bot-bubble">
      ${htmlContent}
      <span class="msg-time">${getCurrentTime()}</span>
    </div>
  `;
  chatBody.appendChild(row);
  scrollToBottom();
}

function showTypingIndicator() {
  const chatBody = document.getElementById('chatBody');
  const typingRow = document.createElement('div');
  typingRow.className = 'message-row bot-row typing-row';
  typingRow.id = 'typingIndicator';
  typingRow.innerHTML = `
    <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
    <div class="msg-bubble bot-bubble typing-bubble">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  chatBody.appendChild(typingRow);
  scrollToBottom();
}

function removeTypingIndicator() {
  const typing = document.getElementById('typingIndicator');
  if (typing) typing.remove();
}

function scrollToBottom() {
  const chatBody = document.getElementById('chatBody');
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getCurrentTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// Helper chuyển đổi tiếng Việt có dấu sang không dấu
function removeVietnameseTones(str) {
  if (!str) return "";
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

// BỘ LỌC TỪ KHÓA Ý ĐỊNH: Phát hiện người dùng phản hồi không hài lòng / trả lời không đúng ý / "đó không phải là điều tôi muốn"
function isDissatisfiedOrMismatchQuery(query) {
  if (!query) return false;
  const rawLower = query.toLowerCase().trim();
  // Bỏ dấu câu ở đầu và cuối (dấu chấm, dấu phẩy, dấu chấm than, dấu hỏi...)
  const cleanRaw = rawLower.replace(/^[!?,.;:\s]+|[!?,.;:\s]+$/g, '');
  const unaccented = removeVietnameseTones(cleanRaw).toLowerCase();

  // 1. Kiểm tra các câu đơn ngắn thể hiện sự phủ định/phản đối rõ ràng
  const exactShortPhrases = [
    'sai', 'sai roi', 'sai roi a', 'sai roi nhe', 'sai bet', 'sai be bet', 'sai hoan toan', 'sai qua sai', 'sai te le',
    'sai roi ban oi', 'sai roi ad', 'sai roi bot', 'tra loi sai',
    'khong dung', 'chua dung', 'chua dung roi', 'khong dung roi', 'khong dung nhe', 'khong dung dau', 'khong chinh xac',
    'khong phai', 'khong phai roi', 'dau phai', 'dau co phai', 'khong phai nha', 'khong phai nhe',
    'khong thoa dang', 'chua thoa dang', 'khong lien quan',
    'lac de', 'lac de roi', 'tra loi lac de', 'trat lat', 'trat lat roi', 'tra loi trat lat',
    'tao lao', 'tao lao qua', 'tra loi tao lao', 'noi tam bay', 'tra loi tam bay', 'tam bay', 'tam ba xam',
    'vo van', 'vo ich', 'khong co tac dung', 'hue von', 'tra loi hue von',
    'ky cuc', 'sao ky vay', 'tra loi ky vay', 'gi ky vay',
    'bot do', 'bot dom', 'bot cui', 'bot ngao', 'bot chan qua', 'do qua'
  ];
  if (exactShortPhrases.includes(unaccented)) {
    return true;
  }

  // 2. Kiểm tra các mẫu câu biểu đạt ý định: "đó không phải là điều tôi muốn" hoặc cùng nghĩa
  const mismatchPatterns = [
    // Nhóm 1: "không phải là điều tôi muốn / tôi cần / tôi tìm"
    'khong phai la dieu toi muon',
    'khong phai la dieu toi can',
    'khong phai dieu toi muon',
    'khong phai dieu toi can',
    'do khong phai la dieu toi muon',
    'do khong phai dieu toi muon',
    'day khong phai la dieu toi muon',
    'day khong phai dieu toi muon',
    'khong phai cai toi muon',
    'khong phai cai toi can',
    'khong phai thu toi muon',
    'khong phai thu toi can',
    'do khong phai cai toi muon',
    'do khong phai cai toi can',
    'day khong phai cai toi muon',
    'day khong phai cai toi can',
    'dau phai dieu toi muon',
    'dau phai dieu minh muon',
    'dau phai cai toi muon',
    'dau phai cai toi can',
    'dau phai thu toi can',
    'dau phai cai nay',
    'khong phai cai nay',
    'do khong phai cai nay',
    'day khong phai cai nay',
    'khong phai cai do',
    'khong phai dieu toi tim',
    'khong phai cai toi tim',
    'khong phai thu toi tim',
    'khong phai thu toi dang tim',
    'khong phai cai toi dang tim',
    'khong phai dieu toi dang tim',
    'khong phai thong tin toi can',
    'khong dung thong tin toi can',
    'toi khong tim cai nay',
    'minh khong tim cai nay',
    'toi khong can cai nay',
    'minh khong can cai nay',
    'toi khong can thong tin nay',

    // Nhóm 2: "không đúng ý tôi / sai rồi / lạc đề"
    'khong dung y toi',
    'chua dung y toi',
    'khong dung y cua toi',
    'chua dung y cua toi',
    'khong dung y minh',
    'chua dung y minh',
    'khong dung y',
    'chua dung y',
    'khong phai y toi',
    'khong phai y cua toi',
    'khong phai y minh',
    'y toi khong phai vay',
    'y minh khong phai vay',
    'khong dung voi y toi',
    'khong dung cau hoi',
    'khong dung cau toi hoi',
    'khong dung van de',
    'sai cau hoi',
    'sai cau hoi roi',
    'tra loi sai cau hoi',
    'tra loi khong dung cau hoi',
    'tra loi sai roi',
    'tra loi sai',
    'ban tra loi sai',
    'bot tra loi sai',
    'tra loi tam bay',
    'noi tam bay',
    'tra loi tao lao',
    'noi tao lao',
    'tra loi trat lat',
    'noi trat lat',
    'tra loi khong dung',
    'tra loi khong dung trong tam',
    'khong dung trong tam',
    'hoi mot dang tra loi mot neo',
    'hoi dang tra loi neo',
    'ong noi ga ba noi vit',
    'tra loi hue von',
    'noi chuyen hue von',

    // Nhóm 3: "tôi không hỏi cái này / không giải quyết được"
    'toi khong muon cai nay',
    'toi khong can cai nay',
    'toi khong hoi cai nay',
    'toi dau co hoi cai nay',
    'toi dau hoi cai nay',
    'minh khong hoi cai nay',
    'minh dau co hoi cai nay',
    'ai hoi cai nay dau',
    'toi khong hoi cai do',
    'minh khong hoi cai do',
    'toi hoi cai khac ma',
    'minh hoi cai khac ma',
    'khong giai quyet duoc',
    'chua giai quyet duoc',
    'khong giai quyet duoc van de',
    'chua giai quyet xong',
    'khong giup duoc',
    'khong giup ich duoc',
    'chang giup duoc gi',
    'cha giup duoc gi',
    'khong giup duoc gi ca',
    'khong thoa dang',
    'chua thoa dang',
    'khong lien quan',
    'tra loi khong lien quan',
    'lac de roi',
    'tra loi lac de',
    'van khong duoc',
    'van chua duoc',
    'lam theo khong duoc',
    'lam hoai khong duoc',
    'khong khac phuc duoc',
    'huong dan khong dung',
    'khong giong nhu huong dan',
    'khong tim thay muc nay',
    'khong co muc nay',

    // Nhóm 4: Mong muốn gặp trực tiếp / gặp kỹ thuật viên / người thật
    'muon gap truc tiep',
    'gap truc tiep phong cntt',
    'gap truc tiep it',
    'gap nguoi that',
    'muon gap nguoi that',
    'cho toi gap nguoi that',
    'cho gap nguoi that',
    'noi chuyen voi nguoi that',
    'chat voi nguoi that',
    'muon gap ky thuat',
    'muon gap ky thuat vien',
    'cho toi gap ky thuat',
    'cho gap ky thuat vien',
    'gap ky thuat vien',
    'gap nhan vien ho tro',
    'cho gap nhan vien',
    'gap ho tro vien',
    'ket noi nhan vien',
    'chuyen sang nhan vien',
    'chuyen sang ky thuat',
    'chuyen may qua ky thuat',
    'can nguoi ho tro',
    'can ky thuat ho tro',
    'can ho tro truc tiep',
    'tu van truc tiep',
    'len phong it',
    'len gap it',
    'gap admin',
    'lien he admin',

    // Nhóm 5: Tạo phiếu hỗ trợ / ticket / báo sự cố
    'muon tao phieu',
    'toi muon tao phieu',
    'tao phieu ho tro',
    'muon tao phieu ho tro',
    'tao phieu giup toi',
    'tao phieu gium',
    'lap phieu ho tro',
    'gui phieu ho tro',
    'mo phieu ho tro',
    'viet phieu ho tro',
    'tao ticket',
    'mo ticket',
    'lap ticket',
    'ticket ho tro',
    'bao loi ky thuat',
    'bao su co',
    'bao hong',
    'gui yeu cau ky thuat',
    'tiep nhan su co',

    // Nhóm 6: Ngôn từ & Xưng hô đặc thù của Quý Thầy/Cô - Giảng viên HIU
    'thay khong hoi cai nay',
    'co khong hoi cai nay',
    'thay co khong hoi cai nay',
    'thay dau co hoi cai nay',
    'co dau co hoi cai nay',
    'thay dau hoi cai nay',
    'co dau hoi cai nay',
    'day khong phai dieu thay can',
    'day khong phai dieu co can',
    'do khong phai dieu thay can',
    'do khong phai dieu co can',
    'day khong phai dieu thay muon',
    'day khong phai dieu co muon',
    'do khong phai dieu thay muon',
    'do khong phai dieu co muon',
    'khong dung y thay',
    'khong dung y co',
    'chua dung y thay',
    'chua dung y co',
    'khong phai y thay',
    'khong phai y co',
    'y thay khong phai vay',
    'y co khong phai vay',
    'thay muon gap ky thuat',
    'co muon gap ky thuat',
    'thay muon gap truc tiep',
    'co muon gap truc tiep',
    'thay muon gap nguoi that',
    'co muon gap nguoi that',
    'thay muon tao phieu',
    'co muon tao phieu',
    'thay muon tao ticket',
    'co muon tao ticket',
    'thay muon lap phieu',
    'co muon lap phieu',
    'chuyen ky thuat ho tro thay',
    'chuyen ky thuat ho tro co',
    'ho tro gap cho giang vien',
    'can ho tro gap cho lop hoc',
    'su co phong may giang day',
    'huong dan nay cua sinh vien ma',
    'day la cua sinh vien ma'
  ];

  return mismatchPatterns.some(pattern => unaccented.includes(pattern));
}

// Phản hồi chuyên dụng khi người dùng nhập "đó không phải là điều tôi muốn" hoặc cùng nghĩa
function getDissatisfiedOrMismatchResponse(query) {
  const isFaculty = userRole === 'faculty';
  const greeting = isFaculty ? 'Kính thưa Quý Thầy/Cô,' : 'Chào bạn,';
  const roleTitle = isFaculty ? 'Thầy/Cô' : 'bạn';

  if (isFaculty) {
    return `
      <div class="bot-notice-box" style="background: #FFF7ED; border-left: 4px solid #F97316; padding: 12px 14px; border-radius: 6px; margin-bottom: 12px;">
        <i class="fa-solid fa-triangle-exclamation" style="color: #F97316; margin-right: 6px;"></i>
        <strong>Ghi nhận phản hồi:</strong> ${greeting} Rất tiếc vì thông tin giải đáp trước đó chưa đúng với nhu cầu hoặc vấn đề thực tế mà Thầy/Cô đang gặp phải!
      </div>
      Để được hỗ trợ kỹ thuật trực tiếp, chính xác và dứt điểm sự cố, kính mời Quý Thầy/Cô:<br><br>
      🏢 <strong>1. Đến trực tiếp Văn phòng Phòng Công nghệ thông tin (IT Office):</strong><br>
      • <strong>Trụ sở:</strong> 215 Điện Biên Phủ, P. Gia Định, TP.HCM (Lầu 09 phòng 9.9)<br>
      • <strong>Cơ sở 2:</strong> 36/70 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM<br>
      • <strong>Cơ sở 3:</strong> 120 Hòa Bình, P. Tân Phú, TP.HCM (Khu D lầu 04)<br>
      • <em>(Chuyên viên kỹ thuật IT luôn trực sẵn sàng hỗ trợ trực tiếp và ưu tiên xử lý cho Quý Thầy/Cô).</em><br><br>
      📞 <strong>2. Liên hệ trực tiếp qua Kênh hỗ trợ ưu tiên dành cho Giảng viên:</strong><br>
      • <strong>Hotline IT:</strong> <code>028.7308.3456 (ext: 3435)</code> | Hotline trực 24/7: <strong>081 7971 901</strong><br>
      • <strong>Email:</strong> <code>itoffice@hiu.vn</code> (ghi rõ Họ tên, Mã CBGV, Khoa/Viện công tác).
    `;
  }

  return `
    <div class="bot-notice-box" style="background: #FFF7ED; border-left: 4px solid #F97316; padding: 12px 14px; border-radius: 6px; margin-bottom: 12px;">
      <i class="fa-solid fa-triangle-exclamation" style="color: #F97316; margin-right: 6px;"></i>
      <strong>Ghi nhận phản hồi:</strong> ${greeting} Rất tiếc vì thông tin giải đáp trước đó chưa đúng với nhu cầu hoặc vấn đề thực tế mà ${roleTitle} đang gặp phải!
    </div>
    Để được hỗ trợ kỹ thuật trực tiếp, chính xác và dứt điểm sự cố, ${roleTitle} vui lòng lựa chọn 1 trong 2 phương án sau:<br><br>
    🏢 <strong>1. Lên gặp trực tiếp Chuyên viên Phòng Công nghệ thông tin (IT Office):</strong><br>
    • <strong>Trụ sở:</strong> 215 Điện Biên Phủ, P. Gia Định, TP.HCM (Lầu 09 phòng 9.9)<br>
    • <strong>Cơ sở 2:</strong> 36/70 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM<br>
    • <strong>Cơ sở 3:</strong> 120 Hòa Bình, P. Tân Phú, TP.HCM (Khu D lầu 04)<br><br>
    🎫 <strong>2. Tạo phiếu yêu cầu hỗ trợ kỹ thuật trực tuyến (IT Ticket):</strong><br>
    • Bạn hãy bấm nút <strong>"Tạo phiếu hỗ trợ kỹ thuật"</strong> ngay bên dưới để gửi chi tiết yêu cầu kèm hình ảnh/video lỗi.<br>
    • Chuyên viên Phòng CNTT sẽ tiếp nhận phiếu và liên hệ xử lý ngay cho bạn.<br><br>
    📞 <strong>Kênh liên hệ hỗ trợ:</strong><br>
    • <strong>Hotline IT:</strong> <code>028.7308.3456 (ext: 3435)</code> | Hotline trực 24/7: <strong>081 7971 901</strong><br>
    • <strong>Email:</strong> <code>itoffice@hiu.vn</code><br><br>
    <div class="bot-action-links">
      <button type="button" class="btn-bot-action" onclick="openTicketForm()"><i class="fa-solid fa-ticket"></i> Tạo phiếu hỗ trợ kỹ thuật (Ticket)</button>
    </div>
  `;
}

// Helper to find best matching response with highest keyword specificity
// ==========================================
// ADVANCED VIETNAMESE NLP & VECTOR SIMILARITY ENGINE (v2.0)
// - Chuẩn hóa văn nói / viết tắt / teencode sinh viên & giảng viên
// - Tự động sửa lỗi chính tả mờ (Fuzzy Matching - Damerau-Levenshtein)
// - Lập chỉ mục TF-IDF & tính độ tương đồng vector (Cosine Similarity)
// - Bản đồ khái niệm ngữ nghĩa HIU + Bảo vệ xung đột nền tảng & mật khẩu
// - Gợi ý chủ đề gần đúng khi câu hỏi mơ hồ (Did You Mean)
// ==========================================
const HIU_SEMANTIC_CONCEPTS = [
  { id: 'admission', terms: ['nhap hoc', 'nguyen vong', 'xet tuyen', 'tuyen sinh', 'tan sinh vien'] },
  { id: 'exam_computer', terms: ['thi trac nghiem', 'phan mem thi', 'thi tren may', 'nop bai thi trac nghiem', 'bai thi trac nghiem'] },
  { id: 'elearning', terms: ['elearning', 'e-learning', 'e learning', 'lms', 'moodle', 'giang day truc tuyen', 'bai giang dien tu', 'nop bai tap', 'nop do an', 'nop tieu luan', 'tai bai giang', 'quiz'] },
  { id: 'online_class_student', terms: ['tham gia vao lop hoc truc tuyen', 'tham gia lop hoc truc tuyen', 'vao lop hoc truc tuyen', 'lop hoc truc tuyen'] },
  { id: 'office365', terms: ['office 365', 'office365', 'office', 'm365', 'microsoft 365', 'word', 'excel', 'powerpoint', 'outlook', 'ban quyen office', 'cai office', 'tai office', 'portal.office.com', 'microsoft'] },
  { id: 'teams', terms: ['teams', 'ms teams', 'microsoft teams', 'hop teams', 'lop teams', 'phong teams', 'ma code teams', 'code lop', 'lop hoc ao'] },
  { id: 'oneuni', terms: ['oneuni', 'one uni', 'app', 'ung dung di dong', 'diem danh qr', 'quet qr', 'qr code'] },
  { id: 'turnitin', terms: ['turnitin', 'turtini', 'turntin', 'turtin', 'turnit', 'dao van', 'chong dao van', 'kiem tra dao van', 'check dao van', 'trung lap', 'tuong dong', 'similarity', 'feedback studio'] },
  { id: 'authenticator', terms: ['authenticator', 'xac thuc 2 buoc', 'bao mat 2 buoc', 'ma xac thuc', 'otp', '2fa', 'mfa', 'doi dien thoai', 'doi may', 'mysignins'] },
  { id: 'onedrive', terms: ['onedrive', 'luu tru dam may', 'dung luong onedrive', '1000 gb', '1 tb', 'dong bo'] },
  { id: 'schedule_faculty', terms: ['lich giang day', 'lich day', 'thoi khoa bieu giang day', 'thoi khoa bieu gv', 'ca day', 'phong day', 'lich day hoc ky', 'lich day tuan', 'thoi khoa bieu', 'lich coi thi'] },
  { id: 'leave_makeup', terms: ['bao nghi', 'day bu', 'bao bu', 'day thay', 'doi lich day', 'xin nghi day', 'bao vang', 'nghi day', 'tiet day'] },
  { id: 'gradebook_attendance', terms: ['so tay giang day', 'so tay', 'so diem', 'nhap diem', 'diem thi', 'diem qua trinh', 'khoa so diem', 'chuyen can sinh vien', 'diem danh sinh vien'] },
  { id: 'cvht', terms: ['co van hoc tap', 'cvht', 'so tay co van', 'lop chu nhiem', 'canh bao hoc vu'] },
  { id: 'overtime_ems', terms: ['tinh vuot gio', 'vuot gio', 'ems', 'tiet chuan', 'dinh muc', 'tinh gio giang', 'nghiem thu gio giang', 'vuot dinh muc', 'phan mem ems', 'gio vuot muc'] },
  { id: 'nckh', terms: ['nckh', 'nghien cuu khoa hoc', 'de tai', 'thuyet minh', 'bai bao khoa hoc', 'cong bo khoa hoc', 'khoa hoc cong nghe'] },
  { id: 'portal_faculty', terms: ['lecturer.hiu.vn', 'lecturer', 'portal giang vien', 'cong giang vien', 'portal cbgv', 'mat khau lecturer'] },
  { id: 'portal_student', terms: ['student.hiu.vn', 'portal student', 'cong sinh vien', 'thong tin sinh vien', 'pass student', 'mat khau student'] },
  { id: 'registration_student', terms: ['dang ky hoc phan', 'dkhp', 'dang ky mon', 'tin chi', 'mon hoc', 'huy mon', 'rut hoc phan', 'chon mon'] },
  { id: 'tuition_student', terms: ['hoc phi', 'dong tien hoc', 'nop tien hoc', 'le phi', 'thanh toan hoc phi', 'vnpay', 'bien lai', 'dong hoc phi'] },
  { id: 'grades_student', terms: ['xem diem', 'diem thi', 'gpa', 'ket qua hoc tap', 'bang diem', 'diem ren luyen', 'phuc khao'] }
];

const SYSTEM_DOMAINS = new Set([
  'oneuni', 'office365', 'teams', 'elearning', 'turnitin',
  'authenticator', 'onedrive', 'portal_student', 'portal_faculty', 'exam_computer'
]);

// 1. TỪ ĐIỂN CHUẨN HÓA VĂN NÓI, VIẾT TẮT & TEENCODE SINH VIÊN / GIẢNG VIÊN
const VI_SLANG_PHRASE_MAP = [
  [/\bdk\s*hp\b/g, 'dang ky hoc phan'],
  [/\bdang\s*ky\s*hp\b/g, 'dang ky hoc phan'],
  [/\bdong\s*hp\b/g, 'dong hoc phi'],
  [/\bnop\s*hp\b/g, 'nop hoc phi'],
  [/\bthi\s*tn\b/g, 'thi trac nghiem'],
  [/\bms\s*teams?\b/g, 'microsoft teams'],
  [/\be[\s-]*learning\b/g, 'elearning'],
  [/\bone[\s-]*uni\b/g, 'oneuni'],
  [/\boffice\s*365\b/g, 'office 365'],
  [/\bmat\s*khau\b/g, 'mat khau']
];

const VI_SLANG_WORD_MAP = {
  'ko': 'khong', 'k': 'khong', 'kg': 'khong', 'hok': 'khong', 'hem': 'khong', 'hong': 'khong',
  'dc': 'duoc', 'dk': 'dang ky', 'dky': 'dang ky', 'dkhp': 'dang ky hoc phan', 'dkmh': 'dang ky mon hoc',
  'mk': 'mat khau', 'pw': 'mat khau', 'pwd': 'mat khau', 'passwd': 'mat khau', 'password': 'mat khau', 'matkhau': 'mat khau',
  'tk': 'tai khoan', 'acc': 'tai khoan', 'account': 'tai khoan', 'taikhoan': 'tai khoan',
  'sv': 'sinh vien', 'sinhvien': 'sinh vien', 'gv': 'giang vien', 'giangvien': 'giang vien', 'cbgv': 'giang vien',
  'o365': 'office 365', 'm365': 'office 365', 'office365': 'office 365', 'ms365': 'office 365',
  'tkb': 'thoi khoa bieu', 'drl': 'diem ren luyen', 'nckh': 'nghien cuu khoa hoc', 'cvht': 'co van hoc tap',
  'authen': 'authenticator', 'auth': 'authenticator', '2fa': 'authenticator', 'mfa': 'authenticator',
  'msteams': 'microsoft teams', 'elearn': 'elearning', 'bt': 'bai tap', 'btap': 'bai tap',
  'dn': 'dang nhap', 'dt': 'dien thoai', 'sdt': 'so dien thoai', 'vs': 'voi', 'ntn': 'nhu the nao',
  'bn': 'bao nhieu', 'j': 'gi', 'gj': 'gi', 'vo': 'vao', 'zay': 'vay', 'dzay': 'vay', 'wa': 'qua'
};

// 2. TỪ ĐIỂN THUẬT NGỮ CHUYÊN NGÀNH HIU CHO SỬA LỖI CHÍNH TẢ MỜ (FUZZY SPELL-CORRECTION)
const HIU_DOMAIN_VOCAB = [
  'elearning', 'moodle', 'office', 'microsoft', 'outlook', 'powerpoint', 'excel',
  'teams', 'oneuni', 'turnitin', 'authenticator', 'onedrive', 'lecturer', 'student',
  'vnpay', 'portal', 'similarity', 'mysignins', 'reset', 'hotline', 'ticket',
  'nghien', 'giang', 'tuyen', 'nhiem', 'diem', 'truc', 'khoa', 'phuc', 'khao', 'luyen'
];

const VI_QUESTION_STOPWORDS = [
  'cho em hoi', 'cho toi hoi', 'cho hoi', 'lam sao de', 'lam sao', 'lam the nao de', 'lam the nao',
  'huong dan minh', 'huong dan em', 'huong dan giup', 'chi minh cach', 'chi em cach', 'cach nao de',
  'nhu the nao', 'the nao', 'o dau', 'xem o dau', 'tim o dau', 'tai dau', 'sao de',
  'voi a', 'nhe a', 'a', 'oi', 'voi', 'nhe', 'nha', 'giup em', 'giup minh', 'giup voi',
  'minh muon', 'em muon', 'toi muon', 'thay muon', 'co muon', 'can biet', 'muon biet',
  'thong tin ve', 'hoi ve', 'cho minh', 'cho em', 'cho thay', 'cho co', 'co phai', 'cach',
  'tai sao', 'vi sao', 'bi loi', 'khong vao duoc', 'khong dang nhap duoc'
];

function nlpEditDistance(a, b) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 99;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

function normalizeVietnameseSlangAndTypos(rawText) {
  let text = removeVietnameseTones(rawText).toLowerCase();
  text = text.replace(/[^\w\s.\-]/g, ' ').replace(/\s+/g, ' ').trim();

  // Bước 1: Chuẩn hóa cụm từ viết tắt phổ biến
  for (const [pattern, replacement] of VI_SLANG_PHRASE_MAP) {
    text = text.replace(pattern, replacement);
  }

  // Bước 2: Chuẩn hóa từng từ viết tắt & sửa lỗi chính tả mờ (Fuzzy Matching)
  const words = text.split(' ').filter(Boolean);
  const corrected = words.map(w => {
    if (VI_SLANG_WORD_MAP[w]) return VI_SLANG_WORD_MAP[w];
    if (w.length >= 5 && !w.includes('.') && !HIU_DOMAIN_VOCAB.includes(w)) {
      const maxDist = w.length >= 7 ? 2 : 1;
      let bestMatch = w;
      let bestDist = maxDist + 1;
      for (const vocabWord of HIU_DOMAIN_VOCAB) {
        if (Math.abs(vocabWord.length - w.length) <= maxDist) {
          const d = nlpEditDistance(w, vocabWord);
          if (d < bestDist) {
            bestDist = d;
            bestMatch = vocabWord;
          }
        }
      }
      return bestMatch;
    }
    return w;
  });

  return corrected.join(' ').replace(/\s+/g, ' ').trim();
}

function cleanQueryText(normalizedUnaccented) {
  let text = normalizedUnaccented;
  for (const sw of VI_QUESTION_STOPWORDS) {
    const regex = new RegExp('\\b' + sw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g');
    text = text.replace(regex, ' ');
  }
  return text.replace(/\s+/g, ' ').trim();
}

function tokenizeForVector(text) {
  const words = text.replace(/[^\w\s]/g, ' ').split(/\s+/).filter(w => w.length > 1);
  const tokens = [...words];
  for (let i = 0; i < words.length - 1; i++) {
    tokens.push(words[i] + '_' + words[i + 1]); // Bigram token
  }
  return tokens;
}

// 3. TỰ ĐỘNG LẬP CHỈ MỤC TOÀN VĂN & VECTOR TF-IDF (COSINE SIMILARITY)
let _hiuIdfMap = null;

function ensureItemIndexed(item) {
  if (item._indexed) return;

  const titleMatch = item.response ? item.response.match(/<strong>([^<]+)<\/strong>/) : null;
  item._title = titleMatch ? titleMatch[1].trim() : '';
  item._titleUnaccented = removeVietnameseTones(item._title).toLowerCase();

  const plainText = (item.response || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  item._plainTextUnaccented = removeVietnameseTones(plainText).toLowerCase();

  const kwJoined = (item.keywords || []).map(k => removeVietnameseTones(k).toLowerCase()).join(' ');
  const combined = item._titleUnaccented + ' ' + kwJoined;

  item._concepts = [];
  for (const c of HIU_SEMANTIC_CONCEPTS) {
    if (c.terms.some(t => combined.includes(t))) {
      item._concepts.push(c.id);
    }
  }

  item._isCredential = ['mat khau', 'pass', 'password', 'reset', 'doi mat', 'cap lai'].some(t => combined.includes(t)) ||
                       item._titleUnaccented.includes('mat khau') ||
                       item._titleUnaccented.includes('pass');

  // Tính tần suất từ có trọng số (Title x3, Keywords x2, Body x1) cho TF-IDF
  const tf = {};
  const addTokens = (str, weight) => {
    for (const tok of tokenizeForVector(str)) {
      tf[tok] = (tf[tok] || 0) + weight;
    }
  };
  addTokens(item._titleUnaccented, 3);
  addTokens(kwJoined, 2);
  addTokens(item._plainTextUnaccented, 1);
  item._tf = tf;

  item._indexed = true;
}

function ensureCorpusTfIdfIndexed() {
  if (_hiuIdfMap) return;
  const totalDocs = HIU_KNOWLEDGE_BASE.length || 1;
  const docFreq = {};

  for (const item of HIU_KNOWLEDGE_BASE) {
    ensureItemIndexed(item);
    for (const tok of Object.keys(item._tf)) {
      docFreq[tok] = (docFreq[tok] || 0) + 1;
    }
  }

  _hiuIdfMap = {};
  for (const tok of Object.keys(docFreq)) {
    _hiuIdfMap[tok] = Math.log((totalDocs + 1) / (docFreq[tok] + 1)) + 1;
  }

  // Tính sẵn chuẩn vector (L2 norm) của từng bài viết
  for (const item of HIU_KNOWLEDGE_BASE) {
    let normSq = 0;
    const vec = {};
    for (const [tok, count] of Object.entries(item._tf)) {
      const w = (1 + Math.log(count)) * (_hiuIdfMap[tok] || 1);
      vec[tok] = w;
      normSq += w * w;
    }
    item._tfidfVec = vec;
    item._tfidfNorm = Math.sqrt(normSq) || 1;
  }
}

function computeTfIdfCosine(queryTokens, item) {
  if (!queryTokens.length || !item._tfidfVec) return 0;
  const qTf = {};
  for (const tok of queryTokens) {
    qTf[tok] = (qTf[tok] || 0) + 1;
  }

  let dot = 0;
  let qNormSq = 0;
  for (const [tok, count] of Object.entries(qTf)) {
    const idf = (_hiuIdfMap && _hiuIdfMap[tok]) ? _hiuIdfMap[tok] : 1.0;
    const qw = (1 + Math.log(count)) * idf;
    qNormSq += qw * qw;
    if (item._tfidfVec[tok]) {
      dot += qw * item._tfidfVec[tok];
    }
  }
  const qNorm = Math.sqrt(qNormSq);
  if (qNorm === 0) return 0;
  return dot / (qNorm * item._tfidfNorm);
}

function buildDidYouMeanHTML(candidates, rawQuery) {
  const safeQuery = escapeHTML(rawQuery);
  const buttonsHTML = candidates.map(c => {
    const label = c.item._title || 'Xem hướng dẫn chi tiết';
    const promptVal = (c.item.keywords && c.item.keywords[0]) ? c.item.keywords[0] : label;
    const safePrompt = promptVal.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    return `<button type="button" class="btn-bot-action" style="text-align: left; justify-content: flex-start; width: 100%; margin-bottom: 6px;" onclick="openChatWithPrompt('${safePrompt}')"><i class="fa-solid fa-magnifying-glass"></i> ${escapeHTML(label)}</button>`;
  }).join('');

  const ticketBtnHTML = (userRole === 'faculty')
    ? ''
    : `<button type="button" class="btn-bot-action" style="background: #c8102e; color: #fff; border-color: #c8102e; width: 100%;" onclick="openTicketForm()"><i class="fa-solid fa-ticket"></i> Không phải các mục trên — Tạo phiếu hỗ trợ (Ticket)</button>`;

  return `Tôi chưa chắc chắn hoàn toàn ý của câu hỏi <em>"${safeQuery}"</em>. Có phải ${userRole === 'faculty' ? 'Quý Thầy/Cô' : 'bạn'} đang muốn tìm hiểu một trong các nội dung gần nhất dưới đây không?<br><br>
  <div class="bot-action-links" style="flex-direction: column; align-items: stretch;">
    ${buttonsHTML}
    ${ticketBtnHTML}
  </div>`;
}

function findBestKnowledgeMatch(items, normalizedQuery) {
  ensureCorpusTfIdfIndexed();

  // Áp dụng chuẩn hóa văn nói, viết tắt & sửa lỗi chính tả mờ
  const unaccentedRaw = normalizeVietnameseSlangAndTypos(normalizedQuery);
  const unaccentedClean = cleanQueryText(unaccentedRaw);

  const PASSWORD_INTENT_TERMS = [
    'quen mat khau', 'quen pass', 'mat mat khau', 'mat pass', 'reset mat khau', 'reset pass',
    'lay lai mat khau', 'lay lai pass', 'doi mat khau', 'doi pass', 'dat lai mat khau', 'dat lai pass',
    'thay doi mat khau', 'cap lai mat khau', 'khoi phuc mat khau', 'mat khau xem o dau'
  ];

  const hasPasswordIntent = PASSWORD_INTENT_TERMS.some(t => unaccentedRaw.includes(t)) || (
    (unaccentedRaw.includes('mat khau') || unaccentedRaw.includes('pass')) &&
    ['quen', 'mat', 'reset', 'doi', 'lay lai', 'cap lai', 'o dau'].some(w => unaccentedRaw.includes(w))
  );

  // Active concepts in normalized query
  const activeConcepts = HIU_SEMANTIC_CONCEPTS
    .filter(c => c.terms.some(t => unaccentedRaw.includes(t)))
    .map(c => c.id);

  const querySystems = activeConcepts.filter(c => SYSTEM_DOMAINS.has(c));
  const queryWords = unaccentedClean.split(' ').filter(w => w.length > 1);
  const queryVectorTokens = tokenizeForVector(unaccentedClean || unaccentedRaw);

  const scoredCandidates = [];

  for (const item of items) {
    ensureItemIndexed(item);

    // Guard 1: Strict credential filter if query asks for password
    if (hasPasswordIntent && !item._isCredential) {
      continue;
    }

    // Guard 2: Domain system conflict filter
    const itemSystems = item._concepts.filter(c => SYSTEM_DOMAINS.has(c));
    if (querySystems.length > 0 && itemSystems.length > 0) {
      if (!querySystems.some(s => itemSystems.includes(s))) {
        continue; // User asks for System A, item belongs exclusively to System B
      }
    }

    let score = 0;

    // 1. Concept match (+50 per matched concept)
    for (const cid of activeConcepts) {
      if (item._concepts.includes(cid)) {
        score += 50;
      }
    }

    // 2. Title match
    if (unaccentedClean && (item._titleUnaccented.includes(unaccentedClean) || unaccentedClean.includes(item._titleUnaccented))) {
      score += 40;
    } else {
      for (const w of queryWords) {
        if (item._titleUnaccented.includes(w)) {
          score += 8;
        }
      }
    }

    // 3. Keyword matches
    for (const kw of item.keywords) {
      const kwUn = removeVietnameseTones(kw).toLowerCase();
      if (unaccentedRaw.includes(kwUn) || unaccentedClean.includes(kwUn)) {
        score += Math.max(15, kwUn.length * 1.5);
      } else if (unaccentedClean.length > 3 && kwUn.includes(unaccentedClean)) {
        score += 20;
      }
    }

    // 4. Multi-word phrase matching in title & body (3-gram & 2-gram)
    for (const phraseLen of [3, 2]) {
      if (queryWords.length >= phraseLen) {
        for (let i = 0; i <= queryWords.length - phraseLen; i++) {
          const phrase = queryWords.slice(i, i + phraseLen).join(' ');
          if (item._titleUnaccented.includes(phrase)) {
            score += 20 * phraseLen;
          } else if (item._plainTextUnaccented.includes(phrase)) {
            score += 12 * phraseLen;
          }
        }
      }
    }

    // 5. TF-IDF Cosine Similarity Vector Score (tối đa +80 điểm ngữ nghĩa)
    const cosineSim = computeTfIdfCosine(queryVectorTokens, item);
    score += cosineSim * 80;

    // 6. Body text token hits
    let bodyHits = 0;
    for (const w of queryWords) {
      if (item._plainTextUnaccented.includes(w)) {
        bodyHits++;
      }
    }
    score += Math.min(bodyHits * 2, 20);

    if (score > 0) {
      scoredCandidates.push({ item, score, cosineSim });
    }
  }

  if (scoredCandidates.length === 0) return '';

  scoredCandidates.sort((a, b) => b.score - a.score);
  const top = scoredCandidates[0];

  // Đủ độ tin cậy cao -> trả về trực tiếp bài viết khớp nhất
  if (top.score >= 18) {
    return top.item.response;
  }

  // Độ tin cậy trung bình (câu hỏi quá ngắn / mơ hồ) -> Gợi ý top 3 chủ đề gần đúng
  if (top.score >= 8 && !hasPasswordIntent) {
    const suggestions = scoredCandidates.filter(c => c.score >= 8).slice(0, 3);
    if (suggestions.length > 0) {
      return buildDidYouMeanHTML(suggestions, normalizedQuery);
    }
  }

  return '';
}

// Generate high accuracy response based on HIU IT Department specifications and userRole
function generateSmartResponse(query) {
  // 0. BỘ LỌC ƯU TIÊN: Phát hiện người dùng phản hồi "đó không phải là điều tôi muốn" hoặc câu mang ý nghĩa phủ định / không đúng ý
  if (isDissatisfiedOrMismatchQuery(query)) {
    return getDissatisfiedOrMismatchResponse(query);
  }

  const normalized = query.toLowerCase();
  let responseText = '';

  // 1. Phân loại theo userRole đã chọn
  if (userRole === 'student') {
    // Ưu tiên 1: Tìm trong danh mục câu trả lời sinh viên
    const studentItems = HIU_KNOWLEDGE_BASE.filter(item => item.role === 'student');
    responseText = findBestKnowledgeMatch(studentItems, normalized);

    // Ưu tiên 2: Nếu chưa có, tìm trong danh mục dùng chung ('all')
    if (!responseText) {
      const commonItems = HIU_KNOWLEDGE_BASE.filter(item => item.role === 'all');
      responseText = findBestKnowledgeMatch(commonItems, normalized);
    }

    // Lời chào sinh viên
    if (!responseText && (normalized.includes('xin chào') || normalized.includes('chào') || normalized.includes('hi') || normalized.includes('hello'))) {
      responseText = `Chào bạn sinh viên HIU! Tôi là Trợ lý AI Phòng Công nghệ thông tin.<br><br>
      Tôi có thể giải đáp cho bạn mọi vấn đề về <strong>Mật khẩu Office 365</strong>, cổng thông tin <strong>student.hiu.vn</strong>, tài khoản <strong>E-learning LMS</strong>, đăng ký học phần, điểm thi, nộp học phí, thi trắc nghiệm, phần mềm chống đạo văn <strong>Turnitin</strong>, điểm danh <strong>OneUni</strong> hoặc tiếp nhận hỗ trợ kỹ thuật. Bạn cần hướng dẫn nội dung nào?`;
    }

    // Fallback sinh viên khi câu hỏi không nằm trong bộ câu hỏi hoặc chưa tìm thấy
    if (!responseText) {
      responseText = `Tôi đã ghi nhận câu hỏi của bạn: <em>"${escapeHTML(query)}"</em>.<br><br>
      Nội dung này hiện chưa có trong bộ câu hỏi hướng dẫn có sẵn của hệ thống. Để được hỗ trợ giải quyết nhanh nhất và chính xác nhất, bạn vui lòng thực hiện theo 2 cách sau:<br><br>
      🏢 <strong>1. Lên gặp trực tiếp Phòng Công nghệ thông tin (IT Office):</strong><br>
      • <strong>Trụ sở:</strong> 215 Điện Biên Phủ, P. Gia Định, TP.HCM (Lầu 09 phòng 9.9)<br>
      • <strong>Cơ sở 2:</strong> 36/70 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM<br>
      • <strong>Cơ sở 3:</strong> 120 Hòa Bình, P. Tân Phú, TP.HCM (Khu D lầu 04)<br><br>
      🎫 <strong>2. Hoặc Tạo phiếu yêu cầu hỗ trợ kỹ thuật (Ticket):</strong><br>
      • Bạn hãy bấm vào nút <strong>"Tạo phiếu hỗ trợ kỹ thuật"</strong> ngay bên dưới để gửi yêu cầu, bộ phận IT sẽ tiếp nhận và liên hệ hỗ trợ bạn trong thời gian sớm nhất.<br><br>
      📞 <strong>Kênh liên hệ hỗ trợ:</strong><br>
      • <strong>Hotline IT:</strong> <code>028.7308.3456 (ext: 3435)</code> | <code>081 7971 901</code><br>
      • <strong>Email:</strong> <code>itoffice@hiu.vn</code> (đính kèm MSSV và ảnh chụp sự cố).<br><br>
      <div class="bot-action-links">
        <button type="button" class="btn-bot-action" onclick="openTicketForm()"><i class="fa-solid fa-ticket"></i> Tạo phiếu hỗ trợ kỹ thuật (Ticket)</button>
      </div>`;
    }

    // Luôn đính kèm đường link hướng dẫn sinh viên
    if (!responseText.includes('student-guide-callout')) {
      responseText += getStudentGuideCalloutHTML();
    }

    return responseText;
  }

  if (userRole === 'faculty') {
    // Ưu tiên 1: Tìm trong danh mục câu trả lời giảng viên
    const facultyItems = HIU_KNOWLEDGE_BASE.filter(item => item.role === 'faculty');
    responseText = findBestKnowledgeMatch(facultyItems, normalized);

    // Ưu tiên 2: Nếu chưa có, tìm trong danh mục dùng chung ('all')
    if (!responseText) {
      const commonItems = HIU_KNOWLEDGE_BASE.filter(item => item.role === 'all');
      responseText = findBestKnowledgeMatch(commonItems, normalized);
    }

    // Lời chào giảng viên
    if (!responseText && (normalized.includes('xin chào') || normalized.includes('chào') || normalized.includes('hi') || normalized.includes('hello'))) {
      responseText = `Kính chào Quý Thầy/Cô! Tôi là Trợ lý AI Phòng Công nghệ thông tin HIU.<br><br>
      Kính thưa Quý Thầy/Cô, tôi luôn sẵn sàng hỗ trợ Thầy/Cô tra cứu nhanh về <strong>Tài khoản Microsoft Office 365 & Email công vụ</strong>, <strong>Lịch giảng dạy</strong>, <strong>Đổi mật khẩu portal</strong>, <strong>Báo nghỉ / Báo bù / Dạy thay</strong>, <strong>Sổ tay giảng dạy lớp học phần</strong>, <strong>Sổ tay Cố vấn học tập</strong>, <strong>Quản lý tính vượt giờ & EMS</strong>, <strong>Cổng NCKH</strong>, <strong>Phần mềm chống đạo văn Turnitin</strong> hay lớp học trực tuyến <strong>E-learning & MS Teams</strong>, app <strong>OneUni</strong>. Thầy/Cô cần hỗ trợ thông tin gì ạ?`;
    }

    // Fallback giảng viên khi câu hỏi không nằm trong bộ tài liệu hướng dẫn
    if (!responseText) {
      responseText = `Kính thưa Quý Thầy/Cô, hệ thống đã ghi nhận câu hỏi của Thầy/Cô: <em>"${escapeHTML(query)}"</em>.<br><br>
      Nội dung này hiện chưa có trong bộ tài liệu hướng dẫn chuẩn có sẵn. Để được hỗ trợ kịp thời phục vụ công tác giảng dạy, kính mời Quý Thầy/Cô:<br><br>
      🏢 <strong>1. Đến trực tiếp Văn phòng Phòng Công nghệ thông tin:</strong><br>
      • <strong>Trụ sở:</strong> 215 Điện Biên Phủ, P. Gia Định, TP.HCM (Lầu 09 phòng 9.9)<br>
      • <strong>Cơ sở 2:</strong> 36/70 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM<br>
      • <strong>Cơ sở 3:</strong> 120 Hòa Bình, P. Tân Phú, TP.HCM (Khu D lầu 04)<br>
      • <em>(Chuyên viên kỹ thuật IT luôn trực để hỗ trợ trực tiếp và ưu tiên xử lý cho Quý Thầy/Cô).</em><br><br>
      📞 <strong>2. Liên hệ trực tiếp qua Kênh hỗ trợ ưu tiên dành cho Giảng viên:</strong><br>
      • <strong>Hotline IT:</strong> <code>028.7308.3456 (ext: 3435)</code> | Hotline trực 24/7: <strong>081 7971 901</strong><br>
      • <strong>Email:</strong> <code>itoffice@hiu.vn</code> (ghi rõ Họ tên, Mã CBGV, Khoa/Viện công tác).`;
    }

    // Luôn đính kèm đường link hướng dẫn giảng viên
    if (!responseText.includes('faculty-guide-callout')) {
      responseText += getFacultyGuideCalloutHTML();
    }

    return responseText;
  }

  // 2. Trường hợp chưa chọn vai trò cụ thể (userRole === null)
  // Nếu câu hỏi có đặc trưng giảng viên rõ rệt
  if (isFacultyGuideQuery(query)) {
    const facultyItems = HIU_KNOWLEDGE_BASE.filter(item => item.role === 'faculty');
    responseText = findBestKnowledgeMatch(facultyItems, normalized);
    if (!responseText) {
      const commonItems = HIU_KNOWLEDGE_BASE.filter(item => item.role === 'all');
      responseText = findBestKnowledgeMatch(commonItems, normalized);
    }
    if (!responseText.includes('faculty-guide-callout')) {
      responseText += getFacultyGuideCalloutHTML();
    }
    return responseText;
  }

  // Nếu câu hỏi có đặc trưng sinh viên
  if (isStudentGuideQuery(query)) {
    const studentItems = HIU_KNOWLEDGE_BASE.filter(item => item.role === 'student');
    responseText = findBestKnowledgeMatch(studentItems, normalized);
    if (!responseText) {
      const commonItems = HIU_KNOWLEDGE_BASE.filter(item => item.role === 'all');
      responseText = findBestKnowledgeMatch(commonItems, normalized);
    }
    if (!responseText.includes('student-guide-callout')) {
      responseText += getStudentGuideCalloutHTML();
    }
    return responseText;
  }

  // Quét toàn bộ kiến thức
  responseText = findBestKnowledgeMatch(HIU_KNOWLEDGE_BASE, normalized);

  // Greetings khi chưa chọn vai trò
  if (!responseText && (normalized.includes('xin chào') || normalized.includes('chào') || normalized.includes('hi') || normalized.includes('hello'))) {
    responseText = `Chào bạn! Tôi là Trợ lý AI Phòng Công nghệ thông tin - Trường ĐH Quốc tế Hồng Bàng.<br><br>
    <div class="role-selection-box">
      <div class="role-title"><i class="fa-solid fa-user-check"></i> Bạn là Giảng viên hay Sinh viên?</div>
      <p style="font-size:0.88rem; color:#4a5568; margin-bottom:12px;">Vui lòng chọn vai trò để Chatbox tự động giải đáp toàn bộ thông tin và cung cấp tài liệu chính xác nhất:</p>
      <div class="role-btn-grid">
        <button class="btn-select-role btn-role-student" onclick="setUserRole('student')">
          <i class="fa-solid fa-graduation-cap"></i>
          <span class="role-label">Tôi là Sinh viên</span>
          <span class="role-sub">student.hiu.vn, Office 365, học phần...</span>
        </button>
        <button class="btn-select-role btn-role-faculty" onclick="setUserRole('faculty')">
          <i class="fa-solid fa-chalkboard-user"></i>
          <span class="role-label">Tôi là Giảng viên</span>
          <span class="role-sub">lecturer.hiu.vn, lịch dạy, báo nghỉ/bù...</span>
        </button>
      </div>
    </div>`;
    return responseText;
  }

  if (!responseText) {
    responseText = `Tôi đã tiếp nhận câu hỏi của bạn: <em>"${escapeHTML(query)}"</em>.<br><br>
    Nội dung này hiện chưa có trong bộ câu hỏi hướng dẫn có sẵn của hệ thống. Bạn vui lòng:<br><br>
    🏢 <strong>1. Lên gặp trực tiếp Phòng Công nghệ thông tin (IT Office):</strong><br>
    • <strong>Trụ sở:</strong> 215 Điện Biên Phủ, P. Gia Định, TP.HCM (Lầu 09 phòng 9.9)<br>
    • <strong>Cơ sở 2:</strong> 36/70 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM<br>
    • <strong>Cơ sở 3:</strong> 120 Hòa Bình, P. Tân Phú, TP.HCM (Khu D lầu 04)<br>
    🎫 <strong>2. Hoặc Tạo phiếu yêu cầu hỗ trợ kỹ thuật (Ticket):</strong><br>
    • Bấm nút <strong>"Tạo phiếu hỗ trợ kỹ thuật"</strong> bên dưới để gửi yêu cầu đến Phòng CNTT tiếp nhận xử lý.<br><br>
    📞 <strong>Hotline IT:</strong> <code>028.7308.3456 (ext: 3435)</code> | <code>081 7971 901</code><br>
    ✉️ <strong>Email:</strong> <code>itoffice@hiu.vn</code><br><br>
    <div class="bot-action-links">
      <button type="button" class="btn-bot-action" onclick="openTicketForm()"><i class="fa-solid fa-ticket"></i> Tạo phiếu hỗ trợ kỹ thuật (Ticket)</button>
    </div>`;
  }

  return responseText;
}


/* ==========================================================================
   TÍCH HỢP PHIẾU HỖ TRỢ & CƠ SỞ DỮ LIỆU TỪ DỰ ÁN XÂY DỰNG WEBSITE TRƯỜNG HIU
   ========================================================================== */

// Danh sách tệp đính kèm (ảnh / video) trong biểu mẫu tạo phiếu
let ticketAttachedMedia = [];

// Xử lý chọn tệp đính kèm hình ảnh hoặc video
window.handleTicketMediaSelect = function(e) {
  const files = Array.from(e.target.files);
  if (!files || files.length === 0) return;

  const validFiles = files.filter(file => {
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');
    if (!isImage && !isVideo) {
      alert(`Tệp "${file.name}" không hợp lệ. Vui lòng chỉ chọn hình ảnh hoặc video!`);
      return false;
    }
    // Giới hạn dung lượng 25MB
    if (file.size > 25 * 1024 * 1024) {
      alert(`Tệp "${file.name}" vượt quá dung lượng 25MB cho phép.`);
      return false;
    }
    return true;
  });

  if (validFiles.length === 0) return;

  let loadedCount = 0;
  validFiles.forEach(file => {
    const reader = new FileReader();
    reader.onload = function(evt) {
      ticketAttachedMedia.push({
        name: file.name,
        type: file.type.startsWith('image/') ? 'image' : 'video',
        dataUrl: evt.target.result
      });
      loadedCount++;
      if (loadedCount === validFiles.length) {
        renderTicketMediaPreviews();
      }
    };
    reader.readAsDataURL(file);
  });
  // Reset input để có thể chọn lại cùng 1 file
  e.target.value = '';
};

// Hiển thị thumbnail xem trước các ảnh / video đính kèm
function renderTicketMediaPreviews() {
  const bar = document.getElementById('ticketMediaPreviewBar');
  const thumbsContainer = document.getElementById('ticketMediaThumbs');
  const countText = document.getElementById('ticketMediaCountText');

  if (!bar || !thumbsContainer) return;

  if (ticketAttachedMedia.length === 0) {
    bar.style.display = 'none';
    thumbsContainer.innerHTML = '';
    return;
  }

  bar.style.display = 'flex';
  const imgCount = ticketAttachedMedia.filter(f => f.type === 'image').length;
  const vidCount = ticketAttachedMedia.filter(f => f.type === 'video').length;
  let countStr = '';
  if (imgCount > 0 && vidCount > 0) countStr = `${imgCount} ảnh, ${vidCount} video`;
  else if (imgCount > 0) countStr = `${imgCount} ảnh`;
  else if (vidCount > 0) countStr = `${vidCount} video`;
  if (countText) countText.textContent = countStr + ' đính kèm';

  thumbsContainer.innerHTML = ticketAttachedMedia.map((media, idx) => `
    <div class="preview-thumb-box" title="${escapeHTML(media.name)} (Bấm xem)" onclick="openMediaLightbox('${media.dataUrl}', '${media.type}')">
      ${media.type === 'video' ? `
        <video src="${media.dataUrl}" muted preload="metadata"></video>
        <div class="thumb-video-icon"><i class="fa-solid fa-play"></i></div>
      ` : `
        <img src="${media.dataUrl}" alt="${escapeHTML(media.name)}">
      `}
      <button type="button" class="btn-remove-thumb" onclick="event.stopPropagation(); removeTicketAttachedMedia(${idx});" title="Gỡ tệp này">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
  `).join('');
}

window.removeTicketAttachedMedia = function(idx) {
  if (idx >= 0 && idx < ticketAttachedMedia.length) {
    ticketAttachedMedia.splice(idx, 1);
    renderTicketMediaPreviews();
  }
};

window.clearTicketAttachedMedia = function() {
  ticketAttachedMedia = [];
  renderTicketMediaPreviews();
};

// ==============================================================
// LIGHTBOX PHÓNG TO ẢNH / PHÁT VIDEO ĐÍNH KÈM
// ==============================================================
window.openMediaLightbox = function(url, type = 'image') {
  let lightbox = document.getElementById('imageLightbox');
  if (!lightbox) return;

  const contentBox = lightbox.querySelector('.lightbox-content') || lightbox;
  if (type === 'video') {
    contentBox.innerHTML = `
      <span class="lightbox-close" onclick="closeMediaLightbox()">&times;</span>
      <video src="${url}" controls autoplay class="lightbox-video" style="max-width: 90vw; max-height: 85vh; border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.8);"></video>
    `;
  } else {
    contentBox.innerHTML = `
      <span class="lightbox-close" onclick="closeMediaLightbox()">&times;</span>
      <img src="${url}" alt="Hình ảnh phóng to" class="lightbox-image" style="max-width: 90vw; max-height: 85vh; border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.8);">
    `;
  }
  lightbox.style.display = 'flex';
};

window.openImageLightbox = function(url) {
  window.openMediaLightbox(url, 'image');
};

window.closeMediaLightbox = function() {
  const lightbox = document.getElementById('imageLightbox');
  if (lightbox) {
    lightbox.style.display = 'none';
    const video = lightbox.querySelector('video');
    if (video) video.pause();
  }
};

// ==============================================================
// RENDER THẺ BIÊN NHẬN PHIẾU TIẾP NHẬN HỖ TRỢ (TICKET CARD)
// ==============================================================
function renderTicketCardHTML(ticket) {
  let imageRow = '';
  const ticketImages = ticket.images || (ticket.imageUrl ? [{ dataUrl: ticket.imageUrl, name: ticket.imageName || 'Hình ảnh sự cố' }] : []);
  if (ticketImages.length > 0) {
    const imgCountText = ticketImages.length === 1 ? (ticketImages[0].name || 'Hình ảnh sự cố') : `${ticketImages.length} hình ảnh`;
    imageRow = `
      <div class="ticket-row">
        <span class="ticket-lbl">Hình ảnh đính kèm:</span>
        <span class="ticket-val" style="color: #16A34A; font-weight: 600;">
          <i class="fa-solid fa-images"></i> Có (${imgCountText})
        </span>
      </div>
      <div class="ticket-thumbnails-row">
        ${ticketImages.map((img, idx) => `
          <div class="ticket-thumb-item" onclick="openMediaLightbox('${img.dataUrl}', 'image')" title="${img.name || 'Ảnh ' + (idx + 1)} (Bấm để xem phóng to)">
            <img src="${img.dataUrl}" alt="${img.name || 'Hình ảnh'}">
          </div>
        `).join('')}
      </div>
    `;
  }

  let videoRow = '';
  const ticketVideos = ticket.videos || (ticket.videoUrl ? [{ dataUrl: ticket.videoUrl, name: ticket.videoName || 'Video sự cố' }] : []);
  if (ticketVideos.length > 0) {
    const vidCountText = ticketVideos.length === 1 ? (ticketVideos[0].name || 'Video sự cố') : `${ticketVideos.length} video`;
    videoRow = `
      <div class="ticket-row">
        <span class="ticket-lbl">Video đính kèm:</span>
        <span class="ticket-val" style="color: #0284C7; font-weight: 600;">
          <i class="fa-solid fa-video"></i> Có (${vidCountText})
        </span>
      </div>
      <div class="ticket-videos-row">
        ${ticketVideos.map((vid, idx) => `
          <div class="ticket-video-item" onclick="openMediaLightbox('${vid.dataUrl}', 'video')" title="${vid.name || 'Video ' + (idx + 1)} (Bấm để phát video)">
            <video src="${vid.dataUrl}" preload="metadata"></video>
            <div style="font-size: 0.72rem; color: #64748B; margin-top: 2px;"><i class="fa-solid fa-play"></i> ${vid.name || 'Video ' + (idx + 1)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  return `
    <div class="hiu-ticket-card" id="ticket-${ticket.ticketId}">
      <div class="ticket-header">
        <div class="ticket-brand">
          <i class="fa-solid fa-receipt"></i>
          <span>PHIẾU TIẾP NHẬN HỖ TRỢ</span>
        </div>
      </div>
      <div class="ticket-body">
        <div class="ticket-row">
          <span class="ticket-lbl">Mã phiếu:</span>
          <span class="ticket-val ticket-code">${ticket.ticketId}</span>
        </div>
        <div class="ticket-row">
          <span class="ticket-lbl">Họ và tên:</span>
          <span class="ticket-val" style="font-weight: 700; color: #0F172A;">${escapeHTML(ticket.fullName)}</span>
        </div>
        <div class="ticket-row">
          <span class="ticket-lbl">MSSV / Mã CB:</span>
          <span class="ticket-val" style="font-weight: 700; color: #A51D24;">${escapeHTML(ticket.studentId)}</span>
        </div>
        ${ticket.majorClass ? `
        <div class="ticket-row">
          <span class="ticket-lbl">Ngành - Lớp / Đơn vị:</span>
          <span class="ticket-val" style="font-weight: 600;">${escapeHTML(ticket.majorClass)}</span>
        </div>` : ''}
        ${ticket.studentEmail ? `
        <div class="ticket-row">
          <span class="ticket-lbl">Email trường:</span>
          <span class="ticket-val">${escapeHTML(ticket.studentEmail)}</span>
        </div>` : ''}
        ${ticket.personalEmail ? `
        <div class="ticket-row">
          <span class="ticket-lbl">Email nhận tin:</span>
          <span class="ticket-val">${escapeHTML(ticket.personalEmail)}</span>
        </div>` : ''}
        <div class="ticket-row">
          <span class="ticket-lbl">Số điện thoại:</span>
          <span class="ticket-val" style="font-weight: 700;">${escapeHTML(ticket.phone)}</span>
        </div>
        <div class="ticket-row">
          <span class="ticket-lbl">Vấn đề:</span>
          <span class="ticket-val" style="font-weight: 600; color: #B45309;">${escapeHTML(ticket.issueLabel || ticket.issueType || 'Hỗ trợ kỹ thuật')}</span>
        </div>
        ${ticket.question ? `
        <div class="ticket-row" style="flex-direction: column; align-items: flex-start; gap: 3px;">
          <span class="ticket-lbl">Mô tả sự cố:</span>
          <span class="ticket-val" style="background: #F8FAFC; border: 1px solid #E2E8F0; padding: 6px 8px; border-radius: 4px; width: 100%; font-size: 0.82rem; white-space: pre-wrap;">${escapeHTML(ticket.question)}</span>
        </div>` : ''}
        ${imageRow}
        ${videoRow}
        <div class="ticket-row">
          <span class="ticket-lbl">Bộ phận tiếp nhận:</span>
          <span class="ticket-val" style="color: #2563EB; font-weight: 600;">${escapeHTML(ticket.department || 'Phòng Công nghệ thông tin HIU')}</span>
        </div>
        <div class="ticket-row">
          <span class="ticket-lbl">Thời gian lập:</span>
          <span class="ticket-val" style="color: #64748B;">${ticket.createdAt}</span>
        </div>
      </div>
      <div class="ticket-footer ${ticket.status === 'Đã huỷ' ? 'is-cancelled' : ''}" id="ticket-footer-${ticket.ticketId}" ${ticket.status === 'Đã huỷ' ? 'style="justify-content: center;"' : ''}>
        ${ticket.status === 'Đã huỷ' ? `
          <span class="ticket-cancelled-pill">
            <i class="fa-solid fa-ban"></i> Đã huỷ phiếu
          </span>
        ` : `
          <span class="ticket-status-pill">
            <i class="fa-solid fa-circle-check"></i> Đã tiếp nhận
          </span>
          <button class="btn-cancel-ticket" type="button" onclick="cancelSupportTicket('${ticket.ticketId}')" title="Huỷ phiếu tiếp nhận hỗ trợ">
            <i class="fa-solid fa-ban"></i> Huỷ lập phiếu
          </button>
        `}
      </div>
    </div>
  `;
}

// ==============================================================
// BỘ KIỂM TRA ĐIỀU KIỆN NHẬP LIỆU PHIẾU HỖ TRỢ HIU
// (LẤY Y CHANG TỪ DỰ ÁN XÂY DỰNG WEBSITE TRƯỜNG HIU)
// ==============================================================

// 1. Kiểm tra tính hợp lệ Họ và tên (Hỗ trợ cả tên người Việt và người nước ngoài)
function validateFullName(nameStr) {
  if (!nameStr || !nameStr.trim()) {
    return { valid: false, message: "Vui lòng nhập đầy đủ Họ và tên." };
  }

  const raw = nameStr.trim().replace(/\s+/g, " ");

  // 1. Không được chứa số
  if (/\d/.test(raw)) {
    return { valid: false, message: "Họ và tên không được chứa chữ số. Vui lòng chỉ nhập chữ cái." };
  }

  // 2. Không được chứa ký tự đặc biệt (cho phép chữ cái Unicode tiếng Việt/Quốc tế, khoảng trắng, dấu nháy đơn ' và dấu gạch nối -)
  const specialCharsRegex = /[^\p{L}\s'-]/u;
  if (specialCharsRegex.test(raw)) {
    return { valid: false, message: "Họ và tên không được chứa ký tự đặc biệt (@, #, $, %, số...). Vui lòng chỉ nhập chữ cái." };
  }

  // 3. Tối thiểu 2 từ (Họ và Tên, áp dụng cho cả tên người Việt và quốc tế, ví dụ: Nguyễn Văn An hoặc John Smith)
  const words = raw.split(" ").filter(Boolean);
  if (words.length < 2) {
    return { valid: false, message: "Vui lòng nhập đầy đủ cả Họ và Tên (tối thiểu 2 từ, ví dụ: Nguyễn Văn An)." };
  }

  // 4. Không được chứa ký tự lặp liên tiếp từ 3 lần trở lên (như Aaaaa, Jooohn, Smiiith)
  if (/(\p{L})\1{2,}/u.test(raw)) {
    return { valid: false, message: "Họ và tên chứa ký tự lặp lại bất thường. Vui lòng kiểm tra lại!" };
  }

  // Tập nguyên âm toàn diện (bao gồm nguyên âm tiếng Việt, tiếng Anh và các ngôn ngữ Latin/châu Âu)
  const vowelsPattern = /[aeiouyàáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵäëïöüáéíóúñãõâêîôûàèìòù]/i;

  // 5. Kiểm tra từng từ trong họ và tên
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const subWords = word.split("-").filter(Boolean);

    for (let j = 0; j < subWords.length; j++) {
      const sub = subWords[j];
      const cleanWord = sub.replace(/['’]/g, "");

      if (!cleanWord) continue;

      // A. Không được viết tắt (từ chỉ gồm 1 chữ cái phụ âm, ví dụ: "V" trong "Nguyễn V An" hay "J" trong "J Smith")
      if (cleanWord.length === 1 && !vowelsPattern.test(cleanWord)) {
        return { 
          valid: false, 
          message: `Từ "${sub}" bị viết tắt. Vui lòng nhập đầy đủ cả Họ và Tên, không viết tắt (Ví dụ: Nguyễn Văn An)!` 
        };
      }

      // B. Mỗi từ bắt buộc phải có ít nhất 1 nguyên âm
      if (!vowelsPattern.test(cleanWord)) {
        return { 
          valid: false, 
          message: `Từ "${sub}" không hợp lệ (thiếu nguyên âm). Vui lòng kiểm tra lại họ và tên!` 
        };
      }

      // C. Quy tắc chính tả danh từ riêng: Chữ cái đầu mỗi từ bắt buộc phải viết hoa
      const firstChar = cleanWord.charAt(0);
      const restChars = cleanWord.slice(1);
      if (firstChar !== firstChar.toUpperCase() || firstChar === firstChar.toLowerCase()) {
        return { 
          valid: false, 
          message: `Họ và tên là danh từ riêng, từ "${sub}" phải viết hoa chữ cái đầu (Ví dụ: Nguyễn Văn An)!` 
        };
      }

      // D. Kiểm tra viết hoa lộn xộn trong từ
      const isAllUpper = raw === raw.toUpperCase();
      const isStandardTitle = firstChar === firstChar.toUpperCase() && restChars === restChars.toLowerCase();
      const isSpecialPrefix = /^(Mc[A-Z]|O'[A-Z]|D'[A-Z]|H'[A-Z])/i.test(sub);

      if (!isAllUpper && !isStandardTitle && !isSpecialPrefix) {
        return { 
          valid: false, 
          message: `Từ "${sub}" viết hoa không đúng quy tắc chính tả. Vui lòng viết đúng dạng chuẩn (Ví dụ: Nguyễn Văn An)!` 
        };
      }
    }
  }

  // 6. Chuẩn hoá họ tên về Title Case chuẩn mực
  const normalized = words.map(word => {
    if (word.includes("-")) {
      return word.split("-").map(sub => formatSubWord(sub)).join("-");
    }
    return formatSubWord(word);
  }).join(" ");

  return { valid: true, normalizedName: normalized };
}

function formatSubWord(w) {
  if (!w) return "";
  if (/^[a-zA-Z]['’]/i.test(w)) {
    const prefix = w.slice(0, 2);
    const rest = w.slice(2);
    return prefix.toUpperCase() + (rest ? rest.charAt(0).toUpperCase() + rest.slice(1).toLowerCase() : "");
  }
  if (/^mc[a-zA-Z]/i.test(w) && w.length > 3) {
    return "Mc" + w.charAt(2).toUpperCase() + w.slice(3).toLowerCase();
  }
  return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
}

// 2. Danh mục ngành đào tạo chính thức tại Đại học Quốc tế Hồng Bàng (HIU)
const HIU_MAJORS = [
  // Khối Sức Khỏe
  {
    name: "Y khoa",
    abbr: "YK",
    aliases: ["y khoa", "y da khoa", "y đa khoa", "bác sĩ đa khoa", "bac si da khoa", "bac si", "bác sĩ", "y", "yk", "ydk"],
    keywords: ["y khoa", "y"]
  },
  {
    name: "Răng Hàm Mặt",
    abbr: "RHM",
    aliases: ["răng hàm mặt", "rang ham mat", "răng - hàm - mặt", "rang - ham - mat", "rhm", "nha khoa", "bác sĩ răng hàm mặt", "bac si rang ham mat"],
    keywords: ["răng", "hàm", "mặt", "nha khoa", "rhm"]
  },
  {
    name: "Dược học",
    abbr: "DH",
    aliases: ["dược học", "duoc hoc", "dược", "duoc", "dược sĩ", "duoc si", "dược sĩ đại học", "dh", "ds"],
    keywords: ["dược", "duoc", "dh"]
  },
  {
    name: "Điều dưỡng",
    abbr: "ĐD",
    aliases: ["điều dưỡng", "dieu duong", "điều dưỡng đa khoa", "dd", "đd"],
    keywords: ["điều dưỡng", "dieu duong"]
  },
  {
    name: "Kỹ thuật Phục hồi chức năng",
    abbr: "PHCN",
    aliases: ["phục hồi chức năng", "phuc hoi chuc nang", "kỹ thuật phục hồi chức năng", "ky thuat phuc hoi chuc nang", "vật lý trị liệu", "vat ly tri lieu", "phcn", "vltl"],
    keywords: ["phục hồi chức năng", "phcn"]
  },
  {
    name: "Kỹ thuật Xét nghiệm y học",
    abbr: "XNYH",
    aliases: ["xét nghiệm y học", "xet nghiem y hoc", "kỹ thuật xét nghiệm y học", "ky thuat xet nghiem y hoc", "xét nghiệm", "xet nghiem", "xnyh", "ktxn", "xn"],
    keywords: ["xét nghiệm", "xet nghiem", "xnyh"]
  },
  {
    name: "Y học cổ truyền",
    abbr: "YHCT",
    aliases: ["y học cổ truyền", "y hoc co truyen", "yhct", "đông y", "dong y"],
    keywords: ["y học cổ truyền", "yhct"]
  },

  // Khối Kinh Tế - Quản Trị
  {
    name: "Quản trị kinh doanh",
    abbr: "QTKD",
    aliases: ["quản trị kinh doanh", "quan tri kinh doanh", "qtkd", "bba", "kinh doanh"],
    keywords: ["quản trị kinh doanh", "qtkd"]
  },
  {
    name: "Marketing",
    abbr: "MKT",
    aliases: ["marketing", "digital marketing", "tiếp thị", "tiep thi", "mkt", "mar"],
    keywords: ["marketing", "mkt"]
  },
  {
    name: "Logistics & Quản lý chuỗi cung ứng",
    abbr: "LOG",
    aliases: ["logistics", "logistics và quản lý chuỗi cung ứng", "logistics va quan ly chuoi cung ung", "chuỗi cung ứng", "chuoi cung ung", "log", "logistics & quản lý chuỗi cung ứng"],
    keywords: ["logistics", "chuỗi cung ứng"]
  },
  {
    name: "Tài chính - Ngân hàng",
    abbr: "TCNH",
    aliases: ["tài chính ngân hàng", "tai chinh ngan hang", "tài chính - ngân hàng", "tai chinh - ngan hang", "tài chính", "tai chinh", "ngân hàng", "ngan hang", "tcnh", "fintech", "công nghệ tài chính"],
    keywords: ["tài chính", "ngân hàng", "tcnh", "fintech"]
  },
  {
    name: "Thương mại điện tử",
    abbr: "TMĐT",
    aliases: ["thương mại điện tử", "thuong mai dien tu", "tmđt", "tmdt", "e-commerce", "ecommerce"],
    keywords: ["thương mại điện tử", "tmđt", "tmdt"]
  },
  {
    name: "Kế toán",
    abbr: "KT",
    aliases: ["kế toán", "ke toan", "kiểm toán", "kiem toan", "kế toán kiểm toán", "ke toan kiem toan"],
    keywords: ["kế toán", "kiểm toán"]
  },
  {
    name: "Quản trị khách sạn",
    abbr: "QTKS",
    aliases: ["quản trị khách sạn", "quan tri khach san", "khách sạn", "khach san", "qtks", "hospitality"],
    keywords: ["khách sạn", "qtks"]
  },
  {
    name: "Quản trị dịch vụ du lịch và lữ hành",
    abbr: "QTDL",
    aliases: ["quản trị du lịch", "quan tri du lich", "du lịch", "du lich", "lữ hành", "lu hanh", "qtdl"],
    keywords: ["du lịch", "lữ hành", "qtdl"]
  },

  // Khối Kỹ Thuật & Công Nghệ
  {
    name: "Công nghệ thông tin",
    abbr: "CNTT",
    aliases: ["công nghệ thông tin", "cong nghe thong tin", "cntt", "it", "tin học", "tin hoc", "khoa học máy tính", "kỹ thuật phần mềm"],
    keywords: ["công nghệ thông tin", "cntt", "it"]
  },
  {
    name: "Trí tuệ nhân tạo",
    abbr: "AI",
    aliases: ["trí tuệ nhân tạo", "tri tue nhan tao", "ai", "ttnt", "khoa học dữ liệu", "khoa hoc du lieu", "data science"],
    keywords: ["trí tuệ nhân tạo", "ai", "ttnt"]
  },
  {
    name: "Kỹ thuật Y sinh",
    abbr: "KTYS",
    aliases: ["kỹ thuật y sinh", "ky thuat y sinh", "y sinh", "y sinh tiên tiến", "ktys", "biomedical"],
    keywords: ["kỹ thuật y sinh", "y sinh", "ktys"]
  },
  {
    name: "Thiết kế đồ họa",
    abbr: "TKĐH",
    aliases: ["thiết kế đồ họa", "thiet ke do hoa", "đồ họa", "do hoa", "tkđh", "tkdh", "đồ họa kỹ thuật số", "graphic design"],
    keywords: ["thiết kế đồ họa", "đồ họa", "tkđh", "tkdh"]
  },
  {
    name: "Kỹ thuật Xây dựng",
    abbr: "KTXD",
    aliases: ["kỹ thuật xây dựng", "ky thuat xay dung", "xây dựng", "xay dung", "ktxd", "công trình"],
    keywords: ["xây dựng", "ktxd"]
  },
  {
    name: "Kiến trúc",
    abbr: "KT",
    aliases: ["kiến trúc", "kien truc", "kiến trúc sư", "kien truc su"],
    keywords: ["kiến trúc"]
  },
  {
    name: "Công nghệ kỹ thuật điện, điện tử",
    abbr: "ĐTVT",
    aliases: ["điện điện tử", "dien dien tu", "kỹ thuật điện", "ky thuat dien", "điện tử", "dien tu", "ktdt", "đtvt"],
    keywords: ["điện tử", "kỹ thuật điện"]
  },

  // Khối Ngôn Ngữ & Quốc Tế
  {
    name: "Ngôn ngữ Anh",
    abbr: "NNA",
    aliases: ["ngôn ngữ anh", "ngon ngu anh", "tiếng anh", "tieng anh", "anh văn", "anh van", "nna", "english"],
    keywords: ["ngôn ngữ anh", "tiếng anh", "nna"]
  },
  {
    name: "Ngôn ngữ Hàn Quốc",
    abbr: "NNHQ",
    aliases: ["ngôn ngữ hàn quốc", "ngon ngu han quoc", "ngôn ngữ hàn", "ngon ngu han", "tiếng hàn", "tieng han", "hàn quốc học", "han quoc hoc", "nnhq", "korean"],
    keywords: ["ngôn ngữ hàn", "tiếng hàn", "hàn quốc học", "nnhq"]
  },
  {
    name: "Ngôn ngữ Trung Quốc",
    abbr: "NNTQ",
    aliases: ["ngôn ngữ trung quốc", "ngon ngu trung quoc", "ngôn ngữ trung", "ngon ngu trung", "tiếng trung", "tieng trung", "trung quốc học", "trung quoc hoc", "nntq", "chinese"],
    keywords: ["ngôn ngữ trung", "tiếng trung", "trung quốc học", "nntq"]
  },
  {
    name: "Ngôn ngữ Nhật Bản",
    abbr: "NNNB",
    aliases: ["ngôn ngữ nhật bản", "ngon ngu nhat ban", "ngôn ngữ nhật", "ngon ngu nhat", "tiếng nhật", "tieng nhat", "nhật bản học", "nhat ban hoc", "nnnb", "japanese"],
    keywords: ["ngôn ngữ nhật", "tiếng nhật", "nhật bản học", "nnnb"]
  },

  // Khối Khoa học Xã hội & Luật
  {
    name: "Luật",
    abbr: "Luật",
    aliases: ["luật", "luat", "luật học", "luat hoc"],
    keywords: ["luật"]
  },
  {
    name: "Luật kinh tế",
    abbr: "LKT",
    aliases: ["luật kinh tế", "luat kinh te", "lkt"],
    keywords: ["luật kinh tế", "lkt"]
  },
  {
    name: "Quan hệ quốc tế",
    abbr: "QHQT",
    aliases: ["quan hệ quốc tế", "quan he quoc te", "qhqt", "ngoại giao", "ngoai giao"],
    keywords: ["quan hệ quốc tế", "qhqt"]
  },
  {
    name: "Tâm lý học",
    abbr: "TLH",
    aliases: ["tâm lý học", "tam ly hoc", "tâm lý", "tam ly", "tlh"],
    keywords: ["tâm lý học", "tâm lý", "tlh"]
  },
  {
    name: "Truyền thông đa phương tiện",
    abbr: "TTĐPT",
    aliases: ["truyền thông đa phương tiện", "truyen thong da phuong tien", "truyền thông", "truyen thong", "ttđpt", "ttdpt"],
    keywords: ["truyền thông đa phương tiện", "truyền thông", "ttđpt"]
  },
  {
    name: "Quản lý thể dục thể thao",
    abbr: "TDTT",
    aliases: ["quản lý thể dục thể thao", "quan ly the duc the thao", "thể dục thể thao", "the duc the thao", "tdtt"],
    keywords: ["thể dục thể thao", "tdtt"]
  }
];

function removeVietnameseTones(str) {
  if (!str) return "";
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

function damerauLevenshteinDistance(s1, s2) {
  s1 = s1.toLowerCase();
  s2 = s2.toLowerCase();
  const m = s1.length;
  const n = s2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && s1[i - 1] === s2[j - 2] && s1[i - 2] === s2[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

function parseMajorAndClass(input) {
  if (!input || !input.trim()) {
    return { valid: false, message: "Vui lòng nhập thông tin Ngành và Lớp học (Ví dụ: YHCT - KY26QĐV-YC4)." };
  }

  let raw = input.trim().replace(/\s+/g, " ");
  let cleaned = raw.replace(/^ngành\s+/i, "").replace(/^nganh\s+/i, "");

  let majorPart = "";
  let classPart = "";

  const spacedSepMatch = cleaned.match(/^(.+?)(?:\s+[-/|_]\s+|\s*[/,|]\s*)(.+)$/);
  if (spacedSepMatch) {
    majorPart = spacedSepMatch[1].trim();
    classPart = spacedSepMatch[2].trim();
  } else if (/[-]/.test(cleaned)) {
    const firstDashIdx = cleaned.indexOf("-");
    majorPart = cleaned.substring(0, firstDashIdx).trim();
    classPart = cleaned.substring(firstDashIdx + 1).trim();
  } else if (/\s+(lớp|lop|khoá|khoa|k)\s+/i.test(cleaned)) {
    const splitMatch = cleaned.split(/\s+(?:lớp|lop|khoá|khoa|k)\s+/i);
    majorPart = splitMatch[0].trim();
    classPart = splitMatch.slice(1).join(" ").trim();
  } else {
    const tokens = cleaned.split(" ");
    if (tokens.length >= 2) {
      const lastToken = tokens[tokens.length - 1];
      if (/^[0-9]{2}[A-Za-z0-9]+$/i.test(lastToken) || /^[A-Za-z]{2,6}[0-9]{2,4}/i.test(lastToken) || /KY[0-9]{2}/i.test(lastToken)) {
        classPart = lastToken;
        majorPart = tokens.slice(0, tokens.length - 1).join(" ");
      } else {
        majorPart = cleaned;
      }
    } else {
      majorPart = cleaned;
    }
  }

  if (majorPart && classPart) {
    const isPart2Major = HIU_MAJORS.some(m => 
      m.name.toLowerCase() === classPart.toLowerCase() || 
      m.abbr.toLowerCase() === classPart.toLowerCase() ||
      m.aliases.some(a => a.toLowerCase() === classPart.toLowerCase())
    );
    const isPart1Major = HIU_MAJORS.some(m => 
      m.name.toLowerCase() === majorPart.toLowerCase() || 
      m.abbr.toLowerCase() === majorPart.toLowerCase() ||
      m.aliases.some(a => a.toLowerCase() === majorPart.toLowerCase())
    );
    if (isPart2Major && !isPart1Major) {
      const temp = majorPart;
      majorPart = classPart;
      classPart = temp;
    }
  }

  return { majorPart: majorPart.trim(), classPart: classPart.trim(), original: raw };
}

function validateHIUMajorClass(inputMajorClass) {
  const parsed = parseMajorAndClass(inputMajorClass);
  if (!parsed.valid && parsed.message) {
    return parsed;
  }

  const { majorPart, classPart } = parsed;

  if (!majorPart) {
    return {
      valid: false,
      message: `Bạn chưa nhập Tên ngành học. Vui lòng ghi cả Tên ngành và Lớp (Ví dụ: YHCT - ${classPart || 'KY26QĐV-YC4'}).`
    };
  }

  if (!classPart) {
    return {
      valid: false,
      message: `Bạn chưa nhập Lớp học. Vui lòng ghi cả Ngành và Lớp theo định dạng: [Ngành] - [Lớp] (Ví dụ: ${majorPart} - KY26QĐV-YC4).`
    };
  }

  const cleanMajor = majorPart.toLowerCase().replace(/^(ngành|nganh|khoa)\s+/i, "").trim();
  const unaccentedMajor = removeVietnameseTones(cleanMajor);

  for (const m of HIU_MAJORS) {
    const isNameMatch = cleanMajor === m.name.toLowerCase();
    const isAbbrMatch = cleanMajor === m.abbr.toLowerCase();
    const isAliasMatch = m.aliases.some(a => cleanMajor === a.toLowerCase());

    if (isNameMatch || isAbbrMatch || isAliasMatch) {
      const displayMajor = isAbbrMatch ? m.abbr : m.name;
      return {
        valid: true,
        major: m.name,
        abbr: m.abbr,
        classCode: classPart.toUpperCase(),
        normalized: `${displayMajor} - ${classPart.toUpperCase()}`
      };
    }
  }

  for (const m of HIU_MAJORS) {
    const unaccentedName = removeVietnameseTones(m.name);
    const unaccentedAliases = m.aliases.map(a => removeVietnameseTones(a));

    if (unaccentedMajor === unaccentedName || unaccentedAliases.includes(unaccentedMajor)) {
      return {
        valid: false,
        message: `Tên ngành "${majorPart}" chưa có dấu tiếng Việt đầy đủ. Có phải bạn muốn ghi ngành "${m.name}" (${m.abbr}) không? Vui lòng nhập đúng tiếng Việt có dấu!`
      };
    }
  }

  let bestMatch = null;
  let highestSim = 0;
  let lowestDist = 999;

  for (const m of HIU_MAJORS) {
    const candidates = [
      { text: m.abbr.toLowerCase(), isAbbr: true, isMain: true },
      { text: m.name.toLowerCase(), isAbbr: false, isMain: true },
      ...m.aliases.map(a => ({ text: a.toLowerCase(), isAbbr: a.length <= 4, isMain: false }))
    ];

    for (const cand of candidates) {
      const dist = damerauLevenshteinDistance(cleanMajor, cand.text);
      const maxLen = Math.max(cleanMajor.length, cand.text.length);
      let sim = 1 - (dist / maxLen);

      if (cand.isMain && cand.isAbbr && cleanMajor.length === cand.text.length) {
        sim += 0.08;
      }

      if (sim > highestSim) {
        highestSim = sim;
        lowestDist = dist;
        bestMatch = m;
      }

      const unaccentedCand = removeVietnameseTones(cand.text);
      const distUnaccented = damerauLevenshteinDistance(unaccentedMajor, unaccentedCand);
      let simUnaccented = 1 - (distUnaccented / Math.max(unaccentedMajor.length, unaccentedCand.length));

      if (cand.isMain && cand.isAbbr && unaccentedMajor.length === unaccentedCand.length) {
        simUnaccented += 0.08;
      }

      if (simUnaccented > highestSim) {
        highestSim = simUnaccented;
        lowestDist = distUnaccented;
        bestMatch = m;
      }
    }
  }

  const isShortAbbrTypo = cleanMajor.length <= 5 && lowestDist <= 2 && bestMatch;
  const isNameTypo = highestSim >= 0.60 && bestMatch;

  if (isShortAbbrTypo || isNameTypo) {
    return {
      valid: false,
      message: `Tên ngành "${majorPart}" bị ghi sai chính tả. Có phải bạn muốn ghi ngành "${bestMatch.name}" (${bestMatch.abbr}) không? Vui lòng kiểm tra và sửa lại!`
    };
  }

  return {
    valid: false,
    message: `Tên ngành "${majorPart}" không chính xác hoặc không nằm trong danh mục ngành đào tạo của Trường ĐH Quốc tế Hồng Bàng (HIU). Vui lòng nhập đúng tên ngành (Ví dụ: CNTT, Dược học, Y khoa, Quản trị kinh doanh, Marketing, Răng Hàm Mặt...)!`
  };
}

function showTicketFormError(msg, focusEl) {
  const alertEl = document.getElementById('ticketFormErrorAlert');
  if (alertEl) {
    alertEl.textContent = msg;
    alertEl.style.display = 'block';
    alertEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    alert(msg);
  }
  if (focusEl) {
    focusEl.focus();
  }
}

// ==============================================================
// XỬ LÝ GỬI BIỂU MẪU TẠO PHIẾU TIẾP NHẬN HỖ TRỢ
// ==============================================================
window.handleTicketSubmit = async function(e) {
  e.preventDefault();

  const alertEl = document.getElementById('ticketFormErrorAlert');
  if (alertEl) {
    alertEl.textContent = '';
    alertEl.style.display = 'none';
  }

  const fullNameInput = document.getElementById('ticketFullName');
  const studentIdInput = document.getElementById('ticketStudentId');
  const majorClassInput = document.getElementById('ticketMajorClass');
  const studentEmailInput = document.getElementById('ticketStudentEmail');
  const personalEmailInput = document.getElementById('ticketPersonalEmail');
  const phoneInput = document.getElementById('ticketPhone');
  const categoryInput = document.getElementById('ticketCategory');
  const descInput = document.getElementById('ticketDescription');

  const fullName = fullNameInput ? fullNameInput.value.trim() : '';
  const studentId = studentIdInput ? studentIdInput.value.trim() : '';
  const majorClass = majorClassInput ? majorClassInput.value.trim() : '';
  const studentEmail = studentEmailInput ? studentEmailInput.value.trim() : '';
  const personalEmail = personalEmailInput ? personalEmailInput.value.trim() : '';
  const phone = phoneInput ? phoneInput.value.trim() : '';
  const category = categoryInput ? categoryInput.value : 'Hỗ trợ CNTT';
  const desc = descInput ? descInput.value.trim() : '';

  // 1. Validate Họ & Tên (Hỗ trợ cả tên người Việt và tên người nước ngoài)
  const nameValidation = validateFullName(fullName);
  if (!nameValidation.valid) {
    showTicketFormError(nameValidation.message, fullNameInput);
    return;
  }
  const verifiedFullName = nameValidation.normalizedName;
  if (fullNameInput) fullNameInput.value = verifiedFullName;

  // 2. Validate MSSV (bắt buộc nhập đủ 10 chữ số)
  const mssvRegex = /^\d{10}$/;
  if (!mssvRegex.test(studentId)) {
    showTicketFormError("Mã số sinh viên (MSSV) bắt buộc phải nhập đủ 10 chữ số (Ví dụ: 2211004567).", studentIdInput);
    return;
  }

  // 3. Validate Ngành - Lớp (Kiểm tra lỗi khi ghi sai tên ngành)
  const majorValidation = validateHIUMajorClass(majorClass);
  if (!majorValidation.valid) {
    showTicketFormError(majorValidation.message, majorClassInput);
    return;
  }
  const verifiedMajorClass = majorValidation.normalized || majorClass;
  if (majorClassInput) majorClassInput.value = verifiedMajorClass;

  // 4. Validate Email sinh viên
  if (/[A-Z]/.test(studentEmail)) {
    showTicketFormError("Email sinh viên không được viết hoa. Vui lòng nhập toàn bộ bằng chữ thường (Ví dụ: 2211004567@student.hiu.vn).", studentEmailInput);
    return;
  }

  const vnDiacriticsPattern = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ]/i;
  const nonAsciiPattern = /[^\x00-\x7F]/;
  if (vnDiacriticsPattern.test(studentEmail) || nonAsciiPattern.test(studentEmail)) {
    showTicketFormError("Email sinh viên không được ghi dấu tiếng Việt. Vui lòng nhập địa chỉ email không dấu (Ví dụ: 2211004567@student.hiu.vn).", studentEmailInput);
    return;
  }

  const studentEmailParts = studentEmail.split("@");
  if (studentEmailParts.length !== 2 || !studentEmailParts[0].trim()) {
    showTicketFormError("Email sinh viên không hợp lệ. Vui lòng nhập đúng định dạng có @student.hiu.vn (Ví dụ: 2211004567@student.hiu.vn).", studentEmailInput);
    return;
  }
  if (!/^[a-z0-9._-]+$/.test(studentEmailParts[0])) {
    showTicketFormError("Email sinh viên chứa ký tự không hợp lệ. Vui lòng nhập đúng định dạng (Ví dụ: 2211004567@student.hiu.vn).", studentEmailInput);
    return;
  }
  const studentDomain = studentEmailParts[1].toLowerCase().trim();
  if (studentDomain !== "student.hiu.vn" && studentDomain !== "hiu.vn") {
    showTicketFormError("Email sinh viên bắt buộc phải nhập đúng những chữ sau @ là student.hiu.vn (Ví dụ: 2211004567@student.hiu.vn).", studentEmailInput);
    return;
  }

  // 5. Validate Email nhận thông tin (Không được viết hoa, không dấu, đúng tên miền cá nhân)
  if (/[A-Z]/.test(personalEmail)) {
    showTicketFormError("Email nhận thông tin không được viết hoa. Vui lòng nhập toàn bộ bằng chữ thường (Ví dụ: abc@gmail.com).", personalEmailInput);
    return;
  }

  if (vnDiacriticsPattern.test(personalEmail) || nonAsciiPattern.test(personalEmail)) {
    showTicketFormError("Email nhận thông tin không được ghi dấu tiếng Việt. Vui lòng nhập địa chỉ email không dấu (Ví dụ: nguyenvanan@gmail.com).", personalEmailInput);
    return;
  }

  const personalEmailParts = personalEmail.split("@");
  if (personalEmailParts.length !== 2 || !personalEmailParts[0].trim()) {
    showTicketFormError("Email nhận thông tin không hợp lệ. Vui lòng nhập đúng định dạng email (Ví dụ: abc@gmail.com).", personalEmailInput);
    return;
  }
  if (!/^[a-z0-9._%+-]+$/.test(personalEmailParts[0])) {
    showTicketFormError("Email nhận thông tin chứa ký tự không hợp lệ. Vui lòng nhập đúng định dạng (Ví dụ: abc@gmail.com).", personalEmailInput);
    return;
  }
  const personalDomain = personalEmailParts[1].toLowerCase().trim();
  const validDomainRegex = /^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
  if (!validDomainRegex.test(personalDomain)) {
    showTicketFormError("Email nhận thông tin bắt buộc phải nhập đúng tên miền sau @ (Ví dụ: @gmail.com, @outlook.com).", personalEmailInput);
    return;
  }

  // Không cho phép nhập email sinh viên trường vào ô Email nhận tin cá nhân
  if (personalDomain === "student.hiu.vn" || personalDomain === "hiu.vn" || personalDomain.endsWith(".hiu.vn")) {
    showTicketFormError("Email nhận tin phải là email cá nhân (như @gmail.com, @outlook.com...), không được nhập lại email trường (@student.hiu.vn)!", personalEmailInput);
    return;
  }

  // Kiểm tra phát hiện các lỗi sai chính tả phổ biến ở tên miền email
  const typoDomains = [
    "gamil.com", "gmial.com", "gmai.com", "gmaill.com", "gmeil.com", "gmal.com",
    "gamil.vn", "gmial.vn", "gmai.vn", "gmaill.vn", "gmil.com", "gnail.com",
    "hotmial.com", "hotmai.com", "outlok.com", "outloo.com"
  ];
  if (typoDomains.includes(personalDomain)) {
    let correctSuggest = "gmail.com";
    if (personalDomain.startsWith("hot")) correctSuggest = "hotmail.com";
    if (personalDomain.startsWith("out")) correctSuggest = "outlook.com";
    showTicketFormError(`Tên miền email "@${personalDomain}" bị sai chính tả (phải là @${correctSuggest}). Vui lòng kiểm tra và nhập lại chính xác!`, personalEmailInput);
    return;
  }
  if (/^g(am|mi|ma|em)[a-z]*\.(com|vn)$/i.test(personalDomain) && personalDomain !== "gmail.com" && personalDomain !== "gmail.vn") {
    showTicketFormError(`Tên miền email "@${personalDomain}" không đúng định dạng chuẩn (@gmail.com). Vui lòng nhập lại chính xác!`, personalEmailInput);
    return;
  }

  // 6. Validate Số điện thoại VN
  const phoneRegex = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;
  if (!phoneRegex.test(phone.replace(/\s+/g, ""))) {
    showTicketFormError("Số điện thoại không hợp lệ (Cần gồm 10 chữ số, VD: 0938692015).", phoneInput);
    return;
  }

  // Tách media thành danh sách ảnh và video
  const images = ticketAttachedMedia.filter(f => f.type === 'image');
  const videos = ticketAttachedMedia.filter(f => f.type === 'video');

  // Sinh mã phiếu ngẫu nhiên dạng HIU-IT-XXXXXX
  const ticketId = 'HIU-IT-' + Math.floor(100000 + Math.random() * 900000);
  const now = new Date();
  const createdAt = now.toLocaleDateString('vi-VN') + ' ' + now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

  const newTicket = {
    ticketId: ticketId,
    fullName: verifiedFullName,
    studentId: studentId,
    majorClass: verifiedMajorClass,
    studentEmail: studentEmail,
    personalEmail: personalEmail,
    phone: phone,
    issueType: category,
    issueLabel: category,
    question: desc,
    hasImage: images.length > 0,
    imageName: images.length === 1 ? images[0].name : (images.length > 1 ? `${images.length} hình ảnh` : ''),
    imageUrl: images.length > 0 ? images[0].dataUrl : '',
    images: images,
    hasVideo: videos.length > 0,
    videoName: videos.length === 1 ? videos[0].name : (videos.length > 1 ? `${videos.length} video` : ''),
    videoUrl: videos.length > 0 ? videos[0].dataUrl : '',
    videos: videos,
    status: 'Đã tiếp nhận',
    createdAt: createdAt,
    department: 'Phòng Công nghệ thông tin HIU'
  };

  // 1. Lưu trữ tạm phiếu vào bộ nhớ phiên HIUDatabase (sessionStorage - tự xóa khi đóng tab)
  try {
    if (window.HIUDatabase) {
      await window.HIUDatabase.recordTicket(newTicket);
      console.log(`[HIUDatabase] Đã ghi nhận phiếu #${ticketId} thành công.`);
    }
  } catch (err) {
    console.warn("Lỗi lưu CSDL HIUDatabase:", err);
  }

  // 2. Tự động đồng bộ sang Google Sheets thời gian thực
  syncTicketToGoogleSheets(newTicket, "create");

  // 3. Đóng modal tạo phiếu và reset dữ liệu form
  window.closeTicketModal();
  document.getElementById('itTicketForm').reset();
  window.clearTicketAttachedMedia();

  // 4. Mở chatbox (nếu chưa mở) và đưa thẻ biên nhận vào trong chat
  window.openChat();

  // Nếu người dùng chưa chọn vai trò, tự động đặt vai trò dựa theo MSSV / mã CB
  if (!userRole) {
    window.setUserRole('student');
  }

  // Append tin nhắn người dùng yêu cầu lập phiếu
  appendUserMessage(`Tôi muốn tạo phiếu hỗ trợ kỹ thuật: ${category}`);

  // Append phản hồi của Bot đính kèm thẻ phiếu tiếp nhận
  const botReply = `
    <p>✅ <strong>ĐÃ TIẾP NHẬN PHIẾU YÊU CẦU HỖ TRỢ KỸ THUẬT!</strong></p>
    <p>Chào bạn <strong>${escapeHTML(fullName)}</strong>, bộ phận IT Helpdesk đã ghi nhận thông tin sự cố của bạn. Dưới đây là biên nhận phiếu tiếp nhận hỗ trợ chính thức:</p>
    ${renderTicketCardHTML(newTicket)}
    <p style="margin-top: 8px; font-size: 0.82rem; color: #475569;">
      <i class="fa-solid fa-clock"></i> <em>Lưu ý: Kết quả xử lý sự cố sẽ được phản hồi qua cổng thông tin hoặc email của bạn trong vòng 06 giờ làm việc.</em>
    </p>
  `;
  appendBotMessage(botReply);

  // Thông báo toast / alert nhẹ
  alert(`✅ ĐÃ TIẾP NHẬN PHIẾU HỖ TRỢ #${ticketId} THÀNH CÔNG!

• Người gửi: ${fullName} (${studentId})
• Vấn đề: ${category}
• Phiếu đã được tiếp nhận và đồng bộ vào hệ thống.

Biên nhận phiếu đã được gửi ngay trong khung chat của bạn!`);
};

// ==============================================================
// HUỶ PHIẾU TIẾP NHẬN HỖ TRỢ (CANCEL TICKET)
// ==============================================================
window.cancelSupportTicket = async function(ticketId) {
  if (!confirm(`Bạn có chắc chắn muốn huỷ phiếu tiếp nhận hỗ trợ #${ticketId} này không?`)) {
    return;
  }

  // 1. Cập nhật trạng thái trong Cơ sở dữ liệu
  try {
    if (window.HIUDatabase) {
      await window.HIUDatabase.updateTicketStatus(ticketId, 'Đã huỷ');
    }
  } catch (err) {
    console.warn("Lỗi cập nhật CSDL khi huỷ phiếu:", err);
  }

  // 2. Cập nhật thẻ phiếu trên giao diện chat
  const footerEl = document.getElementById(`ticket-footer-${ticketId}`);
  if (footerEl) {
    footerEl.classList.add("is-cancelled");
    footerEl.style.justifyContent = "center";
    footerEl.innerHTML = `
      <span class="ticket-cancelled-pill">
        <i class="fa-solid fa-ban"></i> Đã huỷ phiếu
      </span>
    `;
  }

  // 3. Đồng bộ trạng thái đã huỷ sang Google Sheets
  syncTicketToGoogleSheets({ ticketId: ticketId, status: "Đã huỷ" }, "cancel");

  // 4. Thông báo trong khung chat
  appendBotMessage(`ℹ️ Phiếu tiếp nhận hỗ trợ <strong>#${ticketId}</strong> đã được huỷ thành công theo yêu cầu của bạn.`);
};

// ==============================================================
// ĐỒNG BỘ GOOGLE SHEETS / APPS SCRIPT WEBHOOK
// ==============================================================
const GOOGLE_SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbybq7JY_WPVCm8XOpsnuDjNZ4obSclhVEmilTKd2GlBUEdesGGdOCgzu4A0kmNerZSW/exec";

async function syncTicketToGoogleSheets(ticket, action = "create") {
  if (!GOOGLE_SHEETS_WEBHOOK_URL) return;

  try {
    const payload = {
      action: action,
      ticketId: ticket.ticketId || "",
      createdAt: ticket.createdAt || new Date().toLocaleString("vi-VN"),
      status: ticket.status || (action === "cancel" ? "Đã huỷ" : "Đã tiếp nhận"),
      fullName: ticket.fullName || "",
      studentId: ticket.studentId || "",
      majorClass: ticket.majorClass || "",
      studentEmail: ticket.studentEmail || "",
      personalEmail: ticket.personalEmail || "",
      phone: ticket.phone || "",
      issueLabel: ticket.issueLabel || ticket.issueType || "",
      question: ticket.question || "",
      hasImage: !!(ticket.hasImage || (ticket.images && ticket.images.length > 0)),
      images: ticket.images || (ticket.imageUrl ? [ticket.imageUrl] : []),
      hasVideo: !!(ticket.hasVideo || (ticket.videos && ticket.videos.length > 0)),
      videos: ticket.videos || (ticket.videoUrl ? [ticket.videoUrl] : []),
      department: ticket.department || "Phòng Công nghệ thông tin HIU"
    };

    fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      cache: "no-cache",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).then(() => {
      console.log(`[GoogleSheetsSync] Đã đồng bộ phiếu #${ticket.ticketId} (${action}) sang Google Sheets.`);
    }).catch(err => {
      console.warn(`[GoogleSheetsSync] Lỗi gửi Google Sheets:`, err);
    });
  } catch (e) {
    console.warn("[GoogleSheetsSync] Ngoại lệ khi đồng bộ:", e);
  }
}


  // 6. KHỞI TẠO TỔNG THỂ WIDGET
  function initWidget() {
    ensureExternalAssets();
    ensureWidgetDOM();
    if (typeof initTicketInputListeners === 'function') {
      initTicketInputListeners();
    }
    if (typeof initAIChatbot === 'function') {
      initAIChatbot();
    }

    // Hỗ trợ đóng Modal khi nhấn phím ESC hoặc bấm ra ngoài nền mờ
    const ticketModal = document.getElementById('ticketModal');
    if (ticketModal) {
      ticketModal.addEventListener('click', function(e) {
        if (e.target === ticketModal) {
          window.closeTicketModal();
        }
      });
    }
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        if (ticketModal && ticketModal.classList.contains('active')) {
          window.closeTicketModal();
        }
        const lightbox = document.getElementById('imageLightbox');
        if (lightbox && lightbox.style.display !== 'none') {
          window.closeMediaLightbox();
        }
      }
    });
  }

  // Chạy khi DOM sẵn sàng
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget);
  } else {
    initWidget();
  }

  // 7. PUBLIC API CHO TRANG WEB CHỦ (HOST PAGE) TƯƠNG TÁC
  window.HIUChatbox = {
    open: function() {
      if (typeof window.openChat === 'function') {
        window.openChat();
      }
    },
    close: function() {
      if (typeof window.closeChat === 'function') {
        window.closeChat();
      }
    },
    toggle: function() {
      if (typeof window.toggleChatWindow === 'function') {
        window.toggleChatWindow();
      }
    },
    openTicket: function() {
      if (typeof window.openTicketForm === 'function') {
        window.openTicketForm();
      }
    },
    closeTicket: function() {
      if (typeof window.closeTicketModal === 'function') {
        window.closeTicketModal();
      }
    },
    setRole: function(role) {
      if (typeof window.setUserRole === 'function') {
        window.setUserRole(role);
      }
    },
    sendMessage: function(text) {
      const input = document.getElementById('chatInput');
      const form = document.getElementById('chatForm');
      if (input && form) {
        input.value = text;
        form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      }
    },
    isReady: true,
    version: '2.0.0'
  };

})(window, document);
