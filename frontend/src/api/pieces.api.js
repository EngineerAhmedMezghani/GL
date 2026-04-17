import axiosInstance from './axiosInstance';

export const deletePiece = async (id) => {
  const response = await axiosInstance.delete(`/pieces/${id}`);
  return response.data;
};