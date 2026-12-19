import React, { useEffect, useState } from 'react';

let toastTimeout;

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(onClose, 3000);
    return () => clearTimeout(toastTimeout);
  }, [message]);

  if (!message) return null;
  return <div className="toast">{message}</div>;
}
