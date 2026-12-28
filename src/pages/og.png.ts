import type { APIRoute } from "astro";
import { cardResponse } from "../card";
import { home } from "../site";

export const GET: APIRoute = () => cardResponse(home);
