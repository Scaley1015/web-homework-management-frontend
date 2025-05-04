import axios from 'axios';

const API_URL = 'http://localhost:8082/api/department';

export default {
  async getAllDepartment(name = '') {
    const params = name ? { name } : {};
    const response = await axios.get(API_URL, { params });
    return response.data;
  },
  
  async createDepartment(formData) {
    console.log('发送的数据:', formData) // 添加这行
    try {
      const response = await axios.post(API_URL, formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      })
      return response.data
    } 
    catch (error) {
      console.error('请求详情:', error.config) // 添加详细错误日志
      throw new Error(error.response?.data?.message || '创建员工失败')
    }
  },
  
  async updateDepartment(id, formData) {
    const response = await axios.put(`${API_URL}/${id}`, formData, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  },
  
  async deleteDepartment(id) {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  },

  async batchDeleteDepartment(ids) {
    const response = await axios.delete(`${API_URL}/batch`, {
      data: ids,
      headers: {
        'Content-Type': 'application/json'
      }
    })
    return response.data
  },
  
  async getDepartmentById(id) {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  }
}