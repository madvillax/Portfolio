export const siteName = "Mohit Sharma";
export const githubUsername = "madvillax";

export const contactLinks = {
    email: "mailto:mohit.sharma80805@gmail.com",
    github: `https://github.com/${githubUsername}`,
    linkedin: "https://www.linkedin.com/in/mohit-sharma-432939271",
    x: "https://x.com/madvillax",
} as const;

/** Opens web links in a new tab; leaves mailto and internal links alone. */
export function externalLinkProps(href: string) {
    return href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};
}
