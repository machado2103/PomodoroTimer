import Service from '@ember/service';

const BASE_URL = 'http://localhost:8000/api';

export default class ApiService extends Service {

  async saveSession(type, durationMinutes) {
    const response = await fetch(`${BASE_URL}/sessions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type,
        duration_minutes: durationMinutes,
      }),
    });
    return response.json();
  }

  async getStats() {
    const response = await fetch(`${BASE_URL}/stats`);
    return response.json();
  }

}