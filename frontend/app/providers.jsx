'use client';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from '@/store';

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      {children}
      <Toaster position="top-right" toastOptions={{
        style: { background: '#ffffff', color: '#1e293b', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(15,23,42,.08)' },
      }} />
    </Provider>
  );
}
