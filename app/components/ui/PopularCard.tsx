import { cn } from "@/lib/cn";
import AppImage from "./Image";
import Button from "./Button";
import Heading from "./Heading";
import Paragraph from "./Paragraph";

export type PopularCardProps = {
  image: string;
  title: string;
  desc: string;
  buttonText: string;
  slug?: string;
  cardClassName?: string;
  theme?: "light" | "dark" | string;
  imageClassName?: string;
};

export default function PopularCard({
  image,
  title,
  desc,
  buttonText,
  slug = "",
  cardClassName = "",
  theme = "light",
  imageClassName,
}: PopularCardProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "relative flex flex-col items-start justify-start px-[32px] py-[22px] 2xl:pb-[56px]",
        cardClassName
      )}
    >
      <div className="flex items-start justify-start overflow-hidden">
        <AppImage
          src={image}
          alt={title}
          width={360}
          height={327}
          className={cn(
            "mb-[14px] h-[327px] w-[360px] scale-130 object-contain",
            imageClassName
          )}
        />
      </div>

      <div className="mt-[16px] flex flex-col items-start justify-start">
        <Heading
          as="h3"
          variant="popular"
          className={isDark ? "text-secondary" : "text-primary"}
        >
          {title}
        </Heading>
        <Paragraph
          variant="body"
          className={cn(
            "mb-[16px] text-start",
            isDark ? "text-secondary" : "text-muted"
          )}
        >
          {desc}
        </Paragraph>
      </div>

      <Button
        href={slug}
        variant={isDark ? "outline-light" : "outline-dark"}
        text={buttonText}
        className={cn(
          "w-full 2xl:w-[191px]",
          isDark &&
            "hover:!border-primary hover:!bg-secondary hover:!text-primary"
        )}
      />
    </div>
  );
}
