import { eventsApi } from '@/utils/api';

export const getEvents = async () => {
  try {
    const response = await eventsApi.get('/event');
    return response.data;
  } catch (error) {
    console.error('Error fetching events:', error);
    throw error;
  }
};

export const getEventById = async (id: string) => {
  try {
    const response = await eventsApi.get(`/event/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching event with id ${id}:`, error);
    throw error;
  }
};
