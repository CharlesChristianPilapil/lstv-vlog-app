import { useUserDetailsQuery } from "@/services/UserService";
import { Navigate, useParams, useSearchParams } from "react-router";
import bg_img from "@/assets/stock_bg.jpeg";
import no_avatar from "@/assets/no-avatar.jpg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate } from "@/utils/formatDate";
import { Separator } from "@/components/ui/separator";
import { useVlogListQuery } from "@/services/VlogService";
import VlogCard from "@/components/VlogCard";
import Pagination from "@/components/Pagination";

const ProfilePage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const { id } = useParams();

    const { data: userDetails, error } = useUserDetailsQuery({
        id: Number(id),
    });

    const { data } = useVlogListQuery({ userId: Number(id), page });

    if (error) return <Navigate to="/404" />;

    const handlePageChange = (newPage: number) => {
        setSearchParams({ page: String(newPage) });
        window.scrollTo({ top: 0 });
    };

    return (
        <main className="pb-10 md:pb-20">
            <div className="aspect-video lg:aspect-auto lg:h-[400px] xl:h-[564px] bg-black relative">
                <img
                    src={userDetails?.data?.cover || bg_img}
                    alt="user cover photo"
                    className="h-full w-full object-cover"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-slate-950/50 backdrop-blur-sm" />
            </div>
            <div className="container-lg pb-20">
                <div className="flex items-center flex-col">
                    <Avatar className="-mt-[60px] h-[120px] w-[120px] border shadow">
                        <AvatarImage
                            src={userDetails?.data.avatar || no_avatar}
                            alt="user avatar"
                        />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <h1> {userDetails?.data?.username} </h1>
                    <p> joined: {formatDate(userDetails?.data.createdAt)} </p>
                    <p className="max-w-[680px] text-center mt-4 text-slate-600 whitespace-pre-line">
                        {userDetails?.data.bio}
                    </p>
                </div>
            </div>
            <div className="container-lg">
                <h2 className="text-header">Vlogs</h2>
                <Separator className="my-10" />
                <div className="flex flex-col gap-5">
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
            </div>
        </main>
    );
};

export default ProfilePage;
