import Spinner from './Spinner';
import { getErrorMessage } from '@/lib/utils';

/**
 * Loading / Error / Empty states ek jagah handle karta hai.
 * <QueryState query={result} isEmpty={!data?.length} emptyText="Nothing here">...</QueryState>
 */
export default function QueryState({ query, isEmpty, emptyText = 'Nothing to show.', children }) {
  if (query.isLoading) return <Spinner />;
  if (query.isError) {
    return (
      <div className="card p-8 text-center">
        <p className="mb-4 text-rose-600">{getErrorMessage(query.error)}</p>
        <button className="btn-ghost" onClick={query.refetch}>Try again</button>
      </div>
    );
  }
  if (isEmpty) return <p className="card p-10 text-center text-slate-500">{emptyText}</p>;
  return children;
}
