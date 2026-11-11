import { EXPERIENCES } from "@/app/lib/experience";
import { Badge } from "@/components/ui/badge";
import { ContentContainer } from "../../ContentContainer";
import { SectionHeader } from "../../SectionHeader";

export default function HomeExperience() {
    return (
        <section>
            <ContentContainer>
                <SectionHeader
                    heading="Experience"
                    text="My professional journey and the companies I've worked with:"
                />

                <div className="relative mt-8">
                    <div className="absolute left-[5px] top-2 bottom-2 w-px bg-border" />

                    <div className="space-y-10">
                        {EXPERIENCES.map((exp, index) => (
                            <div key={index} className="relative pl-8">
                                <div className="absolute left-0 top-[6px] w-[11px] h-[11px] rounded-full bg-primary ring-2 ring-background" />

                                <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                                    <div className="flex flex-wrap items-start justify-between gap-2 mb-0.5">
                                        <h3 className="text-base font-bold font-mono text-foreground">
                                            {exp.company}
                                        </h3>
                                        <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                                            {exp.period}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-4">
                                        <p className="font-mono text-sm text-primary">
                                            {exp.role}
                                        </p>
                                        {exp.type && (
                                            <>
                                                <span className="text-muted-foreground/40 text-xs">·</span>
                                                <span className="font-mono text-xs text-muted-foreground">
                                                    {exp.type}
                                                </span>
                                            </>
                                        )}
                                        {exp.location && (
                                            <>
                                                <span className="text-muted-foreground/40 text-xs">·</span>
                                                <span className="font-mono text-xs text-muted-foreground">
                                                    {exp.location}
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    {exp.groups.length > 0 && (
                                        <div className="space-y-4 mb-5">
                                            {exp.groups.map((group, gi) => (
                                                <div key={gi}>
                                                    <p className="font-mono text-xs font-semibold text-foreground uppercase tracking-wide mb-1.5">
                                                        {group.title}
                                                    </p>
                                                    <ul className="space-y-1.5">
                                                        {group.points.map((point, pi) => (
                                                            <li key={pi} className="flex gap-2 font-mono text-sm text-muted-foreground">
                                                                <span className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                                                                {point}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {exp.stack.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5">
                                            {exp.stack.map((tech, i) => (
                                                <Badge variant="outline" className="font-mono text-xs" key={i}>
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ContentContainer>
        </section>
    );
}
