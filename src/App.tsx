import { Tag } from "@hawkeyeinnovations/kitbag";

export const App = () => {
    return (
        <div className="container mx-auto @container py-12 px-4">
            <p className="p-4 bg-warning rounded text-xl mb-6 text-inverse-primary inline-flex">
                Comment and uncomment the import of the kitbag theme in{" "}
                <code className="inline-flex px-1 bg-black/20 rounded ml-1">
                    styles.css
                </code>
            </p>
            <div className="p-6">
                <p className="@xl:text-5xl mb-6 inline-flex items-center">
                    Control - has no existing text utility applied
                    <Tag
                        hasMarker={false}
                        contrast="low"
                        colour="blue"
                        className="ml-2"
                        size="lg"
                        label="@xl:text-5xl"
                    />
                </p>
                <p className="text-lg @xl:text-5xl inline-flex items-center">
                    I should be 5xl on xl screens
                    <Tag
                        hasMarker={false}
                        contrast="low"
                        colour="blue"
                        className="ml-2"
                        size="lg"
                        label="text-lg @xl:text-5xl"
                    />
                </p>
            </div>
        </div>
    );
};
