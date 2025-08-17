import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const TodoApi = createApi({
	reducerPath: 'pokemonApi',
	baseQuery: fetchBaseQuery({ baseUrl: 'http://37.27.29.18:8001/' }),
	tagTypes: ['Todo', 'TodoById'],
	endpoints: build => ({
		GetTodo: build.query({
			query: () => `api/to-dos`,
			providesTags: ['Todo'],
		}),
    deleteTodo: build.mutation({
      query: (id) => ({
        url: `api/to-dos?id=${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Todo']
    }),
    checkTodo: build.mutation({
      query: (id) =>({
        url: `/completed?id=${id}`,
        method: 'PUT',
        body: {id}
      }),
      invalidatesTags: ['Todo']
    }),
    getTodoById: build.query({
      query: (id) => `api/to-dos/${id}`,
      providesTags: ['TodoById']
    }),
    deleteImage: build.mutation({
      query: (id) => ({
        url: `api/to-dos/images/${id}`,
        method: 'DELETE',
      }), 
      invalidatesTags: ['TodoById']
    }),
    addImage: build.mutation({
      query: ({id, newImage}) => ({
        url: `api/to-dos/${id}/images`,
        method: 'POST',
        body: newImage
      }),
      invalidatesTags: ['TodoById']
    }),
    addTodo: build.mutation({
      query: (newUser) => ({
        url: `api/to-dos`,
        method: 'POST',
        body: newUser
      }),
      invalidatesTags: ['Todo']
    }),
    editTodo: build.mutation({
      query: (edited) => ({
        url: `api/to-dos`,
        method: 'PUT',
        body: edited,
      }),
      invalidatesTags: ['Todo']
    })
	}),
})

export const { useGetTodoQuery, useDeleteTodoMutation, useCheckTodoMutation, useGetTodoByIdQuery, useDeleteImageMutation, useAddImageMutation, useAddTodoMutation, useEditTodoMutation } = TodoApi
