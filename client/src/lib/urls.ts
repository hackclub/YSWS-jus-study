export function clientURL(path: string | URL) {
	const baseClientURL = import.meta.env.DEV
		? (typeof window === "undefined" ? import.meta.env.VITE_CLIENT_URL || "http://localhost:5173" : window.location.origin)
		: import.meta.env.VITE_CLIENT_URL!
	return new URL(path, baseClientURL)
}

export function serverURL(path: string | URL) {
	let baseServerURL = import.meta.env.VITE_SERVER_URL!
	if (import.meta.env.DEV && !baseServerURL) {
		const localURL = new URL(typeof window === "undefined" ? "http://localhost:5173" : window.location.origin)
		localURL.port = "3000"
		baseServerURL = localURL.toString()
	}
	return new URL(path, baseServerURL)
}
