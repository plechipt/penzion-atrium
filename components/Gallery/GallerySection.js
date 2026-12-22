import ImageGallery from "./ImageGallery";

const GallerySection = ({ title, images }) => (
  <div className="mb-16">
    <h2 className="sm:text-start text-center text-3xl font-bold mb-4">
      {title}
    </h2>
    <ImageGallery galleryImages={images} />
  </div>
);

export default GallerySection;
