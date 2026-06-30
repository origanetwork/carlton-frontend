import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api from '../lib/axios';
import { useRouter } from 'next/navigation';

export const authApi = {
  login: async (credentials: any) => {
    // Backend expects { userName, password } but frontend has identifier/password
    const payload = {
      userName: credentials.identifier,
      password: credentials.password
    };
    const { data } = await api.post('/user/login', payload);
    return data;
  },
  
/*
  requestOtp: async (identifier: string) => {
    const isEmail = identifier.includes('@');
    const payload = isEmail ? { email: identifier } : { mobile_number: identifier };
    const { data } = await api.post('/user/login', payload);
    return data;
  },

  verifyOtp: async (payload: { identifier: string; otp: string }) => {
    const isEmail = payload.identifier.includes('@');
    const apiPayload = isEmail 
      ? { email: payload.identifier, otp: payload.otp } 
      : { mobile_number: payload.identifier, otp: payload.otp };
    const { data } = await api.post('/user/verify-otp', apiPayload);
    return data;
  },
  */
  
  updateProfile: async (profileData: any) => {
    const { data } = await api.post('/user/profile', profileData);
    return data;
  },
  changePassword: async (payload: { email: string; new_password: string }) => {
    const { data } = await api.post('/user/change-password', payload);
    return data;
  }
};

export const getUserProfile = async () => {
  return await api.get('/user/profile');
};

export const useLogin = (onUnverified?: () => void) => {
  const router = useRouter();
  
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      if (data?.data?.token) {
        localStorage.setItem('token', data.data.token);
        if (data?.data?.user) {
           localStorage.setItem('user', JSON.stringify(data.data.user));
        }
        toast.success('Successfully logged in!');
        router.push('/dashboard');
      }
    },
    onError: (error: any) => {
      const msg = error.response?.data?.message;
      if (msg === 'Please login with email/mobile to verify!') {
        toast.error('Account not verified. Please verify using your email.');
        if (onUnverified) onUnverified();
      } else {
        toast.error(msg || 'Login failed. Please check your credentials.');
      }
    }
  });
};

/*
export const useRequestOtp = (onSuccessCb?: () => void) => {
  return useMutation({
    mutationFn: authApi.requestOtp,
    onSuccess: () => {
      toast.success('OTP sent successfully. Please check your email.');
      if (onSuccessCb) onSuccessCb();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to send OTP.');
    }
  });
};

export const useVerifyOtp = () => {
  const router = useRouter();
  return useMutation({
    mutationFn: authApi.verifyOtp,
    onSuccess: (data) => {
      if (data?.data?.token) {
        localStorage.setItem('token', data.data.token);
        if (data?.data?.user) {
           localStorage.setItem('user', JSON.stringify(data.data.user));
        }
        toast.success('Successfully verified and logged in!');
        router.push('/dashboard');
      }
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Invalid or expired OTP.');
    }
  });
};
*/

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authApi.updateProfile,
    onSuccess: (data: any) => {
      if (data.success || data.message) {
        toast.success(data.message || 'Profile updated successfully');
        queryClient.invalidateQueries({ queryKey: ['userProfile'] });
      } else {
        toast.error(data.message || 'Failed to update profile');
      }
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Error updating profile');
    }
  });
};

export const useChangePassword = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: (data: any) => {
      toast.success(data.message || 'Password changed successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Error changing password');
    }
  });
};
