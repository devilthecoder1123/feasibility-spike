// Reusable status message component

import React from 'react';

const StatusMessage = ({ message, type = 'info' }) => {
  if (!message) return null;

  const typeStyles = {
    info: { borderColor: 'var(--primary)', bg: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' },
    success: { borderColor: 'var(--success)', bg: 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)' },
    error: { borderColor: 'var(--danger)', bg: 'linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%)' },
    warning: { borderColor: '#ffc107', bg: 'linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%)' },
  };

  const style = typeStyles[type] || typeStyles.info;

  return (
    <div
      className="status"
      style={{
        background: style.bg,
        borderLeftColor: style.borderColor,
      }}
    >
      {message}
    </div>
  );
};

export default StatusMessage;
