interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <>
            <div className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-6 text-[#1F1A17] dark:bg-[#120F0D] dark:text-[#F2EAE1]">
                <main className="flex items-center gap-4 text-[#756558] dark:text-[#B9AA9C]">
                    <span className="border-r border-[#1F1A17]/15 pr-4 text-lg font-medium text-[#1F1A17] dark:border-[#F2EAE1]/15 dark:text-[#F2EAE1]">
                        {error.status}
                    </span>
                    <p className="text-sm">{error.message}</p>
                </main>
            </div>
        </>
    );
}
