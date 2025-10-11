export const formatDate = (data?: string) => {
    const formattedDate = new Date(data!).toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });

    return formattedDate;
};
