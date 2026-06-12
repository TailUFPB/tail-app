import React from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PostCardProps {
  title: string;
  description: string;
  category: string;
  author: string;
  avatarUrl: string;
  link: string;
  bannerUrl?: string;
}

const PostCard: React.FC<PostCardProps> = ({
  title,
  description,
  category,
  author,
  avatarUrl,
  link,
  bannerUrl,
}) => {
  return (
    <Card className="bg-fg border-none overflow-hidden flex-1 h-full max-h-[500px]">
      <div className="flex flex-col h-full">
        {bannerUrl ? (
          <div className="relative h-32 min-h-32 w-full overflow-hidden">
            <Image
              src={bannerUrl}
              alt="Post Banner"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="h-32 min-h-32 w-full overflow-hidden bg-gray-900"></div>
        )}
        <CardContent className="flex-1 p-4">
          <div className="">
            <h2 className="text-xl font-bold">{title}</h2>
            <div className="flex items-center space-x-2">
              <p className="text-gray-500 dark:text-gray-400">
                {description}
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <div className="flex items-center space-x-2 w-full">
            <div className="flex items-center w-full justify-between">
              <div className="flex items-center space-x-2">
                <Image
                  src={avatarUrl}
                  width={32}
                  height={32}
                  alt="Avatar"
                  className="rounded-full aspect-square object-cover"
                />
                <div className="text-sm font-medium leading-none">
                  {author}
                </div>
              </div>
              <div>
                <Badge variant="default">{category}</Badge>
              </div>
            </div>
          </div>
        </CardFooter>
      </div>
    </Card>
  );
};

export default PostCard;
