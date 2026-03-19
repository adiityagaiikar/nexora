const RAW_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');
const BASE_HAS_API_SUFFIX = RAW_BASE_URL.endsWith('/api');

const normalizeEndpoint = (endpoint) => {
	const normalized = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
	return normalized.startsWith('/api/') || normalized === '/api'
		? normalized
		: `/api${normalized}`;
};

export class ApiError extends Error {
	constructor(message, status, data) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
		this.data = data;
	}
}

const parseJsonSafe = async (response) => {
	try {
		return await response.json();
	} catch {
		return null;
	}
};

const resolveUrl = (endpoint) => {
	const normalizedEndpoint = normalizeEndpoint(endpoint);
	if (BASE_HAS_API_SUFFIX && normalizedEndpoint.startsWith('/api')) {
		return `${RAW_BASE_URL}${normalizedEndpoint.replace(/^\/api/, '')}`;
	}

	return `${RAW_BASE_URL}${normalizedEndpoint}`;
};

const resolveToken = (token, includeAuth) => {
	if (!includeAuth) {
		return null;
	}

	return token || localStorage.getItem('nexora_token');
};

export async function apiFetchRaw(endpoint, options = {}) {
	const {
		token = null,
		includeAuth = false,
		headers = {},
		...rest
	} = options;

	const authToken = resolveToken(token, includeAuth);
	const requestHeaders = {
		...headers,
		...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
	};

	return fetch(resolveUrl(endpoint), {
		...rest,
		headers: requestHeaders,
	});
}

export async function apiRequest(endpoint, options = {}) {
	const response = await apiFetchRaw(endpoint, options);
	const data = await parseJsonSafe(response);

	if (!response.ok) {
		const message = data?.error || data?.message || 'Request failed.';
		throw new ApiError(message, response.status, data);
	}

	return data;
}

export function jsonRequestOptions(method, body, extra = {}) {
	return {
		method,
		headers: {
			'Content-Type': 'application/json',
			...(extra.headers || {}),
		},
		body: JSON.stringify(body),
		...extra,
	};
}

