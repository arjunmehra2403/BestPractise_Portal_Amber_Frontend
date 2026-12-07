import { baseApi } from "./baseApi";

// User side endpoints
export const practiceApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    getFeed: b.query({
      query: ({ page = 1, limit = 10 } = {}) =>
        `/practices/feed?page=${page}&limit=${limit}`,
      providesTags: ["Feed"],
    }),

    getPracticeById: b.query({
      query: (id) => `/practices/${id}`,
      providesTags: (result, error, id) => [{ type: "Practice", id }],
    }),

    getMyPractices: b.query({
      query: () => "/practices/mine",
      providesTags: ["MyPractices"],
    }),

    // Logged-in user ki approved practices (server-side pagination + filters)
    getMyApprovedPractices: b.query({
      query: ({ page = 1, limit = 9, category, q } = {}) => ({
        url: "/practices/mine/approved",
        params: {
          page,
          limit,
          ...(category && { category }),
          ...(q && { q }),
        },
      }),
      // Har item ka alag tag + list ka tag: precise invalidation
      providesTags: (result) => [
        { type: "MyPractices", id: "APPROVED_LIST" },
        ...(result?.items ?? []).map(({ _id }) => ({
          type: "MyPractices",
          id: _id,
        })),
      ],
      keepUnusedDataFor: 120, // page/filter par wapas aane par instant dikhe
    }),

    submitPractice: b.mutation({
      query: (formData) => ({
        url: "/practices",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["MyPractices", "AdminPractices"],
    }),

    adoptPractice: b.mutation({
      query: ({ id, ...body }) => ({
        url: `/practices/${id}/adopt`,
        method: "POST",
        body,
      }),
      invalidatesTags: [
        "Feed",
        "Practice",
        "MyPractices",
        "Adoptions",
        "Audit",
      ],
    }),

    getAdminHistory: b.query({
      query: ({ user, practice, eventType, page = 1, limit = 20 } = {}) => ({
        url: "/admin/history",
        method: "GET",
        params: {
          ...(user && { user }),
          ...(practice && { practice }),
          ...(eventType && { eventType }),
          page,
          limit,
        },
      }),
      providesTags: ["Audit"],
    }),
  }),
});

export const {
  useGetFeedQuery,
  useGetPracticeByIdQuery,
  useGetMyPracticesQuery,
  useGetMyApprovedPracticesQuery,
  useSubmitPracticeMutation,
  useAdoptPracticeMutation,
  useGetAdminHistoryQuery,
  usePrefetch, 
} = practiceApi;
