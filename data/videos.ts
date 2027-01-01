export interface VideoCredit {
    work: string;
    by: string;
    licence?: string;
    href?: string;
}

export interface ShowcaseVideo {
    /** Names the three files in public/videos: <slug>.mp4, <slug>-preview.mp4 and <slug>.jpg. */
    slug: string;
    title: string;
    note?: string;
    /** Pixel size of the video, so the page can reserve its space before it loads. */
    width: number;
    height: number;
    /** Puts the video in the top row, above the wall. */
    featured?: boolean;
    /** Shown in the player. Required for artwork whose licence asks for attribution. */
    credits?: VideoCredit[];
}

// The Videos section stays off the page while this list is empty.
export const videos: ShowcaseVideo[] = [
    {
        slug: "rentdawg",
        title: "RentDawg",
        note: "TV ad for rentdawg.com",
        width: 1920,
        height: 1080,
        featured: true,
    },
    {
        slug: "highs-and-lows",
        title: "Highs and Lows",
        note: "Music film",
        width: 1920,
        height: 1080,
        featured: true,
        credits: [
            { work: "Character: Einar Rig", by: "Blender Foundation, studio.blender.org", licence: "CC BY 4.0, modified", href: "https://studio.blender.org/characters/einar/v1/" },
            { work: "Port and lighthouse overnight storm with lightning in Port-la-Nouvelle", by: "Maxime Raynal", licence: "CC BY 2.0, modified", href: "https://commons.wikimedia.org/wiki/File:Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg" },
            { work: "Mechanical heart", by: "Bill McConkey, Wellcome Collection", licence: "CC BY 4.0, modified", href: "https://wellcomecollection.org/works/k6h42t3y/images?id=ur5jtpry" },
            { work: "Sheikh-Lotf-Allah mosque wall and ceiling", by: "Phillip Maiwald Nikopol", licence: "CC BY 3.0, modified", href: "https://commons.wikimedia.org/wiki/File:Sheikh-Lotf-Allah_mosque_wall_and_ceiling.jpg" },
            { work: "GABAergic neurons in the Zebrafish", by: "Kate Turner, Dr Steve Wilson, Wellcome Collection", licence: "CC BY 4.0, modified", href: "https://wellcomecollection.org/works/yyvdtzx4/images?id=ep3kxfny" },
            { work: "Pieta de Michelangelo, Vaticano", by: "Michelangelo (sculpture), Stanislav Traykov (photograph)", licence: "CC BY 2.5, modified", href: "https://commons.wikimedia.org/wiki/File:Pieta_de_Michelangelo_-_Vaticano.jpg" },
            { work: "Dopaminergic neurons in the zebrafish forebrain", by: "Kate Turner, Dr Steve Wilson, Wellcome Collection", licence: "CC BY 4.0, modified", href: "https://wellcomecollection.org/works/gdephdx3/images?id=wjnwt3wk" },
            { work: "Music: “Highs and Lows”", by: "Kanye West. All rights stay with the owners." },
        ],
    },
    {
        slug: "doom",
        title: "Doom: Lavender Buds",
        note: "Doctor Doom’s story in comic panels",
        width: 720,
        height: 1280,
    },
    {
        slug: "opendirectory-launch",
        title: "OpenDirectory",
        note: "Launch film for an open-source app store",
        width: 1280,
        height: 720,
    },
    {
        slug: "metakip-launch",
        title: "Metakip",
        note: "Launch film for a shared knowledge base",
        width: 1920,
        height: 1080,
    },
];
