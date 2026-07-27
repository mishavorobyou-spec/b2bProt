@import "tailwindcss";

:root {
  --brand-primary: #1677ff;
  --sidebar-bg: #172232;
  --surface: #ffffff;
  --surface-muted: #f5f5f5;
  --surface-soft: #fafafa;
  --text: #1f1f20;
  --text-secondary: #666f7a;
  --border: #d9d9d9;
}

* {
  box-sizing: border-box;
}

html,
body {
  min-width: 1280px;
  min-height: 100%;
  margin: 0;
  background: var(--surface);
  color: var(--text);
  font-family: Inter, Arial, sans-serif;
}

button,
input,
textarea {
  font: inherit;
}

#b2badmin-root {
  min-height: 100vh;
}

.b2b-shell {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  min-height: 100vh;
  background: var(--surface);
}

.sidebar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  height: 100vh;
  flex-direction: column;
  overflow: hidden;
  background: var(--sidebar-bg);
  color: #fff;
}

.sidebar-header {
  display: flex;
  width: 100%;
  height: 56px;
  flex: 0 0 56px;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-bottom: 1px solid rgb(255 255 255 / 8%);
}

.brand {
  display: flex;
  align-items: center;
  height: 32px;
}

.brand-logo {
  display: block;
  width: 184px;
  height: 25px;
  object-fit: contain;
}

.sidebar-collapse.ant-btn,
.menu-search.ant-btn,
.logout-button.ant-btn {
  display: inline-flex;
  padding: 0;
  align-items: center;
  justify-content: center;
  border: 0;
  color: rgb(255 255 255 / 45%);
  background: transparent;
}

.sidebar-collapse.ant-btn,
.logout-button.ant-btn {
  width: 32px;
  min-width: 32px;
  height: 32px;
}

.sidebar-collapse.ant-btn:hover,
.menu-search.ant-btn:hover,
.logout-button.ant-btn:hover {
  color: #fff;
  background: rgb(255 255 255 / 8%);
}

.sidebar-menu {
  position: relative;
  display: flex;
  min-height: 0;
  flex: 1 1 auto;
  flex-direction: column;
  padding: 12px 16px 0;
  overflow-y: auto;
  scrollbar-width: none;
}

.sidebar-menu::-webkit-scrollbar {
  display: none;
}

.menu-heading {
  display: flex;
  width: 100%;
  height: 32px;
  flex: 0 0 32px;
  align-items: center;
  justify-content: space-between;
}

.menu-heading strong {
  overflow: hidden;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.menu-search.ant-btn {
  width: 24px;
  min-width: 24px;
  height: 24px;
  border-radius: 4px;
}

.menu-search.ant-btn .anticon {
  font-size: 14px;
}

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  border: 0;
  color: rgb(255 255 255 / 65%);
  background: transparent;
  cursor: pointer;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 32px;
  max-width: 228px;
  height: 32px;
  flex: 0 0 32px;
  padding: 0 8px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  text-align: left;
}

.nav-item > .anticon {
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
  font-size: 14px;
}

.nav-item span:not(.anticon) {
  overflow: hidden;
  flex: 1 1 auto;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav-item .nav-chevron {
  width: 12px;
  height: 12px;
  flex-basis: 12px;
  font-size: 12px;
}

.nav-item:hover {
  color: #fff;
  background: rgb(255 255 255 / 8%);
}

.nav-item.active {
  color: #fff;
  background: rgb(255 255 255 / 12%);
  font-weight: 400;
}

.sidebar-footer {
  width: 100%;
  flex: 0 0 auto;
  margin-top: auto;
  border-top: 1px solid rgb(255 255 255 / 12%);
}

.profile-row {
  display: flex;
  gap: 4px;
  align-items: center;
  min-height: 72px;
  padding: 13px 16px 16px;
}

.profile-row .ant-avatar {
  flex: 0 0 32px;
  color: #fff;
  background: rgb(255 255 255 / 25%);
}

.profile-copy {
  display: flex;
  min-width: 0;
  flex: 1 1 auto;
  flex-direction: column;
  justify-content: center;
}

.profile-copy strong {
  overflow: hidden;
  color: rgb(255 255 255 / 45%);
  font-size: 12px;
  font-weight: 600;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.profile-copy span {
  overflow: hidden;
  color: rgb(255 255 255 / 45%);
  font-size: 10px;
  line-height: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.profile-actions {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 8px;
}

.language-button {
  display: flex;
  height: 32px;
  padding: 0;
  align-items: center;
  gap: 8px;
  border: 0;
  color: rgb(255 255 255 / 45%);
  background: transparent;
  cursor: pointer;
}

.language-button:hover {
  color: #fff;
}

.language-flag {
  display: grid;
  width: 16px;
  height: 16px;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  font-size: 16px;
  line-height: 16px;
}

.language-button .anticon {
  width: 12px;
  height: 12px;
  font-size: 12px;
}

.logout-button.ant-btn {
  border-radius: 6px;
}

.main-surface {
  min-width: 0;
  padding: 24px;
}

.page-card,
.profile-page {
  min-height: calc(100vh - 48px);
  background: var(--surface);
}

.page-card {
  padding: 0;
}

.page-header,
.profile-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.page-header h1,
.profile-title h1 {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  line-height: 36px;
  letter-spacing: -0.01em;
}

.manual-button.ant-btn,
.back-button.ant-btn,
.copy-button.ant-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.manual-button.ant-btn,
.back-button.ant-btn {
  width: 32px;
  min-width: 32px;
  height: 32px;
}

.content-panel {
  margin-top: 24px;
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
}

.controls-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.account-search {
  width: 280px;
}

.account-search .ant-input {
  font-variant-numeric: tabular-nums;
}

.embedded-search {
  display: grid;
  width: 22px;
  height: 22px;
  padding: 0;
  place-items: center;
  border: 0;
  color: #8c8c8c;
  background: transparent;
  cursor: pointer;
}

.embedded-search:hover {
  color: var(--brand-primary);
}

.repository-switch {
  display: grid !important;
  width: 540px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.repository-switch .ant-radio-button-wrapper {
  text-align: center;
}

.result-panel {
  display: grid;
  min-height: 260px;
  margin-top: 16px;
  padding: 24px;
  place-items: center;
  border-radius: 8px;
  background: var(--surface-muted);
}

.state-center {
  display: flex;
  max-width: 620px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.state-center .ant-empty {
  margin: 0 0 4px;
}

.state-center .ant-empty-image {
  height: 64px;
}

.start-state {
  gap: 24px;
}

.state-illustration {
  display: block;
  width: 80px;
  height: 80px;
  object-fit: contain;
}

.eligible-state,
.code-state {
  width: 100%;
  height: 244px;
  max-width: none;
}

.eligible-content,
.code-state-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.eligible-content {
  gap: 24px;
}

.code-state-content {
  gap: 12px;
}

.result-panel-action {
  padding: 8px;
}

.error-state {
  gap: 24px;
}

.error-state-image {
  display: block;
  width: 77px;
  height: 80px;
  object-fit: contain;
}

.error-state-copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.state-copy h2,
.code-state h2,
.log-empty h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.state-copy p {
  margin: 8px 0 0;
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 20px;
}

.code-state p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 20px;
}

.log-empty p {
  margin: 4px 0 0;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 22px;
}

.error-state-copy p {
  margin: 0;
  font-size: 12px;
  line-height: 20px;
}

.state-caption {
  margin-top: 14px;
  color: var(--text-secondary);
  font-size: 14px;
}

.wide-action {
  width: 280px;
  margin-top: 16px;
}

.panel-action {
  flex: 0 0 auto;
  margin-top: 0;
}

.confirmation-code-input {
  width: 180px;
}

.code-error {
  min-height: 20px;
  color: #ff4d4f;
  font-size: 12px;
  line-height: 20px;
}

.profile-title {
  margin-bottom: 24px;
}

.profile-summary {
  display: grid;
  grid-template-columns: 1fr 1fr 0.9fr 0.9fr 1fr 1.4fr auto;
  gap: 24px;
  align-items: center;
  padding: 16px;
  border-radius: 8px;
  background: var(--surface-soft);
}

.profile-metric {
  min-width: 0;
}

.profile-metric > span {
  display: block;
  overflow: hidden;
  color: #8c8c8c;
  font-size: 12px;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.profile-metric > div {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 4px;
}

.profile-metric strong {
  overflow: hidden;
  font-size: 13px;
  font-weight: 400;
  line-height: 22px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.copy-button.ant-btn {
  width: 24px;
  min-width: 24px;
  height: 24px;
  color: #8c8c8c;
}

.profile-tabs {
  margin-top: 20px;
}

.profile-tabs > .ant-tabs-nav {
  margin-bottom: 16px;
}

.profile-tabs > .ant-tabs-nav::before {
  border-bottom: 0;
}

.balance-grid,
.general-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 24px;
}

.settings-block {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-soft);
}

.block-header {
  display: flex;
  min-height: 48px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.balance-grid .block-header {
  border-bottom: 0;
}

.balance-grid .settings-block {
  display: flex;
  height: 282px;
  flex-direction: column;
  border: 0;
  background: var(--surface-soft);
}

.balance-grid .block-header {
  min-height: 40px;
  padding: 16px 16px 0;
}

.balance-grid .block-body {
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  padding: 16px;
}

.balance-grid .promotion-block .block-header {
  position: relative;
  min-height: 57px;
  padding: 16px 16px 17px;
}

.balance-grid .promotion-block .block-header::after {
  position: absolute;
  right: 16px;
  bottom: 0;
  left: 16px;
  height: 1px;
  background: #f0f0f0;
  content: "";
}

.block-title {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
}

.block-header h2,
.templates-toolbar h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.block-body {
  padding: 16px;
}

.account-strip {
  display: grid;
  height: 146px;
  grid-auto-columns: 246px;
  grid-auto-flow: column;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 0;
}

.account-strip.single {
  height: 102px;
  grid-auto-columns: 246px;
  overflow: hidden;
}

.bonus-strip {
  grid-auto-columns: 246px;
}

.account-card {
  display: flex;
  width: 100%;
  height: 102px;
  min-height: 102px;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  background: #fff;
  cursor: pointer;
  text-align: left;
  transition:
    border-color 0.2s,
    box-shadow 0.2s,
    background-color 0.2s;
}

.account-card:not(:disabled):hover {
  border-color: #4096ff;
}

.account-card:not(:disabled):focus-visible {
  outline: 0;
  border-color: #1677ff;
  box-shadow: 0 0 0 2px rgb(5 145 255 / 10%);
}

.account-card.selected {
  border-color: #1677ff;
  box-shadow: none;
}

.account-card.static {
  cursor: default;
}

.account-card.static:hover {
  border-color: var(--border);
}

.account-card.disabled {
  color: #bfbfbf;
  background: #f5f5f5;
  cursor: not-allowed;
}

.account-card-title {
  display: flex;
  min-height: 40px;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 18px;
}

.account-card-value {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-top: 2px;
}

.account-card-value strong {
  font-size: 18px;
  font-weight: 600;
  line-height: 26px;
}

.account-card-value span {
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 18px;
}

.account-card.disabled .account-card-title,
.account-card.disabled .account-card-value span {
  color: #bfbfbf;
}

.lock-icon,
.info-icon {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  color: #8c8c8c;
}

.field-label {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  margin-bottom: 6px;
  font-size: 13px;
  line-height: 22px;
}

.balance-grid .field-label {
  margin-top: 2px;
  margin-bottom: 8px;
}

.promo-account-block .field-label,
.bonus-block .field-label {
  margin-top: auto;
}

.amount-row {
  display: grid;
  grid-template-columns: minmax(120px, 1fr) auto auto;
  gap: 8px;
}

.amount-input {
  width: 100%;
}

.promotion-row {
  grid-template-columns: minmax(120px, 1fr) auto;
}

.promotion-row .ant-input-number,
.promotion-row .ant-input {
  width: 100%;
}

.promotion-ticket-tag {
  margin-inline-end: 0;
}

.test-balance .bonus-block {
  grid-column: 1 / -1;
}

.test-balance .bonus-strip {
  grid-auto-columns: 246px;
}

.promotion-ticket-form {
  margin-top: auto;
}

.promotion-block .field-label {
  margin-top: 0;
}

.promotion-found {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  padding: 10px 12px;
  border-radius: 6px;
  color: #135200;
  background: #f6ffed;
  font-size: 13px;
}

.promotion-found .ant-btn {
  margin-left: auto;
}

.general-grid {
  grid-template-columns: 1fr 1fr;
  align-items: stretch;
}

.general-grid .settings-block {
  height: 100%;
  background: #fff;
}

.general-grid .block-header {
  position: relative;
  min-height: 53px;
  padding: 16px 16px 13px;
  border-bottom: 0;
}

.general-grid .block-header::after {
  position: absolute;
  right: 16px;
  bottom: 0;
  left: 16px;
  height: 1px;
  background: #f0f0f0;
  content: "";
}

.general-grid .block-body {
  padding: 12px 16px 16px;
}

.regular-general {
  grid-template-areas:
    "personal account"
    "software contacts"
    "trips social";
}

.regular-general .personal-block {
  grid-area: personal;
}

.regular-general .account-settings-block {
  grid-area: account;
}

.regular-general .software-block {
  grid-area: software;
}

.regular-general .contacts-block {
  grid-area: contacts;
  grid-column: auto;
}

.regular-general .trips-block {
  grid-area: trips;
}

.regular-general .social-block {
  grid-area: social;
}

.payment-general,
.test-regular-general {
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-template-areas:
    "personal personal personal personal personal personal account account account account account account"
    "trips trips trips social social social contacts contacts contacts contacts contacts contacts";
}

.payment-general .personal-block,
.test-regular-general .personal-block {
  grid-area: personal;
}

.payment-general .account-settings-block,
.test-regular-general .account-settings-block {
  grid-area: account;
}

.payment-general .trips-block,
.test-regular-general .trips-block {
  grid-area: trips;
}

.payment-general .social-block,
.test-regular-general .social-block {
  grid-area: social;
}

.payment-general .contacts-block,
.test-regular-general .contacts-block {
  grid-area: contacts;
}

.test-payment-general {
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    "personal account"
    "personal contacts"
    "trips social";
}

.test-payment-general .personal-block {
  grid-area: personal;
}

.test-payment-general .account-settings-block {
  grid-area: account;
}

.test-payment-general .contacts-block {
  grid-area: contacts;
}

.test-payment-general .trips-block {
  grid-area: trips;
}

.test-payment-general .social-block {
  grid-area: social;
}

.personal-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 14px 8px;
}

.personal-grid .form-field {
  grid-column: span 3;
}

.personal-grid .form-field:nth-child(-n + 3) {
  grid-column: span 2;
}

.form-field {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
  color: var(--text);
  font-size: 13px;
  line-height: 20px;
}

.form-field > span b {
  color: #ff4d4f;
}

.form-field em {
  color: #8c8c8c;
  font-style: normal;
}

.form-field.full {
  grid-column: 1 / -1;
}

.switch-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.switch-list label {
  display: flex;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 13px;
}

.switch-list .disabled-row {
  color: #bfbfbf;
}

.switch-list .active-row {
  border-color: #1677ff;
}

.social-tags {
  min-height: 32px;
}

.muted {
  color: #8c8c8c;
  font-size: 13px;
}

.contacts-block {
  grid-column: 1 / -1;
}

.regular-general .contacts-block {
  height: 302px;
}

.main-payment-general .contacts-block,
.test-regular-general .contacts-block,
.test-payment-general .contacts-block {
  height: 237px;
}

.contact-fields {
  display: grid;
  grid-template-areas:
    "phone-field phone-actions"
    "phone-caption phone-caption"
    "email-field email-actions"
    "email-caption email-caption";
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0 8px;
}

.contact-fields .form-field {
  gap: 8px;
  font-size: 14px;
  line-height: 22px;
}

.contact-phone-field {
  grid-area: phone-field;
}

.contact-phone-actions {
  grid-area: phone-actions;
}

.contact-phone-caption {
  grid-area: phone-caption;
}

.contact-email-field {
  grid-area: email-field;
  margin-top: 24px;
}

.contact-email-actions {
  grid-area: email-actions;
  margin-top: 24px;
}

.contact-email-caption {
  grid-area: email-caption;
}

.contact-actions {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.contact-action-button {
  width: 150px;
}

.contact-delete-button {
  display: inline-flex;
  width: 32px;
  min-width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.contact-delete-button .anticon,
.contact-delete-button svg {
  display: block;
  width: 16px;
  height: 16px;
}

.contact-delete-button .anticon {
  transform: none;
}

.contact-delete-button:hover {
  border-color: #ff4d4f;
  color: #ff4d4f;
}

.contact-fields .form-caption {
  position: relative;
  min-height: 0;
  height: 0;
  font-size: 14px;
  line-height: 22px;
}

.contact-fields .form-caption > span {
  position: absolute;
  inset: 2px auto auto 0;
  white-space: nowrap;
}

.form-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  color: #ff4d4f;
  font-size: 12px;
  line-height: 20px;
}

.form-caption.static {
  position: static;
  margin-top: 4px;
}

.provider-select {
  width: 100%;
}

.software-mode-group {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
}

.software-option {
  display: flex;
  width: 100%;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--text);
  background: #fff;
  cursor: pointer;
  font-size: 14px;
  line-height: 22px;
  transition: border-color 0.2s;
}

.software-option:hover,
.software-option.selected {
  border-color: #1677ff;
}

.software-providers-option {
  flex-direction: column;
  align-items: stretch;
  padding: 8px 8px 24px;
  cursor: default;
}

.software-option-radio {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.software-provider-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #f0f0f0;
}

.software-provider-label {
  font-size: 14px;
  line-height: 22px;
}

.logs-toolbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.logs-toolbar > span {
  font-size: 13px;
}

.log-date {
  width: 266px;
}

.profile-tabs > .ant-tabs-nav .ant-tabs-extra-content {
  display: flex;
  align-items: center;
}

.logs-notice {
  margin-bottom: 16px;
}

.logs-table .ant-table {
  background: transparent;
}

.logs-table .ant-table-thead > tr > th {
  font-weight: 600;
}

.templates-view {
  padding-top: 8px;
}

.template-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.template-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border: 0;
  border-radius: 8px;
  background: #fff;
  box-shadow: inset 0 0 0 1px var(--border);
}

.template-row-header {
  display: flex;
  height: 24px;
  align-items: center;
  justify-content: space-between;
}

.template-toggle {
  display: inline-flex;
  height: 24px;
  min-width: 0;
  flex: 1;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  overflow: visible;
  padding: 0;
  border: 0;
  color: inherit;
  background: transparent;
  cursor: pointer;
  text-align: left;
}

.template-caret-shell {
  display: inline-flex;
  width: 12px;
  height: 12px;
  flex: 0 0 12px;
  align-items: center;
  justify-content: center;
  overflow: visible;
}

.template-caret {
  display: inline-flex;
  width: 12px;
  height: 12px;
  align-items: center;
  justify-content: center;
  overflow: visible;
  font-size: 12px;
  line-height: 1;
  transition: transform 0.2s;
}

.template-caret svg {
  display: block;
  width: 12px;
  height: 12px;
}

.template-caret.collapsed {
  transform: rotate(-90deg);
}

.template-toggle strong {
  display: block;
  overflow: hidden;
  color: var(--text);
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.template-row-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.template-action-button {
  display: inline-flex;
  width: 20px;
  min-width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
  overflow: visible;
  padding: 0;
  border: 0;
  color: rgb(0 0 0 / 45%);
  background: transparent;
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
}

.template-action-button .anticon,
.template-action-button svg {
  display: block;
  width: 20px;
  height: 20px;
}

.template-toggle:hover strong,
.template-action-button:hover {
  color: #1677ff;
}

.template-toggle:focus-visible,
.template-action-button:focus-visible {
  outline: 2px solid rgb(22 119 255 / 25%);
  outline-offset: 2px;
}

.template-divider {
  width: 100%;
  height: 1px;
  flex: 0 0 1px;
  background: #f0f0f0;
}

.template-row > p {
  margin: 0;
  padding: 0;
  font-size: 14px;
  line-height: 22px;
}
.modal-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 8px;
}

.template-modal-form {
  gap: 24px;
}

.required-field > span::before {
  margin-right: 4px;
  color: #ff4d4f;
  content: "*";
}

.modal-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-top: 8px;
}

.modal-actions .ant-btn {
  width: 100%;
}

.confirm-modal p {
  margin: 8px 0 24px;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 22px;
}

.guide-drawer .ant-drawer-header {
  min-height: 68px;
  padding: 16px 24px;
}

.guide-drawer .ant-drawer-title {
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.guide-search {
  width: 280px;
}

.guide-extra {
  display: flex;
  align-items: center;
  gap: 8px;
}

.guide-close.ant-btn {
  display: inline-flex;
  width: 32px;
  min-width: 32px;
  height: 32px;
  padding: 0;
  align-items: center;
  justify-content: center;
}

.guide-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.guide-card {
  min-height: 90px;
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 8px;
  outline: none;
  background: #fff;
}

.guide-card:focus-visible {
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 2px rgb(22 119 255 / 10%);
}

.guide-card strong {
  font-size: 14px;
  font-weight: 600;
  line-height: 22px;
}

.guide-card .guide-link {
  color: var(--brand-primary);
}

.guide-card p {
  margin: 8px 0 0;
  color: #8c8c8c;
  font-size: 13px;
  line-height: 20px;
}

.ant-notification {
  margin-right: 24px;
}

.scenario-helper {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 2;
  display: flex;
  width: 420px;
  flex-direction: column;
  gap: 16px;
  padding: 8px;
  overflow: hidden;
  border-radius: 8px;
  background: var(--surface-muted);
}

.scenario-helper-item {
  display: flex;
  height: 52px;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.scenario-description {
  margin: 0;
  width: 100%;
  color: rgb(0 0 0 / 45%);
  font-size: 10px;
  font-weight: 400;
  line-height: 12px;
}

.scenario-account-type {
  color: var(--brand-primary);
}

.scenario-copy {
  display: inline-flex;
  height: 22px;
  padding: 0;
  align-items: center;
  gap: 8px;
  border: 0;
  outline: none;
  color: rgb(0 0 0 / 45%);
  background: transparent;
  cursor: pointer;
}

.scenario-code {
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  transition: color 0.2s;
  white-space: nowrap;
}

.scenario-copy-icon.anticon {
  width: 16px;
  height: 16px;
  color: var(--brand-primary);
  font-size: 16px;
  transition: color 0.2s;
}

.scenario-copy:hover .scenario-code,
.scenario-copy:hover .scenario-copy-icon,
.scenario-copy:focus-visible .scenario-code,
.scenario-copy:focus-visible .scenario-copy-icon {
  color: #4096ff;
}

.scenario-copy:focus-visible {
  border-radius: 4px;
  box-shadow: 0 0 0 2px rgb(5 145 255 / 10%);
}

@media (max-width: 1440px) {
  .profile-summary {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .profile-summary > .ant-btn {
    justify-self: start;
  }

  .balance-grid {
    grid-template-columns: 1fr;
  }
}
