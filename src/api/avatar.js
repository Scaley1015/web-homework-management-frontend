import axios from 'axios';

const API_URL = 'http://localhost:8082/api/staff';

export default {
  async getAllStaff(name = '') {
    const params = name ? { name } : {};
    const response = await axios.get(API_URL, { params });
    return response.data;
  },
  
  async createStaff(formData) {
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
  },

  async uploadAvatar(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await axios.post(`${API_URL}/avatar/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        timeout: 15000
      });
      return response.data;
    } catch (error) {
      console.error('头像上传失败:', error);
      throw new Error(error.response?.data?.message || '头像上传失败');
    }
  },
  
  async deleteAvatar(avatarUrl) {
    try {
      const response = await axios.post(`${API_URL}/avatar/delete`, { avatarUrl }, {
        headers: {
          
        }
      });
      return response.data;
    } catch (error) {
      console.error('头像删除失败:', error);
      throw new Error(error.response?.data?.message || '头像删除失败');
    }
  }
}