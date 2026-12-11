import { baseApi } from "./baseApi";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    // ALL BEST PRACTICES
    getAdminPractices: b.query({
      query: ({ page = 1, limit = 10, status, category, search } = {}) => {
        const params = new URLSearchParams();

        params.set("page", String(page));
        params.set("limit", String(limit));

        if (status && status !== "all") {
          params.set("status", status);
        }

        if (category && category !== "all") {
          params.set("category", category);
        }

        if (search?.trim()) {
          params.set("search", search.trim());
        }

        return `/admin/practices?${params.toString()}`;
      },

      providesTags: ["AdminPractices"],
    }),

    // PENDING COUNT (sidebar badge)
    getPendingCount: b.query({
      query: () => "/admin/practices/pending-count",
      providesTags: ["AdminPractices"],
    }),

    // SINGLE PRACTICE DETAILS
    getAdminPracticeDetails: b.query({
      query: (id) => `/practices/${id}`,
      providesTags: (result, error, id) => [{ type: "Practice", id }],
    }),

    reviewPractice: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/admin/practices/${id}/review`,
        method: "PATCH",
        body,
      }),

      invalidatesTags: [
        "AdminPractices",
        "Feed",
        "Practice",
        "MyPractices",
        "History",
      ],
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

    getHistory: b.query({
      query: () => "/admin/history",
      providesTags: ["History"],
    }),
  }),
});

export const {
  useGetAdminPracticesQuery,
  useGetPendingCountQuery,
  useGetAdminPracticeDetailsQuery,
  useReviewPracticeMutation,
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetAdoptersQuery,
  useGetAdoptionsQuery,
  useGetHistoryQuery,
} = adminApi;
