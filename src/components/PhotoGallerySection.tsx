import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Heart, Plus, X, Upload } from 'lucide-react';
import { GalleryPhoto } from '../types';
import { CroppedPhoto } from './CroppedPhoto';

interface Props {
  photos: GalleryPhoto[];
  onPhotoAdded: (photo: GalleryPhoto) => void;
}

export const PhotoGallerySection: React.FC<Props> = ({ photos, onPhotoAdded }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  useEffect(() => {
    if (!selectedPhoto && !showUploadModal) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPhoto(null);
        setShowUploadModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhoto, showUploadModal]);

  // Upload Form State
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [uploadedBy, setUploadedBy] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'couple', label: 'Tia & Keshav' },
    { id: 'engagement', label: 'Engagement' },
    { id: 'venue', label: 'Salt Rock Venues' },
    { id: 'guest_uploads', label: 'Guest Memories' },
  ];

  const filteredPhotos = activeCategory === 'all'
    ? photos
    : photos.filter((p) => p.category === activeCategory);

  const handleLike = async (photoId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const res = await fetch(`/api/photos/like/${photoId}`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        const photo = photos.find(p => p.id === photoId);
        if (photo) photo.likes = data.likes;
        if (selectedPhoto && selectedPhoto.id === photoId) {
          setSelectedPhoto({ ...selectedPhoto, likes: data.likes });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoUrl || !title) return;

    setUploading(true);
    try {
      const res = await fetch('/api/photos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: photoUrl,
          title,
          caption,
          uploadedBy: uploadedBy || 'Guest',
          category: 'guest_uploads'
        })
      });

      const data = await res.json();
      setUploading(false);

      if (data.success) {
        onPhotoAdded(data.photo);
        setShowUploadModal(false);
        setTitle('');
        setCaption('');
        setUploadedBy('');
        setPhotoUrl('');
      }
    } catch (err) {
      setUploading(false);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-[#FFFFFF] text-[#223A5E] relative border-t border-[#B3C7DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="uppercase tracking-[0.3em] text-xs font-sans font-bold text-[#8EA8C4]">
              Captured Moments
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#223A5E]">
              Wedding Photo Gallery
            </h2>
            <p className="text-[#6E8EA9] font-serif italic text-base">
              Explore our favourite engagement and venue photos, or share your own memories with us!
            </p>
          </div>

          <button
            onClick={() => setShowUploadModal(true)}
            className="self-start sm:self-auto px-6 py-3 rounded-full bg-[#6E8EA9] text-white hover:bg-[#223A5E] font-sans font-semibold text-xs uppercase tracking-widest flex items-center space-x-2 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Guest Photo</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 font-sans">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#6E8EA9] text-white font-semibold'
                  : 'bg-white text-[#223A5E] hover:text-[#223A5E] border border-[#B3C7DC]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photo Grid — portrait vs landscape frames keep faces in crop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredPhotos.map((photo) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedPhoto(photo)}
              className="bg-white rounded-2xl overflow-hidden border border-[#B3C7DC] hover:border-[#8EA8C4] shadow-sm cursor-pointer group flex flex-col"
            >
              <div
                className={`relative overflow-hidden bg-[#F4F6FA] ${
                  photo.orientation === 'portrait'
                    ? 'aspect-[3/4] sm:aspect-[4/5]'
                    : 'aspect-[4/3] sm:aspect-[3/2]'
                }`}
              >
                <CroppedPhoto
                  src={photo.url}
                  alt={photo.title}
                  objectPosition={photo.objectPosition}
                  className="group-hover:scale-105 transition-transform duration-500"
                />

                <button
                  onClick={(e) => handleLike(photo.id, e)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-md text-[#6E8EA9] hover:bg-white flex items-center space-x-1 border border-[#B3C7DC] text-xs font-sans"
                >
                  <Heart className="w-4 h-4 fill-[#6E8EA9] text-[#6E8EA9]" />
                  <span>{photo.likes}</span>
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif text-[#223A5E] font-medium group-hover:text-[#6E8EA9] transition-colors">
                    {photo.title}
                  </h3>
                  {photo.caption && (
                    <p className="text-xs text-[#6E8EA9] font-sans font-light mt-1.5 line-clamp-2">
                      {photo.caption}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#B3C7DC] flex items-center justify-between text-[11px] font-sans text-[#8EA8C4]">
                  <span>{photo.uploadedBy ? `Uploaded by ${photo.uploadedBy}` : 'Tia & Keshav'}</span>
                  <span>{photo.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#223A5E]/95 backdrop-blur-md p-4 sm:p-6 lg:p-8 flex items-center justify-center"
              onClick={() => setSelectedPhoto(null)}
            >
              <div
                className="relative w-full max-w-[1400px] h-[min(92vh,900px)] bg-[#F4F6FA] border border-[#B3C7DC] rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:grid lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.9fr)]"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 text-[#223A5E] hover:bg-white border border-[#B3C7DC]"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative bg-[#223A5E] min-h-[42vh] sm:min-h-[360px] lg:min-h-0 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
                  <img
                    src={selectedPhoto.url}
                    alt={selectedPhoto.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full max-w-full max-h-[52vh] lg:max-h-full object-contain object-center drop-shadow-2xl"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#223A5E]/70 to-transparent" />
                </div>

                <div className="p-6 sm:p-7 lg:p-8 flex flex-col justify-between space-y-6 bg-white overflow-y-auto">
                  <div className="space-y-3 font-sans">
                    <span className="text-[10px] uppercase tracking-widest text-[#8EA8C4] font-bold block">
                      {selectedPhoto.category.replace(/_/g, ' ')}
                    </span>
                    <h3 className="text-2xl font-serif text-[#223A5E] font-normal">
                      {selectedPhoto.title}
                    </h3>
                    <p className="text-xs text-[#223A5E] font-light leading-relaxed">
                      {selectedPhoto.caption || 'No description provided.'}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#B3C7DC] space-y-3 font-sans">
                    <div className="flex items-center justify-between text-xs text-[#8EA8C4]">
                      <span>Shared by: <strong className="text-[#223A5E]">{selectedPhoto.uploadedBy || 'Tia & Keshav'}</strong></span>
                      <span>{selectedPhoto.date}</span>
                    </div>

                    <button
                      onClick={(e) => handleLike(selectedPhoto.id, e)}
                      className="w-full py-2.5 rounded-full bg-white hover:bg-[#F4F6FA] text-[#6E8EA9] font-medium text-xs flex items-center justify-center space-x-2 border border-[#B3C7DC]"
                    >
                      <Heart className="w-4 h-4 fill-[#6E8EA9] text-[#6E8EA9]" />
                      <span>{selectedPhoto.likes} Likes • Send Love</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guest Photo Upload Modal */}
        <AnimatePresence>
          {showUploadModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#223A5E]/80 backdrop-blur-md flex items-center justify-center p-4 font-sans"
              onClick={() => setShowUploadModal(false)}
            >
              <div
                className="relative max-w-lg w-full bg-white border border-[#B3C7DC] rounded-3xl p-6 shadow-2xl space-y-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-[#B3C7DC] pb-4">
                  <div className="flex items-center space-x-2">
                    <Camera className="w-5 h-5 text-[#6E8EA9]" />
                    <h3 className="text-xl font-serif text-[#223A5E]">Upload Guest Photo</h3>
                  </div>
                  <button onClick={() => setShowUploadModal(false)} className="text-[#8EA8C4] hover:text-[#223A5E]">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmitPhoto} className="space-y-4">
                  <div>
                    <label className="block text-xs text-[#223A5E] font-semibold mb-1 uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      required
                      value={uploadedBy}
                      onChange={(e) => setUploadedBy(e.target.value)}
                      placeholder="e.g. Rahul & Priya"
                      className="w-full bg-white border border-[#B3C7DC] rounded-xl px-3.5 py-2.5 text-sm text-[#223A5E] focus:outline-none focus:border-[#6E8EA9]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#223A5E] font-semibold mb-1 uppercase tracking-wider">Photo Title</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Celebrating at Salt Rock"
                      className="w-full bg-white border border-[#B3C7DC] rounded-xl px-3.5 py-2.5 text-sm text-[#223A5E] focus:outline-none focus:border-[#6E8EA9]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#223A5E] font-semibold mb-1 uppercase tracking-wider">Photo File OR Image Link</label>
                    <div className="space-y-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="w-full text-xs text-[#6E8EA9] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#6E8EA9] file:text-white"
                      />
                      <span className="text-[11px] text-[#8EA8C4] block text-center">or enter web image link:</span>
                      <input
                        type="url"
                        value={photoUrl}
                        onChange={(e) => setPhotoUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-white border border-[#B3C7DC] rounded-xl px-3.5 py-2.5 text-sm text-[#223A5E] focus:outline-none focus:border-[#6E8EA9]"
                      />
                    </div>
                  </div>

                  {photoUrl && (
                    <div className="h-32 rounded-xl overflow-hidden border border-[#B3C7DC] bg-[#F4F6FA]">
                      <img src={photoUrl} alt="Preview" className="w-full h-full object-contain" />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs text-[#223A5E] font-semibold mb-1 uppercase tracking-wider">Memory / Caption</label>
                    <textarea
                      rows={2}
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      placeholder="Add a sweet memory or note..."
                      className="w-full bg-white border border-[#B3C7DC] rounded-xl px-3.5 py-2.5 text-sm text-[#223A5E] focus:outline-none focus:border-[#6E8EA9]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={uploading || !photoUrl}
                    className="w-full py-3.5 rounded-full bg-[#6E8EA9] text-white hover:bg-[#223A5E] font-semibold text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Publishing...' : 'Add to Wedding Gallery'}</span>
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

