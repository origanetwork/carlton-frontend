import api from '@/lib/axios';

export const getEnrolledCourses = async () => {
    const { data } = await api.get('/user/course/enrolled');
    return data.data; // Array of courses
};

export const getAllCourses = async () => {
    const { data } = await api.get('/user/course');
    return data.data; // { all_courses, enrolled_courses, available_courses }
};

export const getCourseDetails = async (id: string) => {
    const { data } = await api.get(`/user/course/${id}`);
    return data.data;
};

export const getSubjectDetails = async (id: string) => {
    const { data } = await api.get(`/user/course/subject/${id}`);
    return data.data;
};

export const getTopicDetails = async (id: string) => {
    const { data } = await api.get(`/user/course/topic/${id}`);
    return data.data;
};
