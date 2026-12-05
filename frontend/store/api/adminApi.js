import { baseApi } from './baseApi';

// Admin side endpoints
export const adminApi = baseApi.injectEndpoints({
  endpoints: b => ({
    getAdminPractices: b.query({
      query: (status = 'all') => `/admin/practices?status=${status}`,
      providesTags: ['AdminPractices'],
    }),
    reviewPractice: b.mutation({
      query: ({ id, ...body }) => ({ url: `/admin/practices/${id}/review`, method: 'PATCH', body }),
      invalidatesTags: ['AdminPractices', 'Feed', 'MyPractices', 'Audit'],
    }),
    getUsers: b.query({ query: () => '/admin/users', providesTags: ['Users'] }),
    createUser: b.mutation({
      query: body => ({ url: '/admin/users', method: 'POST', body }),
      invalidatesTags: ['Users', 'Audit'],
    }),
    updateUser: b.mutation({
      query: ({ id, ...body }) => ({ url: `/admin/users/${id}`, method: 'PATCH', body }),
      invalidatesTags: ['Users', 'Audit'],
    }),
    getAudit: b.query({ query: () => '/admin/audit', providesTags: ['Audit'] }),
  }),
});
export const {
  useGetAdminPracticesQuery, useReviewPracticeMutation,
  useGetUsersQuery, useCreateUserMutation, useUpdateUserMutation, useGetAuditQuery,
} = adminApi;
