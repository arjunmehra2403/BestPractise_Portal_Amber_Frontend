export const formatDate = d => new Date(d).toLocaleDateString('en-IN', { dateStyle: 'medium' });
export const formatDateTime = d => new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
export const todayISO = () => new Date().toISOString().slice(0, 10);

// RTK Query error -> readable message
export function getErrorMessage(err) {
  if (!err) return 'Something went wrong';
  if (err.status === 'FETCH_ERROR') return 'Server not reachable. Check your internet connection.';
  if (err.status === 'PARSING_ERROR') return 'Unexpected server response.';
  return err.data?.message || err.message || 'Something went wrong';
}
