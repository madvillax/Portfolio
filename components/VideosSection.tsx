import VideoWall from "@/components/VideoWall";
import { videos } from "@/data/videos";
import { contactLinks } from "@/lib/site";

export default function VideosSection() {
    if (videos.length === 0) return null;

    return (
        <section className="section" id="videos" aria-labelledby="videos-title">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
                <div>
                    <h2 className="section-title" id="videos-title">AI videos</h2>
                    <p className="section-lede">Films I make with AI. I can make one for your product too.</p>
                </div>
                <a className="btn" href={contactLinks.email}>Get a video made</a>
            </div>
            <VideoWall videos={videos} />
        </section>
    );
}
