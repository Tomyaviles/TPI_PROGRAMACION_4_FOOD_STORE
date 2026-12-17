import {axiosInstance} from '../../../shared/api/axiosInstance'
import type { RegisterPayload, UserPublic } from '../types/auth.types'


export async function registerUser(payload:RegisterPayload): Promise<UserPublic> {
    const {data} = await axiosInstance.post<UserPublic>('/auth/register', payload)
    return data;
}