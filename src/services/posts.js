import api from "../api"

export const getAllPosts = async() => {
    const res = await api.get("/posts")
    if (!res.data) {
        throw new Error("Users fetch error");
    }
    return res.data;
}