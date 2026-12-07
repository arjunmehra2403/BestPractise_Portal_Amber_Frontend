import { baseApi } from "./baseApi";

// Admin side endpoints
export const adminApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getAdminPractices: b.query({
      query: (status = "all") => `/admin/practices?status=${status}`,
      providesTags: ["AdminPractices"],
    }),

    reviewPractice: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/admin/practices/${id}/review`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["AdminPractices", "Feed", "Practice", "MyPractices"],
    }),

    getUsers: b.query({
      query: () => "/admin/users",
      providesTags: ["Users"],
    }),

    createUser: b.mutation({
      query: (body) => ({
        url: "/admin/users",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Users"],
    }),

    updateUser: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/admin/users/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Users"],
    }),

    // DELETE USER
    deleteUser: b.mutation({
      query: (id) => ({
        url: `/admin/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users", "AdminPractices", "Practice", "MyPractices"],
    }),

    getAdopters: b.query({
      query: () => "/admin/adopters",
      providesTags: ["Adoptions"],
    }),

    getAdoptions: b.query({
      query: ({ page = 1, user, plant, practice }) => {
        const params = new URLSearchParams({
          page: String(page),
          limit: "20",
        });

        if (user) params.set("user", user);
        if (plant) params.set("plant", plant);
        if (practice) params.set("practice", practice);

        return `/admin/adoptions?${params}`;
      },
      providesTags: ["Adoptions"],
    }),

    // PERMANENT HISTORY
    getHistory: b.query({
      query: () => "/admin/history",
      providesTags: ["History"],
    }),
  }),
});

export const {
  useGetAdminPracticesQuery,
  useReviewPracticeMutation,
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetAdoptersQuery,
  useGetAdoptionsQuery,
  useGetHistoryQuery,
} = adminApi;
