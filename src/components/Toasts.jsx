const icons = {
  success: 'fa-check-circle',
  info: 'fa-info-circle',
  warning: 'fa-exclamation-circle',
};

export default function Toasts({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          <i className={`fas ${icons[t.type] || icons.success}`}></i>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
