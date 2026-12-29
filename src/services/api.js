import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export const auth = {
  login: (data) => api.post("/login", data),
  logout: () => api.post("/logout"),
  user: () => api.get("/user"),
  updateProfile: (data) => api.put("/profile", data),
  updatePassword: (data) => api.put("/password", data),
};

export const dashboard = {
  stats: () => api.get("/dashboard/stats"),
  todayAppointments: () => api.get("/dashboard/today-appointments"),
  recentPatients: () => api.get("/dashboard/recent-patients"),
};

export const patients = {
  list: (params) => api.get("/patients", { params }),
  show: (id) => api.get(`/patients/${id}`),
  create: (data) => api.post("/patients", data),
  update: (id, data) => api.put(`/patients/${id}`, data),
  delete: (id) => api.delete(`/patients/${id}`),
};

export const appointments = {
  list: (params) => api.get("/appointments", { params }),
  show: (id) => api.get(`/appointments/${id}`),
  create: (data) => api.post("/appointments", data),
  update: (id, data) => api.put(`/appointments/${id}`, data),
  updateStatus: (id, status) => api.patch(`/appointments/${id}/status`, { status }),
  delete: (id) => api.delete(`/appointments/${id}`),
};

export const doctors = {
  list: (params) => api.get("/doctors", { params }),
  show: (id) => api.get(`/doctors/${id}`),
  available: (params) => api.get("/doctors/available", { params }),
};

export const users = {
  list: (params) => api.get("/users", { params }),
  create: (data) => api.post("/users", data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

export const vitals = {
  list: (params) => api.get("/vitals", { params }),
  create: (data) => api.post("/vitals", data),
  show: (id) => api.get(`/vitals/${id}`),
};

export const servicePrices = {
  list: (params) => api.get("/service-prices", { params }),
  update: (id, data) => api.put(`/service-prices/${id}`, data),
  importCsv: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/service-prices/import", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  downloadTemplate: () => api.get("/service-prices/template", { responseType: "blob" }),
};

export const blog = {
  list: (params) => api.get("/blog-posts", { params }),
  show: (id) => api.get(`/blog-posts/${id}`),
  showBySlug: (slug) => api.get(`/blog-posts/slug/${slug}`),
  create: (data) => api.post("/blog-posts", data),
  update: (id, data) => api.put(`/blog-posts/${id}`, data),
  delete: (id) => api.delete(`/blog-posts/${id}`),
  categories: () => api.get("/blog-categories"),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("image", file);
    return api.post("/upload-image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export const rssSources = {
  list: (params) => api.get("/blog-import-sources", { params }),
  show: (id) => api.get(`/blog-import-sources/${id}`),
  create: (data) => api.post("/blog-import-sources", data),
  update: (id, data) => api.put(`/blog-import-sources/${id}`, data),
  delete: (id) => api.delete(`/blog-import-sources/${id}`),
};

export const communityServices = {
  list: (params) => api.get("/community-services", { params }),
  show: (id) => api.get(`/community-services/${id}`),
  create: (data) => api.post("/community-services", data),
  update: (id, data) => api.put(`/community-services/${id}`, data),
  delete: (id) => api.delete(`/community-services/${id}`),
  categories: () => api.get("/community-service-categories"),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("image", file);
    return api.post("/upload-community-image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  uploadGalleryImages: (files) => {
    const formData = new FormData();
    files.forEach((file) => formData.append("images[]", file));
    return api.post("/upload-community-gallery-images", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  uploadVideos: (files) => {
    const formData = new FormData();
    files.forEach((file) => formData.append("videos[]", file));
    return api.post("/upload-community-videos", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export const siteContent = {
  list: () => api.get("/site-contents"),
  update: (section, content) => api.put(`/site-contents/${section}`, { content }),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("image", file);
    return api.post("/upload-site-image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export const traffic = {
  summary: (params) => api.get("/dashboard/traffic", { params }),
};

export default api;
