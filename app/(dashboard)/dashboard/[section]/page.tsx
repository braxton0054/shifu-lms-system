export default async function SectionPage({
    params,
}: {
    params: Promise<{ section: string }>;
}) {
    const { section } = await params;

    return (
        <div className="space-y-2">
            <h1 className="text-2xl font-bold capitalize">{section}</h1>
            <p className="text-muted-foreground">Coming soon</p>
        </div>
    );
}

    