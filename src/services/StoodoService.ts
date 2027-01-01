import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { HYDRATE } from 'next-redux-wrapper'
import {IPosts} from "@/types/IPosts"
import authFetchBase from "./authFetchBase";
import {IPost, IImage, ITopic, UserPostInteraction, PostStat} from "@/types/IPost";
import {IUser} from "@/types/IUser";

export interface UserResponse {
    access_token: string
}

export interface LoginRequest {
    email: string,
    password: string,
    saveSession: boolean
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    saveSession: boolean
}

export interface CreatePostRequest {
    title: string,
    image: string,
    content: string,
    topicId: string
}

export interface GetPostsParams {
    /*page: number;*/
    search?: string;
}

export const stoodoAPI = createApi({
    reducerPath: 'stoodoAPI',
    baseQuery: authFetchBase,
    tagTypes: ['Posts', 'Like'],
    extractRehydrationInfo(action, { reducerPath }) {
        if (action.type === HYDRATE) {
            return action.payload[reducerPath]
        }
    },
    endpoints: (build) => ({
        getPosts: build.query<IPosts, GetPostsParams>({
            query: ({ search }) => ({
                url: 'post/posts',
                params: search?.trim()
                    ? { search: search?.trim() }
                    : {},
            }),
            providesTags: ['Posts'],
        }),
        getTopics: build.query<ITopic[], void>({
            query:() => `topic/topics`
        }),
        getListNotPublished: build.query<IPosts, number>({
            query: page => `post/list_not_published?page=${page}&size=10`
        }),
        getUserPostInteraction: build.query<UserPostInteraction, string> ({
            query: id => `post/user_interaction_by_post/${id}`,
            providesTags: (result, error, id) => [{type: 'Like', id}],
        }),
        /*getPostContentById: build.query<PostContentResponse, string>({
            query: id=>`post/get_content_by_post_id/${id}`
        }),*/
        getPostStatById: build.query<PostStat, string>({
            query: id=>`post/post_stat/${id}`,
            providesTags: (result, error, id) => [{type: 'Like', id}],
        }),
        getPostBySlug: build.query<IPost, string | string[] | undefined>({
            query: slug => `post/post_by_slug/${slug}`
        }),
        getAuthUser: build.query<IUser, any>({
            query: () => `auth/user_info`
        }),
        register: build.mutation<UserResponse, RegisterRequest>({
            query: (credentials) => ({
                url: 'auth/register',
                method: 'POST',
                body: credentials,
            }),
        }),
        login: build.mutation<UserResponse, LoginRequest>({
            query: (credentials) => ({
                url: 'auth/login',
                method: 'POST',
                body: credentials,
            }),
        }),
        createPost: build.mutation<any, CreatePostRequest>({
            query:(credentials) => ({
                url: 'post/create',
                method: 'POST',
                body: credentials,
            }),
            invalidatesTags: ['Posts']
        }),
        uploadImage: build.mutation<IImage, FormData> ({
            query: (credentials) => ({
                url: 'image/upload',
                method: 'POST',
                body: credentials,
            })
        }),
        likePost: build.mutation<UserPostInteraction, {id:string, isLiked:boolean}> ({
            query: ({id, isLiked}) => ({
                url: `post/like_post/${id}?isLiked=${isLiked}`,
                method: 'POST',
            }),
            invalidatesTags: (result, error, {id}) => [{type: 'Like', id}],
        }),
        deletePost: build.mutation<void, string> ({
            query: (id) => ({
                url: `post/delete_post/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Posts']
        }),
        protected: build.mutation<{ message: string }, void>({
            query: () => 'protected',
        }),
    }),
});

export const { useGetPostsQuery, useGetListNotPublishedQuery,
    useGetUserPostInteractionQuery, useGetTopicsQuery,
    useGetPostStatByIdQuery, useGetPostBySlugQuery, useLoginMutation, useRegisterMutation,
    useProtectedMutation, useCreatePostMutation,
    useUploadImageMutation, useLikePostMutation,  useGetAuthUserQuery, useDeletePostMutation,
    util: { getRunningQueriesThunk }} = stoodoAPI;

//export for SSR
export const { getPostBySlug } = stoodoAPI.endpoints;

