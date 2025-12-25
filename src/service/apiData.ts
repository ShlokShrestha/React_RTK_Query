import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "products",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  endpoints: (builder) => ({
    getAllProducts: builder.query({
      query: () => "/products",
    }),
    getSingleProducts: builder.query({
      query: (id) => `/products/${id}`,
    }),
    addewProduct: builder.mutation({
      query: (product) => ({
        url: "/product/add",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: product,
      }),
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetSingleProductsQuery,
  useAddewProductMutation,
} = productApi;
