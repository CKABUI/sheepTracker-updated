* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: #f7fbf6;
  color: #1f2d1f;
  line-height: 1.6;
}

.app-header {
  background: linear-gradient(135deg, #14532d, #3f6212);
  color: white;
  padding: 28px 6%;
  text-align: center;
}

.app-header h1 {
  margin: 0;
  font-size: 34px;
}

.app-header p {
  margin: 6px 0 0;
  color: #dcfce7;
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  background: #ffffff;
  padding: 14px;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 4px 14px rgba(0,0,0,0.08);
}

.tab-btn {
  border: none;
  background: #dcfce7;
  color: #14532d;
  padding: 10px 14px;
  border-radius: 999px;
  cursor: pointer;
  font-weight: bold;
}

.tab-btn.active,
.tab-btn:hover {
  background: #15803d;
  color: white;
}

.container {
  width: 92%;
  max-width: 1200px;
  margin: 30px auto;
}

.view {
  display: none;
}

.view.active {
  display: block;
}

.section-title {
  margin-bottom: 18px;
}

.section-title h2 {
  margin-bottom: 4px;
  color: #14532d;
}

.card {
  background: white;
  padding: 22px;
  border-radius: 16px;
  margin-bottom: 22px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
}

.card-header {
  display: flex;
  gap: 12px;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.stat-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 22px;
}

.stat-card {
  background: #ecfdf5;
  border: 1px solid #bbf7d0;
  padding: 20px;
  border-radius: 14px;
  text-align: center;
}

.stat-num {
  display: block;
  font-size: 32px;
  color: #15803d;
  font-weight: bold;
}

.stat-label {
  font-weight: bold;
  color: #365314;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.form-grid .full {
  grid-column: 1 / -1;
}

label {
  font-weight: bold;
  color: #14532d;
}

input,
select,
textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #cbd5c0;
  border-radius: 10px;
  font-size: 15px;
  margin-top: 5px;
}

textarea {
  resize: vertical;
  min-height: 95px;
}

button {
  background: #15803d;
  color: white;
  border: none;
  padding: 11px 16px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
}

button:hover {
  background: #166534;
}

.secondary {
  background: #e5e7eb;
  color: #111827;
}

.secondary:hover {
  background: #d1d5db;
}

.danger {
  background: #dc2626;
}

.danger:hover {
  background: #991b1b;
}

.rust {
  background: #b45309;
}

.rust:hover {
  background: #92400e;
}

.row-btn {
  padding: 7px 10px;
  margin: 2px;
  font-size: 13px;
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;
}

th,
td {
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
  text-align: left;
}

th {
  background: #dcfce7;
  color: #14532d;
}

.empty-note {
  color: #64748b;
  font-style: italic;
}

.status-pill {
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: bold;
}

.status-Healthy {
  background: #dcfce7;
  color: #166534;
}

.status-Sick {
  background: #fee2e2;
  color: #991b1b;
}

.status-Ready-for-sale {
  background: #dbeafe;
  color: #1d4ed8;
}

.status-Sold {
  background: #e5e7eb;
  color: #374151;
}

.gauge-track {
  background: #e5e7eb;
  height: 20px;
  border-radius: 999px;
  overflow: hidden;
  margin: 10px 0;
}

.gauge-fill {
  background: linear-gradient(to right, #22c55e, #65a30d);
  height: 100%;
}

.gauge-caption {
  font-weight: bold;
  color: #14532d;
}

.inline-form {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 10px;
  margin: 16px 0;
}

.two-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.post-card,
.material-card,
.practice-card,
.market-card {
  background: #f8fafc;
  border-left: 6px solid #16a34a;
  padding: 18px;
  border-radius: 12px;
  margin: 15px 0;
}

.topic-badge {
  display: inline-block;
  background: #dcfce7;
  color: #166534;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: bold;
}

.meta {
  color: #64748b;
  font-size: 14px;
  font-weight: bold;
}

.comment-box {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  margin-top: 10px;
}

.comment-list {
  background: white;
  padding: 10px;
  margin-top: 10px;
  border-radius: 10px;
}

.current-user {
  background: #ecfccb;
  border-left: 6px solid #65a30d;
  padding: 12px;
  border-radius: 10px;
  font-weight: bold;
}

.form-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.modal {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  display: grid;
  place-items: center;
  z-index: 100;
}

.modal-box {
  background: white;
  border-radius: 16px;
  padding: 24px;
  width: min(420px, 90%);
}

footer {
  text-align: center;
  padding: 22px;
  background: #14532d;
  color: white;
  margin-top: 40px;
}

@media (max-width: 850px) {
  .stat-row,
  .form-grid,
  .two-grid,
  .inline-form {
    grid-template-columns: 1fr;
  }

  .tabs {
    justify-content: flex-start;
    overflow-x: auto;
  }
}