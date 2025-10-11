import { Link, useNavigate } from "react-router";

import { CiSearch } from "react-icons/ci";
import { BsPencilSquare } from "react-icons/bs";

import { InputGroup, InputGroupAddon, InputGroupInput } from "./ui/input-group";
import { Button } from "./ui/button";
import type { FormEvent } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import NavAvatar from "./NavAvatar";

const Navbar = () => {
    const navigate = useNavigate();
    const userInfo = useSelector((state: RootState) => state.auth.userInfo);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const target = e.currentTarget;

        const form = target;
        const formData = new FormData(target);
        const query = formData.get("query")?.toString().trim();

        if (query) {
            navigate(`/search?q=${encodeURIComponent(query)}`);
            form.reset();
        }
    };

    return (
        <nav className="border-b border-b-slate-300">
            <div className="py-4 md:h-[80px]">
                {!userInfo && (
                    <div className="pb-2 mb-2 container-default border-b border-b-slate-300 md:hidden flex items-center justify-between">
                        <p className="text-xs">Join Now!</p>
                        <div className="flex items-center gap-4">
                            <Button
                                className=""
                                variant="outline"
                                asChild
                                size="sm"
                            >
                                <Link to="/login">Sign in</Link>
                            </Button>
                            <Button asChild size="sm">
                                <Link to="/register">Sign up</Link>
                            </Button>
                        </div>
                    </div>
                )}
                <div className="container-default flex items-center justify-between h-full">
                    <div className="flex gap-4 items-center">
                        <Link to={userInfo ? "/home" : "/"}>
                            <h2 className="font-logo text-xl md:text-3xl">
                                VlogIpsum
                            </h2>
                        </Link>
                        <form onSubmit={handleSubmit}>
                            <InputGroup className="hidden sm:flex max-h-full">
                                <InputGroupInput
                                    name="query"
                                    placeholder="search"
                                />
                                <InputGroupAddon>
                                    <CiSearch />
                                </InputGroupAddon>
                            </InputGroup>
                        </form>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link to="/write" className="flex items-center gap-2">
                            <BsPencilSquare />
                            Write
                        </Link>
                        <Link to="/search" className="sm:hidden">
                            <CiSearch className="text-2xl" />
                        </Link>
                        {!userInfo && (
                            <div className="flex items-center gap-4">
                                <Button
                                    className="hidden md:block"
                                    variant="outline"
                                    asChild
                                >
                                    <Link to="/login">Sign in</Link>
                                </Button>
                                <Button asChild className="hidden md:block">
                                    <Link to="/register">Sign up</Link>
                                </Button>
                            </div>
                        )}
                        <NavAvatar />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
