function Gallery(props) {
    return (
        <section className="gallery">
            <h2>Featured Images</h2>
            <div className="gallery-grid">
                {props.images.map((image, index) => (
                    <img key={index} src={image.url} alt={image.alt}/>
                ))}
            </div>
        </section>
    );
}

export default Gallery;