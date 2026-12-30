import { hc } from "hono/client"
import type { AppType } from "@server/index"
import { serverURL } from "./urls"

const SERVER_URL = import.meta.env.DEV ? serverURL("/").origin : import.meta.env.VITE_SERVER_URL!;
export const client = hc<AppType>(SERVER_URL, {
	init: {
		credentials: "include",
	}
});
