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
      invalidatesTags: ["Feed", "Practice", "Adoptions", "Audit"],
    }),
  }),
});

export const {
  useGetFeedQuery,
  useGetPracticeByIdQuery,
  useGetMyPracticesQuery,
  useSubmitPracticeMutation,
  useAdoptPracticeMutation,
} = practiceApi;
