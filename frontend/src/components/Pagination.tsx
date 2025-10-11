import {
    Pagination as PaginationWrapper,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
    PaginationEllipsis,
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
    const generatePages = (
        current: number,
        total: number,
        siblings: number
    ) => {
        const totalNumbers = siblings * 2 + 3;
        const totalBlocks = totalNumbers + 2;

        if (total <= totalBlocks) {
            return Array.from({ length: total }, (_, i) => i + 1);
        }

        const startPage = Math.max(current - siblings, 1);
        const endPage = Math.min(current + siblings, total);

        const pages = [
            ...(startPage > 2 ? [1, "..."] : startPage === 1 ? [] : [1]),
            ...Array.from(
                { length: endPage - startPage + 1 },
                (_, i) => startPage + i
            ),
            ...(endPage < total - 1
                ? ["...", total]
                : endPage === total
                ? []
                : [total]),
        ];

        return pages;
    };

    const items = generatePages(page, totalPages, 1);

    return (
        <PaginationWrapper className="mt-10">
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                        size={"sm"}
                        onClick={() => handlePageChange(Math.max(page - 1, 1))}
                        className={
                            page === 1
                                ? "pointer-events-none opacity-50"
                                : "cursor-pointer"
                        }
                    />
                </PaginationItem>

                {items.map((item, i) => (
                    <PaginationItem key={i}>
                        {item === "..." ? (
                            <PaginationEllipsis className="text-xs max-[364px]:h-7 max-[364px]:w-7" />
                        ) : (
                            <PaginationLink
                                className="cursor-pointer text-xs max-[364px]:h-7 max-[364px]:w-7"
                                isActive={item === page}
                                onClick={() => handlePageChange(item as number)}
                            >
                                {item}
                            </PaginationLink>
                        )}
                    </PaginationItem>
                ))}

                <PaginationItem>
                    <PaginationNext
                        size={"sm"}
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
