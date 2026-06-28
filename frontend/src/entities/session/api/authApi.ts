import { apiClient, normalizeApiError } from 'shared/api/client'

export type LoginResponse = {
  access_token: string
  token_type: string
}

export async function loginAdmin(
  username: string,
  password: string,
): Promise<LoginResponse> {
  const body = new URLSearchParams({
    username,
    password,
  })

  try {
    const response = await apiClient.post<LoginResponse>('/auth/login', body, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-Skip-Auth': 'true',
      },
    })

    return response.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}
