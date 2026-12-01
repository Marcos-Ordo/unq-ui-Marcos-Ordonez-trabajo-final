const config = {
    API_URL: import.meta.env.VITE_MOCK_API === "true" ? "" : import.meta.env.VITE_API_URL
};

export default config;
