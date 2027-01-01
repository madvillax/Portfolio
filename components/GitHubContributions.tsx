"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { preload } from "react-dom";
import ContributionCalendar, { contributionColors } from "@/components/ContributionCalendar";
import { contributionsUrl, fetchContributions, getCachedContributions, type Contribution } from "@/lib/contributions";
import { contactLinks, externalLinkProps, githubUsername } from "@/lib/site";

const requestTimeout = 15000;

const subscribeToNothing = () => () => {};
const getServerContributions = () => null;

export default function GitHubContributions() {
    preload(contributionsUrl, { as: "fetch", crossOrigin: "anonymous" });
    const cached = useSyncExternalStore(subscribeToNothing, getCachedContributions, getServerContributions);
    const [fetched, setFetched] = useState<Contribution[] | null>(null);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);

    // Show the cached year immediately, then replace it once the request lands.
    const contributions = fetched ?? cached;
    const total = contributions?.reduce((sum, day) => sum + day.count, 0) ?? 0;

    useEffect(() => {
        const controller = new AbortController();
        let disposed = false;
        const timeout = window.setTimeout(() => controller.abort(), requestTimeout);

        fetchContributions(controller.signal)
            .then((result) => {
                if (!disposed) setFetched(result);
            })
            .catch(() => {
                if (!disposed) setFailed(true);
            })
            .finally(() => window.clearTimeout(timeout));

        return () => {
            disposed = true;
            window.clearTimeout(timeout);
            controller.abort();
        };
    }, [attempt]);

    function retry() {
        setFailed(false);
        setAttempt((value) => value + 1);
    }

    return (
        <section className="mt-8 border-t border-line pt-5" aria-labelledby="github-activity-title">
            <div className="mb-3 flex max-w-[780px] flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 id="github-activity-title" className="m-0 text-[13px] font-semibold">GitHub contributions</h2>
                <a className="text-[12px] font-semibold text-muted no-underline transition-colors hover:text-ink" href={contactLinks.github} {...externalLinkProps(contactLinks.github)}>@{githubUsername}<span className="ml-1 text-faint" aria-hidden="true">↗</span></a>
            </div>
            <div className="min-h-[127px] max-w-[780px]">
                {contributions ? <ContributionCalendar contributions={contributions} total={total} /> : (
                    <div className="flex min-h-[127px] flex-wrap content-center items-center gap-3 text-[13px] text-muted">
                        <p className="m-0" role="status">{failed ? "GitHub activity is temporarily unavailable." : "Loading GitHub activity…"}</p>
                        {failed ? (
                            <button type="button" className="cursor-pointer rounded-md border border-line bg-surface-soft px-3 py-1.5 text-[12px] font-medium text-ink hover:border-strong-line" onClick={retry}>Retry</button>
                        ) : null}
                    </div>
                )}
            </div>
            <div className="mt-2 flex max-w-[780px] flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11px] text-faint">
                <span role="status">{contributions ? `${total.toLocaleString("en-US")} contributions in the last year` : "Activity over the last year"}</span>
                <div className="flex items-center gap-1.5" role="group" aria-label="Contribution color scale, from less to more">
                    <span>Less</span>
                    {contributionColors.map((color) => <span key={color} className="size-2.5 rounded-[2px]" style={{ backgroundColor: color }} aria-hidden="true" />)}
                    <span>More</span>
                </div>
            </div>
        </section>
    );
}
