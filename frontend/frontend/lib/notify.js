import toast from 'react-hot-toast';
import { getErrorMessage } from './utils';

/**
 * RTK mutation ko run karta hai + toast dikhata hai.
 * Success par result return karta hai, error par null.
 *   const ok = await run(adopt(payload), 'Practice accepted');
 */
export async function run(mutationPromise, successMessage) {
  try {
    const result = await mutationPromise.unwrap();
    if (successMessage) toast.success(successMessage);
    return result ?? true;
  } catch (err) {
    toast.error(getErrorMessage(err));
    return null;
  }
}
