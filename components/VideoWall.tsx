"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { SpeakerHigh } from "@phosphor-icons/react/dist/ssr/SpeakerHigh";
import { X } from "@phosphor-icons/react/dist/ssr/X";
import type { ShowcaseVideo } from "@/data/videos";
import { contactLinks } from "@/lib/site";

const tileSizes = "(max-width: 760px) calc(50vw - 26px), (max-width: 1500px) calc(50vw - 178px), 572px";
const panelSizes = "(max-width: 760px) calc(100vw - 40px), (max-width: 915px) calc(100vw - 336px), (max-width: 1500px) calc(50vw - 178px), 572px";

// Tall videos are cropped to this shape on the wall so one cannot tower over the
// rest. The player always shows the whole frame.
const tallestTile = 3 / 4;

type VideoTileProps = {
    video: ShowcaseVideo;
    /** True while the player is open, so the wall stops behind it. */
    paused: boolean;
    onOpen: (video: ShowcaseVideo, tile: HTMLButtonElement) => void;
};

function VideoTile({ video, paused, onOpen }: VideoTileProps) {
    const previewRef = useRef<HTMLVideoElement>(null);

    // Play the silent loop only while the tile is on screen; nothing downloads before that.
    useEffect(() => {
        const preview = previewRef.current;
        if (!preview || paused) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = false;
        const sync = () => {
            if (visible && !reducedMotion.matches) preview.play().catch(() => {});
            else preview.pause();
        };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        }, { threshold: 0.4 });

        observer.observe(preview);
        reducedMotion.addEventListener("change", sync);
        return () => {
            observer.disconnect();
            reducedMotion.removeEventListener("change", sync);
            preview.pause();
        };
    }, [paused]);

    return (
        <li className={video.featured ? "video-tile video-tile--panel" : "video-tile"}>
            <button type="button" className="video-tile__button" onClick={(event) => onOpen(video, event.currentTarget)} aria-label={`Play ${video.title} with sound`}>
                <span className="video-tile__media" style={{ aspectRatio: Math.max(video.width / video.height, tallestTile) }}>
                    <Image src={`/videos/${video.slug}.jpg`} alt="" fill sizes={video.featured ? panelSizes : tileSizes} className="object-cover" />
                    <video ref={previewRef} src={`/videos/${video.slug}-preview.mp4`} width={video.width} height={video.height} preload="none" muted loop playsInline tabIndex={-1} aria-hidden="true" />
                    <span className="video-tile__sound" aria-hidden="true"><SpeakerHigh size={video.featured ? 20 : 16} weight="fill" /></span>
                </span>
                <span className="video-tile__title">{video.title}</span>
                {video.note ? <span className="video-tile__note">{video.note}</span> : null}
            </button>
        </li>
    );
}

export default function VideoWall({ videos }: { videos: ShowcaseVideo[] }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const playerRef = useRef<HTMLVideoElement>(null);
    const openerRef = useRef<HTMLButtonElement>(null);
    const [active, setActive] = useState<ShowcaseVideo | null>(null);

    const panels = videos.filter((video) => video.featured);
    const tiles = videos.filter((video) => !video.featured);

    // Browsers allow sound only as a direct result of the click, so render the
    // player and start it inside the handler rather than in an effect.
    const open = (video: ShowcaseVideo, tile: HTMLButtonElement) => {
        openerRef.current = tile;
        flushSync(() => setActive(video));
        dialogRef.current?.showModal();
        playerRef.current?.play().catch(() => {});
    };

    // Safari does not focus buttons on click, so return focus to the tile by hand.
    const reset = () => {
        setActive(null);
        openerRef.current?.focus({ preventScroll: true });
    };

    const closeFromBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
    };

    return (
        <>
            {panels.length > 0 ? (
                <ul className="video-panels">
                    {panels.map((video) => <VideoTile key={video.slug} video={video} paused={active !== null} onOpen={open} />)}
                </ul>
            ) : null}
            {tiles.length > 0 ? (
                <ul className="video-wall">
                    {tiles.map((video) => <VideoTile key={video.slug} video={video} paused={active !== null} onOpen={open} />)}
                </ul>
            ) : null}

            <dialog ref={dialogRef} className="video-player" aria-labelledby="video-player-title" onClick={closeFromBackdrop} onClose={reset}>
                {active ? (
                    <div className="video-player__panel" style={{ "--video-ratio": active.width / active.height }}>
                        <video ref={playerRef} src={`/videos/${active.slug}.mp4`} poster={`/videos/${active.slug}.jpg`} width={active.width} height={active.height} controls playsInline />
                        <div className="video-player__footer">
                            <div className="min-w-0">
                                <h3 className="m-0 text-[24px] leading-[1.2]" id="video-player-title">{active.title}</h3>
                                {active.note ? <p className="mt-1 mb-0 text-[15px] text-[#b0aea5]">{active.note}</p> : null}
                            </div>
                            <div className="flex items-center gap-2.5">
                                {active.credits ? (
                                    <details className="video-credits">
                                        <summary>Credits</summary>
                                        <ul>
                                            {active.credits.map((credit) => (
                                                <li key={credit.work}>
                                                    {credit.href ? <a href={credit.href} target="_blank" rel="noreferrer">{credit.work}</a> : credit.work}, {credit.by}{credit.licence ? `, ${credit.licence}` : null}
                                                </li>
                                            ))}
                                        </ul>
                                    </details>
                                ) : null}
                                <a className="video-player__cta" href={contactLinks.email}>Get a video made</a>
                            </div>
                        </div>
                        <button type="button" className="video-player__close" onClick={() => dialogRef.current?.close()} aria-label="Close video"><X size={20} aria-hidden="true" /></button>
                    </div>
                ) : null}
            </dialog>
        </>
    );
}
