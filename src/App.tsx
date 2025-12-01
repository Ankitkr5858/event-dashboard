import { useState, useEffect } from 'react';
import { useRecoilState } from 'recoil';
import {
  ArrowRight,
  Plus,
  Edit2,
  Smartphone,
  Calendar,
  MapPin,
  DollarSign,
  Megaphone,
  Dices,
  Users,
  Image as ImageIcon,
  Wand2,
  Rocket,
} from 'lucide-react';
import { Logo } from './components/Logo';
import { LiveEventsDropdown } from './components/LiveEventsDropdown';
import { CapacityModal } from './components/CapacityModal';
import { PhotoModal } from './components/PhotoModal';
import { LinksModal } from './components/LinksModal';
import { DatePickerModal } from './components/DatePickerModal';
import { CustomizeModuleModal } from './components/CustomizeModuleModal';
import {
  eventDataAtom,
  dominantColorsAtom,
  showMoreAtom,
  liveEventsAtom,
  modalStateAtom,
} from './state/atoms';
import {
  extractDominantColors,
  createGradientString,
  adjustBrightness,
} from './utils/colorExtractor';
import { saveDraft, uploadEventImage, publishEvent } from './api/backend';

function App() {
  const [eventData, setEventData] = useRecoilState(eventDataAtom);
  const [dominantColors, setDominantColors] = useRecoilState(dominantColorsAtom);
  const [showMore, setShowMore] = useRecoilState(showMoreAtom);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_liveEvents, setLiveEvents] = useRecoilState(liveEventsAtom);
  const [modalState, setModalState] = useRecoilState(modalStateAtom);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<string>('');

  // Extract colors when flyer image changes
  useEffect(() => {
    if (eventData.flyerImage && eventData.flyerImage.startsWith('http')) {
      extractDominantColors(eventData.flyerImage, (primary, secondary, tertiary) => {
        setDominantColors({ primary, secondary, tertiary });
      });
    }
  }, [eventData.flyerImage, setDominantColors]);

  const handleFlyerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLoading(true);
      const reader = new FileReader();
      reader.onloadend = async () => {
        const imageData = reader.result as string;

        const response = await uploadEventImage(imageData, 'flyer');

        if (response.success && response.data) {
          setEventData(prev => ({
            ...prev,
            flyerImage: response.data!.url,
          }));

          extractDominantColors(imageData, (primary, secondary, tertiary) => {
            setDominantColors({ primary, secondary, tertiary });
          });
        }
        setLoading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBackgroundChange = async () => {
    const url = prompt('Enter background image URL:');
    if (url) {
      setLoading(true);

      const response = await uploadEventImage(url, 'background');

      if (response.success && response.data) {
        setEventData(prev => ({
          ...prev,
          backgroundImage: response.data!.url,
        }));

        extractDominantColors(url, (primary, secondary, tertiary) => {
          setDominantColors({ primary, secondary, tertiary });
        });

        showNotification('Background updated!');
      }
      setLoading(false);
    }
  };

  const handleSaveDraft = async () => {
    if (!eventData.phoneNumber) {
      showNotification('Please enter phone number');
      return;
    }

    setLoading(true);
    const response = await saveDraft(eventData.phoneNumber);

    if (response.success) {
      showNotification('Draft saved successfully!');
    }
    setLoading(false);
  };

  const handleGoLive = async () => {
    if (!eventData.phoneNumber || !eventData.dateTime || !eventData.location) {
      showNotification('Please fill in all required fields');
      return;
    }

    setLoading(true);
    const response = await publishEvent(eventData);

    if (response.success) {
      // Add to live events
      const newEvent = {
        ...eventData,
        id: response.data?.eventId || `evt-${Date.now()}`,
        status: 'live' as const,
        createdAt: new Date().toISOString(),
      };
      
      setLiveEvents(prev => [newEvent, ...prev]);
      showNotification('🎉 Event is now live!');
      
      // Reset form
      setEventData(prev => ({
        ...prev,
        eventName: '',
        phoneNumber: '',
        dateTime: new Date().toISOString().split('T')[0],
        location: '',
        cost: '',
        description: '',
        capacity: { maxGuests: 0 },
        photos: [],
        socialLinks: [],
      }));
    } else {
      showNotification(`Error: ${response.error}`);
    }
    setLoading(false);
  };

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  const toggleModal = (modal: keyof typeof modalState) => {
    setModalState(prev => ({
      ...prev,
      [modal]: !prev[modal],
    }));
  };

  // Create dynamic gradient based on dominant colors
  const dynamicGradient = createGradientString(
    dominantColors.primary,
    dominantColors.secondary,
    adjustBrightness(dominantColors.tertiary, -20)
  );

  return (
    <div
      className="min-h-screen transition-all duration-500"
      style={{ background: dynamicGradient }}
    >
      {/* Modals */}
      <CapacityModal
        isOpen={modalState.showCapacityModal}
        onClose={() => toggleModal('showCapacityModal')}
      />
      <PhotoModal
        isOpen={modalState.showPhotoModal}
        onClose={() => toggleModal('showPhotoModal')}
      />
      <LinksModal
        isOpen={modalState.showLinksModal}
        onClose={() => toggleModal('showLinksModal')}
      />
      <DatePickerModal
        isOpen={modalState.showDatePicker}
        value={eventData.dateTime}
        onChange={(date) => setEventData(prev => ({ ...prev, dateTime: date }))}
        onClose={() => toggleModal('showDatePicker')}
      />
      <CustomizeModuleModal
        isOpen={modalState.showCustomizeModal}
        onClose={() => toggleModal('showCustomizeModal')}
      />

      {/* Notification */}
      {notification && (
        <div className="fixed top-4 left-4 right-4 z-50 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-lg border border-white/30 animate-pulse">
          {notification}
        </div>
      )}

      {/* Header */}
      <header className="px-8 py-6 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="flex items-center gap-8">
            <a href="#" className="text-gray-200 hover:text-white transition-colors text-sm">
              Home
            </a>
            <a href="#" className="text-gray-200 hover:text-white transition-colors text-sm">
              People
            </a>
            <a href="#" className="text-gray-200 hover:text-white transition-colors text-sm">
              Search
            </a>
            <LiveEventsDropdown />
          </nav>
        </div>
        <button className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition-all border border-white/40 text-sm font-medium">
          Sign in
        </button>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-2 gap-12">
          {/* Left Section - Image & Background */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 aspect-[4/5] relative overflow-hidden shadow-2xl border border-white/20">
              <img
                src={eventData.flyerImage}
                alt="Event flyer"
                className="w-full h-full object-cover rounded-2xl"
              />
              <label className="absolute bottom-6 right-6 p-3 bg-gray-800/80 backdrop-blur-sm rounded-lg cursor-pointer hover:bg-gray-700 transition-all">
                <Edit2 className="w-5 h-5 text-white" />
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFlyerUpload}
                  disabled={loading}
                />
              </label>
            </div>

            <button
              onClick={handleBackgroundChange}
              disabled={loading}
              className="w-full py-4 bg-white/20 backdrop-blur-md rounded-2xl text-white font-medium hover:bg-white/30 transition-all flex items-center justify-center gap-3 border border-white/40 disabled:opacity-50"
            >
              <ImageIcon className="w-5 h-5" />
              Change background
            </button>
          </div>

          {/* Right Section - Form */}
          <div className="space-y-6">
            <div>
              {/* Event Name Input */}
              <div className="mb-8">
                <input
                  type="text"
                  value={eventData.eventName}
                  onChange={(e) => setEventData(prev => ({ ...prev, eventName: e.target.value }))}
                  placeholder="Name your event"
                  className="text-5xl font-light text-white/80 bg-transparent border-none outline-none placeholder-white/40 w-full focus:text-white transition-colors"
                />
              </div>

              {/* Phone Input Box */}
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 mb-4 border border-white/20">
                <div className="flex items-center gap-4">
                  <Smartphone className="w-5 h-5 text-white/70" />
                  <input
                    type="tel"
                    value={eventData.phoneNumber}
                    onChange={(e) => setEventData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                    placeholder="Enter phone number to save the draft"
                    className="flex-1 bg-transparent border-none outline-none text-white/90 placeholder-white/50 text-base"
                  />
                  <button
                    onClick={handleSaveDraft}
                    disabled={loading}
                    className="p-2 hover:bg-white/10 rounded-lg transition-all disabled:opacity-50"
                  >
                    <ArrowRight className="w-5 h-5 text-white/60" />
                  </button>
                </div>
              </div>

              {/* Form Fields Box */}
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/20 space-y-5">
                <div
                  onClick={() => toggleModal('showDatePicker')}
                  className="flex items-center gap-4 pb-4 border-b border-white/20 cursor-pointer hover:bg-white/5 p-2 -mx-2 rounded transition-all"
                >
                  <Calendar className="w-5 h-5 text-white/60" />
                  <input
                    type="text"
                    value={eventData.dateTime}
                    readOnly
                    placeholder="Click to select date and time"
                    className="flex-1 bg-transparent border-none outline-none text-white/90 placeholder-white/50 text-base cursor-pointer"
                  />
                </div>

                <div className="flex items-center gap-4 pb-4 border-b border-white/20">
                  <MapPin className="w-5 h-5 text-red-300/70" />
                  <input
                    type="text"
                    value={eventData.location}
                    onChange={(e) => setEventData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Location"
                    className="flex-1 bg-transparent border-none outline-none text-white/90 placeholder-white/50 text-base"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <DollarSign className="w-5 h-5 text-yellow-300/70" />
                  <input
                    type="text"
                    value={eventData.cost}
                    onChange={(e) => setEventData(prev => ({ ...prev, cost: e.target.value }))}
                    placeholder="Cost per person"
                    className="flex-1 bg-transparent border-none outline-none text-white/90 placeholder-white/50 text-base"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/20">
                <textarea
                  value={eventData.description}
                  onChange={(e) => setEventData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your event"
                  rows={3}
                  className="w-full bg-transparent border-none outline-none text-white/90 placeholder-white/50 resize-none text-base"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <button
                  onClick={() => toggleModal('showCapacityModal')}
                  className="flex items-center gap-2 px-6 py-3 bg-white/15 backdrop-blur-md rounded-full text-white/90 hover:text-white hover:bg-white/20 transition-all border border-white/20 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Capacity {eventData.capacity?.maxGuests ? `(${eventData.capacity.maxGuests})` : ''}
                </button>
                <button
                  onClick={() => toggleModal('showPhotoModal')}
                  className="flex items-center gap-2 px-6 py-3 bg-white/15 backdrop-blur-md rounded-full text-white/90 hover:text-white hover:bg-white/20 transition-all border border-white/20 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Photo gallery {eventData.photos?.length ? `(${eventData.photos.length})` : ''}
                </button>
                <button
                  onClick={() => toggleModal('showLinksModal')}
                  className="flex items-center gap-2 px-6 py-3 bg-white/15 backdrop-blur-md rounded-full text-white/90 hover:text-white hover:bg-white/20 transition-all border border-white/20 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Links {eventData.socialLinks?.length ? `(${eventData.socialLinks.length})` : ''}
                </button>
                <button
                  onClick={() => setShowMore(!showMore)}
                  className="px-6 py-3 text-white/40 hover:text-white/60 transition-colors text-sm"
                >
                  Show more
                </button>
              </div>

              {/* Customize Section */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-6 border border-white/20">
                <div className="flex items-center justify-between mb-8">
                  <Megaphone className="w-8 h-8 text-white/40" />
                  <Dices className="w-8 h-8 text-white/40" />
                  <Users className="w-8 h-8 text-white/40" />
                  <ImageIcon className="w-8 h-8 text-white/40" />
                </div>
                <h3 className="text-xl font-light text-white/80 text-center mb-3">
                  Customize your<br />event your way
                </h3>
                <p className="text-right text-3xl font-light text-white/25 mb-6">RSVP</p>
                <button
                  onClick={() => toggleModal('showCustomizeModal')}
                  className="w-full py-3 bg-white/15 backdrop-blur-sm rounded-xl text-white/90 hover:text-white font-medium hover:bg-white/20 transition-all flex items-center justify-center gap-2 border border-white/20 mb-4"
                >
                  <Wand2 className="w-4 h-4" />
                  Customize (Modules Ready)
                </button>

                {/* Display Active Modules */}
                {eventData.customModules && eventData.customModules.length > 0 && (
                  <div className="mt-4 p-4 bg-blue-500/10 border border-blue-400/30 rounded-lg">
                    <p className="text-blue-300 text-sm font-medium mb-2">🎯 Active Modules:</p>
                    <div className="flex flex-wrap gap-2">
                      {eventData.customModules.map(moduleId => {
                        const moduleNames: { [key: string]: string } = {
                          '1': 'RSVP Form',
                          '2': 'Guest List',
                          '3': 'Live Updates'
                        };
                        return (
                          <span key={moduleId} className="px-3 py-1 bg-blue-500/30 text-blue-200 rounded-full text-xs font-medium">
                            ✓ {moduleNames[moduleId]}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Go Live Button */}
              <button
                onClick={handleGoLive}
                disabled={loading}
                className="w-full py-5 bg-white/20 backdrop-blur-md rounded-2xl text-white font-bold text-lg hover:bg-white/30 transition-all flex items-center justify-center gap-2 border border-white/40 disabled:opacity-50"
              >
                <Rocket className="w-5 h-5" />
                <span className="text-green-300">Go live</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
