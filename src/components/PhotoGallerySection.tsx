import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Heart, Plus, X, Upload } from 'lucide-react';
import { GalleryPhoto } from '../types';

interface Props {
  photos: GalleryPhoto[];
  onPhotoAdded: (photo: GalleryPhoto) => void;
}

export const PhotoGallerySection: React.FC<Props> = ({ photos, onPhotoAdded }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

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
    <section id="gallery" className="py-20 bg-[#f5f2ed] text-[#4a4a40] relative border-t border-[#e0d7c6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="uppercase tracking-[0.3em] text-xs font-sans font-bold text-[#8b8b7a]">
              Captured Moments
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#2d2d2a]">
              Wedding Photo Gallery
            </h2>
            <p className="text-[#6b6b5b] font-serif italic text-base">
              Explore our favourite engagement and venue photos, or share your own memories with us!
            </p>
          </div>

          <button
            onClick={() => setShowUploadModal(true)}
            className="self-start sm:self-auto px-6 py-3 rounded-full bg-[#5A5A40] text-[#f5f5f0] hover:bg-[#4a4a35] font-sans font-semibold text-xs uppercase tracking-widest flex items-center space-x-2 shadow-sm transition-all"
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
                  ? 'bg-[#5A5A40] text-[#f5f5f0] font-semibold'
                  : 'bg-white text-[#4a4a40] hover:text-[#2d2d2a] border border-[#e0d7c6]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedPhoto(photo)}
              className="bg-white rounded-2xl overflow-hidden border border-[#e0d7c6] hover:border-[#8b8b7a] shadow-sm cursor-pointer group flex flex-col"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-[#f5f2ed]">
                <img
                  src={photo.url}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <button
                  onClick={(e) => handleLike(photo.id, e)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-md text-rose-500 hover:bg-white flex items-center space-x-1 border border-[#e0d7c6] text-xs font-sans"
                >
                  <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                  <span>{photo.likes}</span>
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif text-[#2d2d2a] font-medium group-hover:text-[#5A5A40] transition-colors">
                    {photo.title}
                  </h3>
                  {photo.caption && (
                    <p className="text-xs text-[#6b6b5b] font-sans font-light mt-1.5 line-clamp-2">
                      {photo.caption}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#e0d7c6] flex items-center justify-between text-[11px] font-sans text-[#8b8b7a]">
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
              className="fixed inset-0 z-50 bg-[#2d2d2a]/80 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              <div
                className="relative max-w-4xl w-full bg-[#fcfaf7] border border-[#e0d7c6] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#2d2d2a] hover:bg-white border border-[#e0d7c6]"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="md:w-2/3 bg-[#2d2d2a] flex items-center justify-center min-h-[300px] max-h-[70vh]">
                  <img
                    src={selectedPhoto.url}
                    alt={selectedPhoto.title}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[70vh] object-contain"
                  />
                </div>

                <div className="md:w-1/3 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3 font-sans">
                    <span className="text-[10px] uppercase tracking-widest text-[#8b8b7a] font-bold block">
                      {selectedPhoto.category.replace('_', ' ')}
                    </span>
                    <h3 className="text-2xl font-serif text-[#2d2d2a] font-normal">
                      {selectedPhoto.title}
                    </h3>
                    <p className="text-xs text-[#4a4a40] font-light leading-relaxed">
                      {selectedPhoto.caption || 'No description provided.'}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#e0d7c6] space-y-3 font-sans">
                    <div className="flex items-center justify-between text-xs text-[#8b8b7a]">
                      <span>Shared by: <strong className="text-[#2d2d2a]">{selectedPhoto.uploadedBy || 'Tia & Keshav'}</strong></span>
                      <span>{selectedPhoto.date}</span>
                    </div>

                    <button
                      onClick={(e) => handleLike(selectedPhoto.id, e)}
                      className="w-full py-2.5 rounded-full bg-white hover:bg-[#f5f2ed] text-rose-600 font-medium text-xs flex items-center justify-center space-x-2 border border-[#e0d7c6]"
                    >
                      <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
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
              className="fixed inset-0 z-50 bg-[#2d2d2a]/80 backdrop-blur-md flex items-center justify-center p-4 font-sans"
              onClick={() => setShowUploadModal(false)}
            >
              <div
                className="relative max-w-lg w-full bg-[#fcfaf7] border border-[#e0d7c6] rounded-3xl p-6 shadow-2xl space-y-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-[#e0d7c6] pb-4">
                  <div className="flex items-center space-x-2">
                    <Camera className="w-5 h-5 text-[#5A5A40]" />
                    <h3 className="text-xl font-serif text-[#2d2d2a]">Upload Guest Photo</h3>
                  </div>
                  <button onClick={() => setShowUploadModal(false)} className="text-[#8b8b7a] hover:text-[#2d2d2a]">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmitPhoto} className="space-y-4">
                  <div>
                    <label className="block text-xs text-[#4a4a40] font-semibold mb-1 uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      required
                      value={uploadedBy}
                      onChange={(e) => setUploadedBy(e.target.value)}
                      placeholder="e.g. Rahul & Priya"
                      className="w-full bg-white border border-[#e0d7c6] rounded-xl px-3.5 py-2.5 text-sm text-[#2d2d2a] focus:outline-none focus:border-[#5A5A40]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#4a4a40] font-semibold mb-1 uppercase tracking-wider">Photo Title</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Celebrating at Salt Rock"
                      className="w-full bg-white border border-[#e0d7c6] rounded-xl px-3.5 py-2.5 text-sm text-[#2d2d2a] focus:outline-none focus:border-[#5A5A40]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#4a4a40] font-semibold mb-1 uppercase tracking-wider">Photo File OR Image Link</label>
                    <div className="space-y-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="w-full text-xs text-[#6b6b5b] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#5A5A40] file:text-white"
                      />
                      <span className="text-[11px] text-[#8b8b7a] block text-center">or enter web image link:</span>
                      <input
                        type="url"
                        value={photoUrl}
                        onChange={(e) => setPhotoUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-white border border-[#e0d7c6] rounded-xl px-3.5 py-2.5 text-sm text-[#2d2d2a] focus:outline-none focus:border-[#5A5A40]"
                      />
                    </div>
                  </div>

                  {photoUrl && (
                    <div className="h-32 rounded-xl overflow-hidden border border-[#e0d7c6]">
                      <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs text-[#4a4a40] font-semibold mb-1 uppercase tracking-wider">Memory / Caption</label>
                    <textarea
                      rows={2}
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      placeholder="Add a sweet memory or note..."
                      className="w-full bg-white border border-[#e0d7c6] rounded-xl px-3.5 py-2.5 text-sm text-[#2d2d2a] focus:outline-none focus:border-[#5A5A40]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={uploading || !photoUrl}
                    className="w-full py-3.5 rounded-full bg-[#5A5A40] text-[#f5f5f0] hover:bg-[#4a4a35] font-semibold text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2"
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

