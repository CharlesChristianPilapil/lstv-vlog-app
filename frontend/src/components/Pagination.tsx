import {
    Pagination as PaginationWrapper,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";

interface PaginationProps {
    page: number;
    handlePageChange: (e: number) => void;
    totalPages: number;
}

const Pagination = ({
    page,
    totalPages,
    handlePageChange,
}: PaginationProps) => {
    return (
        <PaginationWrapper className="mt-10">
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                        onClick={() => handlePageChange(Math.max(page - 1, 1))}
                        className={
                            page === 1
                                ? "pointer-events-none opacity-50"
                                : "cursor-pointer"
                        }
                    />
                </PaginationItem>

                {[...Array(totalPages)].map((_, i) => (
                    <PaginationItem key={i}>
                        <PaginationLink
                            onClick={() => handlePageChange(i + 1)}
                            isActive={page === i + 1}
                            className="cursor-pointer"
                        >
                            {i + 1}
                        </PaginationLink>
                    </PaginationItem>
                ))}

                <PaginationItem>
                    <PaginationNext
                        onClick={() =>
                            handlePageChange(Math.min(page + 1, totalPages))
                        }
                        className={
                            page === totalPages
                                ? "pointer-events-none opacity-50"
                                : "cursor-pointer"
                        }
                    />
                </PaginationItem>
            </PaginationContent>
        </PaginationWrapper>
    );
};
export default Pagination;
