import { toUtcDate, type Contribution } from "@/lib/contributions";
import { githubUsername } from "@/lib/site";

const cell = 14;
const labelGutter = 28;
// A month label is wider than one column, so keep labels at least this far apart.
const minLabelGap = 3;

export const contributionColors = Array.from({ length: 5 }, (_, level) => `var(--contribution-${level})`);

const dateFormatter = new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const monthFormatter = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

type Week = (Contribution | null)[];

function groupByWeek(contributions: Contribution[]): Week[] {
    const offset = toUtcDate(contributions[0].date).getUTCDay();
    const days: Week = [...Array<null>(offset).fill(null), ...contributions];
    return Array.from({ length: Math.ceil(days.length / 7) }, (_, index) => days.slice(index * 7, index * 7 + 7));
}

/** Labels the first week of each month, skipping a month too short to fit its label. */
function getMonthLabels(weeks: Week[]) {
    const starts: { index: number; month: string; date: string }[] = [];
    weeks.forEach((week, index) => {
        const date = week.find((day) => day !== null)?.date;
        const month = date?.slice(0, 7);
        if (date && month && month !== starts.at(-1)?.month) starts.push({ index, month, date });
    });

    return new Map(starts
        .filter(({ index }, position) => (starts[position + 1]?.index ?? weeks.length) - index >= minLabelGap)
        .map(({ index, date }) => [index, monthFormatter.format(toUtcDate(date))]));
}

export default function ContributionCalendar({ contributions, total }: { contributions: Contribution[]; total: number }) {
    const weeks = groupByWeek(contributions);
    const monthLabels = getMonthLabels(weeks);

    return (
        <div className="overflow-x-auto pb-1" tabIndex={0} role="region" aria-label="GitHub contribution calendar, scroll horizontally to see the full year">
            <svg className="block w-full min-w-[700px]" viewBox={`0 0 ${weeks.length * cell + labelGutter} 123`} role="img" aria-labelledby="contribution-calendar-title" aria-describedby="contribution-calendar-description">
                <title id="contribution-calendar-title">{`${total.toLocaleString("en-US")} GitHub contributions in the last year`}</title>
                <desc id="contribution-calendar-description">{`Daily contributions by ${githubUsername}. Brighter green squares indicate more contributions. Hover over a square for its date and count.`}</desc>
                {["Mon", "Wed", "Fri"].map((day, index) => (
                    <text key={day} x="0" y={41 + index * cell * 2} fill="#d3e3da" fontSize="9">{day}</text>
                ))}
                {weeks.map((week, weekIndex) => (
                    <g className="practice__week" key={weekIndex} style={{ "--i": weekIndex }} transform={`translate(${labelGutter + weekIndex * cell}, 0)`}>
                        {monthLabels.has(weekIndex) ? <text x="0" y="10" fill="#d3e3da" fontSize="9">{monthLabels.get(weekIndex)}</text> : null}
                        {week.map((day, dayIndex) => day ? (
                            <rect key={day.date} x="0" y={20 + dayIndex * cell} width="10" height="10" rx="2" fill={contributionColors[day.level]}>
                                <title>{`${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${dateFormatter.format(toUtcDate(day.date))}`}</title>
                            </rect>
                        ) : null)}
                    </g>
                ))}
            </svg>
        </div>
    );
}
