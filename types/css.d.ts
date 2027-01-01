import "react";

declare module "react" {
    interface CSSProperties {
        /** Stagger index read by .intro-rise in app/globals.css. */
        "--i"?: number;
    }
}
