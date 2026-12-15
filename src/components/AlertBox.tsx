import type { ReactNode } from 'react';

interface AlertBoxProps {
  children: ReactNode;
  type?: 'success' | 'warning' | 'danger' | 'info';
  onClose?: () => void;
}

export default function AlertBox({ children, type = 'warning', onClose }: AlertBoxProps) {
  return (
    <div className={`alert alert-${type} ${onClose ? 'alert-dismissible' : ''} fade show`} role="alert">
      {children}
      {onClose && <button type="button" className="btn-close" aria-label="Close alert" onClick={onClose} />}
    </div>
  );
}
