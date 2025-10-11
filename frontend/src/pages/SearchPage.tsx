import Pagination from "@/components/Pagination";
import {
    InputGroup,
    InputGroupInput,
    InputGroupAddon,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import VlogCard from "@/components/VlogCard";
import { useVlogListQuery } from "@/services/VlogService";
// import VlogCard from "@/components/VlogCard";
import type { FormEvent } from "react";
import { CiSearch } from "react-icons/ci";
import { useNavigate, useSearchParams } from "react-router";

const SearchPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const query = searchParams.get("q")?.trim() || undefined;
    const page = Number(searchParams.get("page")) || 1;

    const { data } = useVlogListQuery({ query: query!, page });

    const handlePageChange = (newPage: number) => {
        const currentQuery = searchParams.get("q") || "";
        setSearchParams({ q: currentQuery, page: String(newPage) });
        window.scrollTo({ top: 0 });
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const target = e.currentTarget;

        const form = target;
        const formData = new FormData(target);
        const query = formData.get("query")?.toString().trim();

        if (query) {
            setSearchParams({ q: query, page: "1" });
            navigate(`/search?q=${encodeURIComponent(query)}`);
            form.reset();
        }
    };

    return (
        <main className="container-lg py-8 md:py-12 lg:py-20">
            <form className="mb-10" onSubmit={handleSubmit}>
                <InputGroup className="sm:hidden">
                    <InputGroupInput name="query" placeholder="search" />
                    <InputGroupAddon>
                        <CiSearch />
                    </InputGroupAddon>
                </InputGroup>
            </form>

            {query ? (
                <h1 className="text-header">
                    <span className="text-slate-500"> Results for </span>{" "}
                    {query}
                </h1>
            ) : (
                <h1 className="text-header">Vlogs</h1>
            )}

            <Separator className="my-10" />

            <div className="grid gap-4">
                {data?.results.map((item) => (
                    <VlogCard key={item.id} {...item} />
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
export default SearchPage;
