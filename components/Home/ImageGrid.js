import HomeData from "@/data/HomeData";
import ImageEffect from "@/components/Other/ImageEffect";

const ImageGrid = () => {
  const { images } = HomeData();

  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 container lg:py-7">
      {images.map((item, index) => (
        <div
          key={index}
          className="animate-in fade-in duration-700 fill-mode-backwards motion-reduce:animate-none"
          style={{ animationDelay: `${200 + index * 150}ms` }}
        >
          <div className="relative w-full h-40 md:h-48 lg:h-56">
            <ImageEffect
              img={item.image.src}
              imgAlt={item.alt}
              sizes="(min-width: 1536px) 310px, (min-width: 1024px) max(23vw, 300px), (min-width: 640px) 50vw, 100vw"
              quality={90}
              divClass={"relative w-full h-full"}
              imgClass={"rounded-xl object-cover w-full h-full rounded"}
              iconClass={"w-9 h-9 sm:w-10 sm:h-10"}
              iconDivClass={"text-xl absolute bottom-2 right-2"}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
