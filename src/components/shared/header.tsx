import { cn } from "@/lib";
import { BookMarked } from "lucide-react";
import Link from "next/link";
import { FC } from "react";

interface IHeader {
    className?: string;
}

export const Header: FC<IHeader> = ({ className }) => {
    return (
        <Link href="/">
            <div
                className={cn(
                    className,
                    "w-full sticky top-0 left-0 right-0 h-16 text-white bg-gray-700 flex gap-2 items-center justify-center cursor-pointer"
                )}
            >
                <BookMarked className="w-6 h-6" />
                <h1 className="text-center text-2xl uppercase">X TODO List</h1>
            </div>
        </Link>
    );
};
