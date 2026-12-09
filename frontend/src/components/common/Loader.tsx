
interface LoaderProps {
    message?: string;
}

function Loader({ message = "Loading..." }: LoaderProps) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 p-8">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />

            <p className="text-sm text-gray-500">
                {message}
            </p>
        </div>
    );
}

export default Loader;
