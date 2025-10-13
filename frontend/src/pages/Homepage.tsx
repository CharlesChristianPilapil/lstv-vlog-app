import Pagination from "@/components/Pagination";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import VlogCard from "@/components/VlogCard";
import { useVlogListQuery } from "@/services/VlogService";
import { useSearchParams } from "react-router";

const Homepage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const { data, error, isLoading, isFetching } = useVlogListQuery({ page });

    const handlePageChange = (newPage: number) => {
        setSearchParams({ page: String(newPage) });
        window.scrollTo({ top: 0 });
    };

    const loading = isLoading || isFetching;

    return (
        <main className="container-lg py-8 md:py-12 lg:py-20">
            <h1 className="text-header">Welcome to VlogIpsum</h1>

            <Separator className="my-10" />

            {loading && <Spinner />}
            {!loading && (!data?.results || error) && <p> No vlogs found. </p>}
            <div className="grid gap-4">
                {data?.results.map((item) => (
                    <VlogCard {...item} key={item.id} />
                ))}
            </div>

            {data?.totalPages && data?.totalPages > 1 && (
                <Pagination
                    page={data.currentPage || page}
                    handlePageChange={handlePageChange}
                    totalPages={data.totalPages}
                />
            )}
        </main>
    );
};

export default Homepage;
