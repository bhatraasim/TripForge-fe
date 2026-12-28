import axios from 'axios';
import { PlannerInput, TripPlanResponse } from '@/types/travel';

export const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 290000,
});

export async function planTrip(input: PlannerInput): Promise<TripPlanResponse> {
  const messageParts = [
    `Plan a trip from ${input.origin} to ${input.destination}`,
    `Dates: ${input.startDate} to ${input.endDate}`,
    `Travelers: ${input.travelers}`,
    input.preferences && input.preferences.length > 0
      ? `Preferences: ${input.preferences.join(', ')}`
      : '',
    input.budgetUSD ? `Budget: $${input.budgetUSD}` : '',
    input.prompt ? `Details: ${input.prompt}` : '',
  ].filter(Boolean);

  const message = messageParts.join('. ');

  try {
    const response = await apiClient.post<TripPlanResponse>('/api/plan', {
      message,
    });
    return response.data;
  } catch (error: any) {
    const detail = error?.response?.data?.detail;
    const errMessage = error?.response?.data?.error;
    const statusText = error?.response?.status ? `(HTTP ${error.response.status})` : '';

    const cleanErrorMessage =
      detail || errMessage
        ? `Backend Error ${statusText}: ${errMessage || ''} ${detail ? `- ${detail}` : ''}`.trim()
        : error?.message || 'Pipeline failed to process request.';

    throw new Error(cleanErrorMessage);
  }
}
