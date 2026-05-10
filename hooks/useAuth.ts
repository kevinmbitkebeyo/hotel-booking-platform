'use client'

import { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { authService } from '@/lib/api/auth'
import type { User, SignupRequest, SigninRequest } from '@/lib/types'

export function useAuth() {
  const queryClient = useQueryClient()
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  const { data: user, isLoading } = useQuery({
    queryKey: ['auth/profile'],
    queryFn: async () => {
      const token = authService.getStoredToken()
      if (!token) return null
      try {
        return await authService.getProfile()
      } catch {
        authService.logout()
        return null
      }
    },
    enabled: isHydrated,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const signupMutation = useMutation({
    mutationFn: (data: SignupRequest) => authService.signup(data),
    onSuccess: (data) => {
      queryClient.setQueryData(['auth/profile'], data.user)
    },
  })

  const signinMutation = useMutation({
    mutationFn: (data: SigninRequest) => authService.signin(data),
    onSuccess: (data) => {
      queryClient.setQueryData(['auth/profile'], data.user)
    },
  })

  const logout = useCallback(() => {
    authService.logout()
    queryClient.removeQueries({ queryKey: ['auth/profile'] })
    queryClient.removeQueries({ queryKey: ['bookings'] })
  }, [queryClient])

  const signup = useCallback(
    (data: SignupRequest) => signupMutation.mutateAsync(data),
    [signupMutation]
  )

  const signin = useCallback(
    (data: SigninRequest) => signinMutation.mutateAsync(data),
    [signinMutation]
  )

  return {
    user: user || null,
    isLoading: !isHydrated || isLoading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    signup,
    signin,
    logout,
    isSigningUp: signupMutation.isPending,
    isSigningIn: signinMutation.isPending,
    signupError: signupMutation.error,
    signinError: signinMutation.error,
  }
}
