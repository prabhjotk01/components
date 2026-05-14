import Header from './components/Header';
import Banner from './components/Banner';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  const navLinks = [
    {index: 0, name: 'Home', url: '#home'},
    {index: 1, name: 'Gallery', url: '#gallery'},
    {index: 2, name: 'About', url: '#about'},
    {index: 3, name: 'Contact', url: '#contact'}
  ];

  const bannerData = {
    title: "Welcome to My Photo Gallery",
    text: "Discover breathtaking moments captured in stunning detail. Each photograph tells a unique story.",
    primaryText: "Start Exploring",
    secondaryText: "View Gallery"
  };

  const galleryImages = [
    {url: 'https://picsum.photos/id/1015/300/400', alt: 'Mountain'},
    {url: 'https://picsum.photos/id/1011/300/400', alt: 'Ocean'},
    {url: 'https://picsum.photos/id/1005/300/400', alt: 'View'},
    {url: 'https://picsum.photos/id/1012/300/400', alt: 'Forest'},
      
  ];

  return (
    <>
      <Header navLinks={navLinks} />
      <Banner
        title={bannerData.title}
        text={bannerData.text}
        primaryText={bannerData.primaryText}
        secondaryText={bannerData.secondaryText}
      />
      <Gallery images={galleryImages} />
      <Footer />
    </>
  );
}

export default App;