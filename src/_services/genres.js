import API from "../_api";

export const GetGenres = async () => {
  const { data } = await API.get("/genres");
  return data.data;
};

export const CreateGenre = async (payload) => {
  const { data } = await API.post("/genres", payload);
  return data;
};
