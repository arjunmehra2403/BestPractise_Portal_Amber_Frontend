import { baseApi } from './baseApi';

export const authApi = baseApi.injectEndpoints({
  endpoints: b => ({
    getMe: b.query({ query: () => '/auth/me', providesTags: ['Me'] }),
    login: b.mutation({
      query: body => ({ url: '/auth/login', method: 'POST', body }),
      invalidatesTags: ['Me'],
    }),
    logout: b.mutation({ query: () => ({ url: '/auth/logout', method: 'POST' }) }),
  }),
});
export const { useGetMeQuery, useLoginMutation, useLogoutMutation } = authApi;
