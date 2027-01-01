import { githubUsername } from "@/lib/site";

export type Contribution = {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
};

export const contributionsUrl = `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`;

const cacheKey = `github-contributions:${githubUsername}:v1`;
const cacheMaxAge = 24 * 60 * 60 * 1000;

export function toUtcDate(date: string) {
    return new Date(`${date}T00:00:00Z`);
}

function isContribution(day: unknown): day is Contribution {
    if (typeof day !== "object" || day === null) return false;
    const { date, count, level } = day as Record<string, unknown>;
    return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(toUtcDate(date).getTime()) &&
        Number.isInteger(count) && (count as number) >= 0 &&
        Number.isInteger(level) && (level as number) >= 0 && (level as number) <= 4;
}

function parseContributions(value: unknown): Contribution[] | null {
    if (typeof value !== "object" || value === null || !("contributions" in value)) return null;
    const days: unknown = value.contributions;
    if (!Array.isArray(days) || !days.length || !days.every(isContribution)) return null;
    return [...days].sort((a, b) => a.date.localeCompare(b.date));
}

// Read storage once per page load: useSyncExternalStore needs a stable snapshot.
let cachedContributions: Contribution[] | null | undefined;

export function getCachedContributions(): Contribution[] | null {
    if (cachedContributions !== undefined) return cachedContributions;
    cachedContributions = null;
    try {
        const cached: unknown = JSON.parse(localStorage.getItem(cacheKey) ?? "null");
        if (typeof cached === "object" && cached !== null && "savedAt" in cached && typeof cached.savedAt === "number") {
            const age = Date.now() - cached.savedAt;
            if (age >= 0 && age < cacheMaxAge) cachedContributions = parseContributions(cached);
        }
    } catch {
        // Storage is unavailable or invalid; the network request still runs.
    }
    return cachedContributions;
}

/** Public contribution data; no token or server route is required. */
export async function fetchContributions(signal: AbortSignal): Promise<Contribution[]> {
    const response = await fetch(contributionsUrl, { signal });
    if (!response.ok) throw new Error("Could not load contributions");

    const contributions = parseContributions(await response.json());
    if (!contributions) throw new Error("Invalid contribution data");

    cachedContributions = contributions;
    try {
        localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), contributions }));
    } catch {
        // The graph remains usable when storage is unavailable.
    }
    return contributions;
}
