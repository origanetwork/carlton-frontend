import api from '@/lib/axios';

export interface ContactLeadData {
    fullName: string;
    email: string;
    phone?: string;
    message: string;
}

export const submitContactLead = async (data: ContactLeadData) => {
    const response = await api.post('/contact-lead', data);
    return response.data;
};
