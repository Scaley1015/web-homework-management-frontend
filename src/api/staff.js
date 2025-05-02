import axios from 'axios';

const API_URL = 'http://localhost:8082/api/staff';

export default {
  async getAllStaff(name = '') {
    const params = name ? { name } : {};
    const response = await axios.get(API_URL, { params });
    return response.data;
  },
  
  async createStaff(formData) {
    const response = await axios.post(API_URL, formData, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  },
  
  async updateStaff(id, formData) {
    const response = await axios.put(`${API_URL}/${id}`, formData, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  },
  
  async deleteStaff(id) {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  },

  async batchDeleteStaff(ids) {
    const response = await axios.delete(`${API_URL}/batch`, {
      data: ids,
      headers: {
        'Content-Type': 'application/json'
      }
    })
    return response.data
  },
  
  async getStaffById(id) {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  }
}