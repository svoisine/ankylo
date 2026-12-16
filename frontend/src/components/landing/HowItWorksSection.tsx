/**
 * three-step explainer section. static content, no data fetching
 * 
 * step data is a simple array at the top of the component. easy to
 * change copt without hunting through JSX
 */

interface Step {
    number: number;
    heading: string;
    body: string;
    variant: 'accent' | 'complete';
}

const STEPS: Step[] = [
    {
        number: 1,
        heading: 'Find a player',
        body: 'Search by name, team, or position. Every player has seasons, game logs, and a clean stat line.',
        variant: 'accent',
    },
    {
        number: 2,
        heading: 'Line them up',
        body: 'Put two players side by side, each over any stretch of games, or see where one sits among a whole position.',
        variant: 'accent',
    },
    {
        number: 3,
        heading: 'Save and share',
        body: "Keep the players you care about and send any comparison as a link. Friends don't need an account to open it.",
        variant: 'complete',
    },
];

export default function HowItWorksSection() {
    return (
        <section
            aria-labelledby="how-heading"
            className="mx-auto max-w-7xl px-6 py-16"
        >
            <h2
                id="how-heading"
                className="font-serif text-3xl font-bold text-soft-black mb-8"
            >
                How it works
            </h2>

            <div className="grid grid-cols01 md:grid-cols-3 gap-5">
                {STEPS.map((step) => (
                    <StepCard key={step.number} step={step} />
                ))}
            </div>
        </section>
    );
}

// single step section
function StepCard({ step }: { step: Step }) {
    const circleClasses =
        step.variant === 'accent'
            ? 'bg-coral text-cream'
            : 'bg-soft-black text-cream';
    
    return (
        <div className="rounded-card bg-cream-raised border border-border p-6 space-y-3">
            <div
                className={`${circleClasses} rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm`}
                aria-hidden="true"
            >
                {step.number}
            </div>
            <h3 className="font-serif font-bold text-soft-black text-lg">
                {step.heading}
            </h3>
            <p className="text-sm text-ink leading-relaxed">{step.body}</p>
        </div>
    );
}