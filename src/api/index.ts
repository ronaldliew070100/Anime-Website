import Axios from "../utils/axios";

export async function fetchAnimeList(
  searchTerm: string,
  page: number,
  limit: number
) {
  const response = await Axios.get(
    `/anime?q=${searchTerm}&limit=${limit}&page=${page}`
  );
  return response.data;
}

export async function fetchAnimeDetail(id: string) {
  const response = await Axios.get(`/anime/${id}`);
  return response.data.data;
}
