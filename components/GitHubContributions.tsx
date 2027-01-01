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
        <section className="practice" aria-labelledby="github-activity-title">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 id="github-activity-title" className="practice__note m-0 font-sans tracking-normal">GitHub contributions</h2>
                <a className="practice__note underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white" href={contactLinks.github} {...externalLinkProps(contactLinks.github)}>@{githubUsername}</a>
            </div>
            <p className="practice__count" role="status">{contributions ? `${total.toLocaleString("en-US")} contributions in the last year` : "Activity over the last year"}</p>
            <div className="practice__graph mt-5">
                {contributions ? <ContributionCalendar contributions={contributions} total={total} /> : (
                    <div className="practice__note flex min-h-[116px] flex-wrap content-center items-center gap-3">
                        <p className="m-0" role="status">{failed ? "GitHub activity is temporarily unavailable." : "Loading GitHub activity…"}</p>
                        {failed ? (
                            <button type="button" className="min-h-10 cursor-pointer rounded-[10px] bg-white px-4 text-[14px] font-medium text-brand hover:bg-white/90" onClick={retry}>Retry</button>
                        ) : null}
                    </div>
                )}
            </div>
            <div className="practice__note mt-3 flex items-center justify-end gap-1.5" role="group" aria-label="Contribution color scale, from less to more">
                <span className="mr-0.5">Less</span>
                {contributionColors.map((color) => <span key={color} className="size-3 rounded-[3px]" style={{ backgroundColor: color }} aria-hidden="true" />)}
                <span className="ml-0.5">More</span>
            </div>
        </section>
    );
}
