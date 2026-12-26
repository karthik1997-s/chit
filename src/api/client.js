import axios from 'axios';

export class ApiError extends Error {
  constructor(message, { status, cause } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.cause = cause;
  }
}

// One place to configure every HTTP client: base URL, timeout and the two interceptors.
export function createClient(baseURL, { timeout = 8000, apiKey } = {}) {
  const client = axios.create({ baseURL, timeout, headers: { Accept: 'application/json' } });

  // Request interceptor: runs before every request.
  client.interceptors.request.use((config) => {
    if (apiKey) config.headers['x-api-key'] = apiKey;
    config.metadata = { start: performance.now() };
    if (import.meta.env.DEV) console.debug(`[api] -> ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  });

  // Response interceptor: unwraps the body and turns every failure into one friendly ApiError.
  client.interceptors.response.use(
    (response) => {
      if (import.meta.env.DEV) {
        const ms = Math.round(performance.now() - (response.config.metadata?.start ?? 0));
        console.debug(`[api] <- ${response.status} ${response.config.url} (${ms} ms)`);
      }
      return response.data;
    },
    (error) => {
      const status = error.response?.status;
      let message = 'Something went wrong. Please try again.';
      if (error.code === 'ECONNABORTED') message = 'The request timed out.';
      else if (!error.response) message = 'Network error. Check your internet connection.';
      else if (status === 429) message = 'Too many requests. Please wait a moment.';
      else if (status >= 500) message = 'The service is temporarily unavailable.';
      return Promise.reject(new ApiError(message, { status, cause: error }));
    }
  );

  return client;
}
