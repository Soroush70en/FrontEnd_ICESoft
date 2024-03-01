import apiService from '@/core/services';

export const apis = {
  user: {
    get: (data: IUserPayload) => {
      return apiService.post('OAuth/GetUsers', data);
    },
    getById: (params: { userId: string }) => {
      return apiService.get('OAuth/GetUserInfo', {params});
    },
    register: (payload: IUserRegister) => {
      return apiService.post('OAuth/SignUp', payload);
    },
    edit: (payload: IUserEdit) => {
      return apiService.put('OAuth/Update', payload);
    },
    changePassword: (payload: IUserChangePassword) => {
      return apiService.put('OAuth/ChangePassword', payload);
    }
  },
  role: {
    get: () => {
      return apiService.get('OAuth/GetUserRoles');
    },
    insertRole: (payload: ISetRole) => {
      return apiService.post('OAuth/SetRole', payload);
    }
  }
};
