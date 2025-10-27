import API from "../_api";

export const GetAuthors = async () => {
  const { data } = await API.get("/authors");
  return data.data;
};

export const CreateAuthor = async (payload) => {
  const { data } = await API.post("/authors", payload);
  return data;
};
