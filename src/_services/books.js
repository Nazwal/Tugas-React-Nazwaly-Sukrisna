import API from "../_api";

export const GetBooks = async () => {
  const { data } = await API.get('/books')
  return data.data
};

export const CreateBook = async (data) => {
  try {
    const response = await API.post('/books', data)
    return response.data
  } catch (error) {
    console.log(error);
    throw error
  }
};