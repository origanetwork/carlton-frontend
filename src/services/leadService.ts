import api from '@/lib/axios';

export const createLead = async (leadData: { fullname: string; phone: string; email: string }) => {
  const { data } = await api.post('/lead', leadData);
  return data;
};
