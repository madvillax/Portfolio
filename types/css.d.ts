import "react";

declare module "react" {
    interface CSSProperties {
        /** Stagger index read by .intro-rise and .practice__week in app/globals.css. */
        "--i"?: number;
        /** Panel tint behind a project screenshot, read by .project-card__media. */
        "--project-color"?: string;
    }
}
