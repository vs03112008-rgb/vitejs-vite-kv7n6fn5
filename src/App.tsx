import { useState, useRef, useCallback } from 'react';

const uid = () => Math.random().toString(36).slice(2);
const readAsDataURL = (file: File) =>
  new Promise((res) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.readAsDataURL(file);
  });

// ── Icons ─────────────────────────────────────────────────────────────────────
const Ico = ({
  d,
  size = 22,
  color = 'currentColor',
  fill = 'none',
  sw = 2,
  ...p
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke={color}
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...p}
  >
    <path d={d} />
  </svg>
);
const StarIcon = (p) => (
  <Ico
    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
    {...p}
  />
);
const TrashIcon = (p) => (
  <Ico
    d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"
    {...p}
  />
);
const ImgIcon = (p) => (
  <Ico
    d="M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z"
    {...p}
  />
);
const EditIcon = (p) => (
  <Ico
    d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1  1-4 9.5-9.5z"
    {...p}
  />
);
const SearchIcon = (p) => (
  <Ico d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" {...p} />
);
const BackIcon = (p) => <Ico d="M19 12H5M12 5l-7 7 7 7" {...p} />;
const RestoreIcon = (p) => (
  <Ico
    d="M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 005.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 013.51 15"
    {...p}
  />
);
const DeleteIcon = (p) => <Ico d="M18 6L6 18M6 6l12 12" {...p} />;
const MoreIcon = (p) => <Ico d="M12 5v.01M12 12v.01M12 19v.01" sw={3} {...p} />;
const PlusIcon = (p) => <Ico d="M12 5v14M5 12h14" {...p} />;
const PlayIcon = (p) => (
  <Ico d="M5 3l14 9-14 9V3z" fill="currentColor" {...p} />
);
const SshotIcon = (p) => (
  <Ico
    d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v2M9 9h12v12H9V9z"
    {...p}
  />
);
const ClockIcon = (p) => (
  <Ico
    d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 6v6l4 2"
    {...p}
  />
);
const ArchiveIcon = (p) => (
  <Ico d="M21 8v13H3V8M23 3H1v5h22V3zM10 12h4" {...p} />
);
const LockIcon = (p) => (
  <Ico
    d="M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zM7 11V7a5 5 0 0110 0v4"
    {...p}
  />
);
const BellIcon = (p) => (
  <Ico
    d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"
    {...p}
  />
);

const CollIcon = (p) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

const GPLogo = () => (
  <svg width={28} height={28} viewBox="0 0 24 24">
    <path d="M6 12a6 6 0 0 1 6-6v6H6Z" fill="#EA4335" />
    <path d="M6 6a6 6 0 0 1 6 6H6V6Z" fill="#EA4335" />
    <path d="M12 6a6 6 0 0 1 6 6h-6V6Z" fill="#4285F4" />
    <path d="M18 6a6 6 0 0 1-6 6v-6h6Z" fill="#4285F4" />
    <path d="M18 12a6 6 0 0 1-6 6v-6h6Z" fill="#34A853" />
    <path d="M18 18a6 6 0 0 1-6-6h6v6Z" fill="#34A853" />
    <path d="M12 18a6 6 0 0 1-6-6h6v6Z" fill="#FBBC05" />
    <path d="M6 18a6 6 0 0 1 6-6v6H6Z" fill="#FBBC05" />
  </svg>
);

const Avatar = () => (
  <div style={{ position: 'relative', width: 32, height: 32 }}>
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: 'linear-gradient(135deg,#3254a8, #7332a8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontWeight: 600,
        fontSize: 13,
      }}
    >
      V
    </div>
    <div
      style={{
        position: 'absolute',
        bottom: -2,
        right: -2,
        width: 12,
        height: 12,
        borderRadius: '50%',
        background: '#EA4335',
        border: '2px solid #fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span style={{ color: '#fff', fontSize: 7, fontWeight: 700 }}>!</span>
    </div>
  </div>
);

const FourTile = ({ imgs, onClick }: { imgs: any[]; onClick?: () => void }) => (
  <div
    onClick={onClick}
    style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gridTemplateRows: '1fr 1fr',
      gap: 3,
      borderRadius: 24,
      overflow: 'hidden',
      width: '100%',
      height: 165,
      background: '#f1f3f4',
      cursor: onClick ? 'pointer' : 'default',
    }}
  >
    {[0, 1, 2, 3].map((i) =>
      imgs[i] ? (
        <img
          key={i}
          src={imgs[i].src || imgs[i]}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <div key={i} style={{ background: '#eef1f6' }} />
      )
    )}
  </div>
);

const PeopleGrid = ({
  people,
  onUpload,
  onClickCard,
}: {
  people: string[];
  onUpload: (srcs: string[]) => void;
  onClickCard: (p: { src: string }) => void;
}) => {
  const ref = useRef<HTMLInputElement>(null);
  const fallbacks = [
    { bg: 'linear-gradient(135deg,#f9a8d4,#ec4899)', letter: 'A' },
    { bg: 'linear-gradient(135deg,#c084fc,#7c3aed)', letter: 'B' },
    { bg: 'linear-gradient(135deg,#6ee7b7,#059669)', letter: 'C' },
    { bg: 'linear-gradient(135deg,#fde68a,#d97706)', letter: 'D' },
  ];
  return (
    <>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={async (e) => {
          const files = Array.from(e.target.files).slice(0, 4);
          const srcs = await Promise.all(files.map(readAsDataURL));
          onUpload(srcs);
        }}
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: '1fr 1fr',
          gap: 6,
          width: '100%',
          height: 165,
          borderRadius: 24,
          background: '#f1f3f4',
          padding: 8,
          boxSizing: 'border-box',
          cursor: 'pointer',
        }}
        onClick={() => ref.current?.click()}
      >
        {[0, 1, 2, 3].map((i) =>
          people[i] ? (
            <img
              key={i}
              src={people[i]}
              alt=""
              onClick={(e) => {
                e.stopPropagation();
                onClickCard({ src: people[i] });
              }}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '50%',
              }}
            />
          ) : (
            <div
              key={i}
              style={{
                background: fallbacks[i].bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 'bold',
                borderRadius: '50%',
                fontSize: 14,
              }}
            >
              {fallbacks[i].letter}
            </div>
          )
        )}
      </div>
    </>
  );
};

// ── Layout Style Configurations ───────────────────────────────────────────────
const wrap = {
  width: '100%',
  maxWidth: 430,
  height: '100vh',
  margin: '0 auto',
  background: '#fff',
  display: 'flex',
  flexDirection: 'column' as const,
  boxShadow: '0 0 20px rgba(0,0,0,0.1)',
  position: 'relative',
  overflow: 'hidden',
};

const iconBtn = {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 6,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const chipBtn = {
  background: '#f1f3f4',
  border: 'none',
  borderRadius: 16,
  padding: '6px 12px',
  fontSize: 13,
  fontFamily: "'Google Sans', Roboto, sans-serif",
  color: '#3c4043',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  whiteSpace: 'nowrap',
};

const darkActionBtn = {
  flex: 1,
  background: 'rgba(255,255,255,0.1)',
  border: 'none',
  borderRadius: 24,
  padding: '12px',
  color: '#fff',
  fontSize: 14,
  fontWeight: 500,
  fontFamily: "'Google Sans', Roboto, sans-serif",
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
};

const collectionCard = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: 6,
  cursor: 'pointer',
};

const cardTitle = {
  fontSize: 14,
  fontFamily: 'Roboto, sans-serif',
  color: '#4a4a4a',
  paddingLeft: 4,
};

const pillButton = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '10px 16px',
  border: '1px solid #dadce0',
  borderRadius: 24,
  background: '#fff',
  cursor: 'pointer',
  fontSize: 14,
  fontWeight: 500,
  fontFamily: "'Google Sans', Roboto, sans-serif",
  color: '#1f1f1f',
  width: '100%',
  boxSizing: 'border-box',
};

const listItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 20,
  padding: '14px 20px',
  cursor: 'pointer',
};

const listItemTitle = {
  fontSize: 15,
  fontFamily: "'Google Sans', Roboto, sans-serif",
  color: '#1f1f1f',
};

// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState('collections');
  const [binPhotos, setBinPhotos] = useState([]);
  const [allPhotos, setAllPhotos] = useState([]);
  const [albumPhotos, setAlbumPhotos] = useState([]);
  const [devicePhotos, setDevicePhotos] = useState([]);
  const [docPhotos, setDocPhotos] = useState([]);
  const [momentsPhoto, setMomentsPhoto] = useState(null);
  const [peopleImgs, setPeopleImgs] = useState([]);
  const [selectedBinPhoto, setSelectedBinPhoto] = useState(null);
  const [viewerPhoto, setViewerPhoto] = useState(null);
  const [personPage, setPersonPage] = useState(null);
  const [personPhotos, setPersonPhotos] = useState([]);

  const fileRef = useRef<HTMLInputElement>(null);
  const binFileRef = useRef<HTMLInputElement>(null);
  const albumRef = useRef<HTMLInputElement>(null);
  const deviceRef = useRef<HTMLInputElement>(null);
  const docRef = useRef<HTMLInputElement>(null);
  const momentsRef = useRef<HTMLInputElement>(null);
  const personRef = useRef<HTMLInputElement>(null);
  const topHeaderRef = useRef<HTMLInputElement>(null);

  const toItems = async (files: FileList | File[], daysLeft?: number) =>
    Promise.all(
      Array.from(files).map(async (f) => ({
        id: uid(),
        src: await readAsDataURL(f),
        daysLeft,
        label: f.name.replace(/\.[^.]+$/, ''),
      }))
    );

  const handleUpload = useCallback(async (files) => {
    const items = await toItems(files);
    setAllPhotos((p) => [...items, ...p]);
  }, []);

  const handleBinUpload = useCallback(async (files) => {
    const items = await toItems(files, 1);
    setBinPhotos((p) => [...items, ...p]);
  }, []);

  const handleAlbum = useCallback(async (files) => {
    const items = await toItems(files);
    setAlbumPhotos((p) => [...items, ...p]);
  }, []);

  const handleDevice = useCallback(async (files) => {
    const items = await toItems(files);
    setDevicePhotos((p) => [...items, ...p]);
  }, []);

  const handleDocs = useCallback(async (files) => {
    const items = await toItems(files);
    setDocPhotos((p) => [...items, ...p]);
  }, []);

  const handleMoments = useCallback(async (files) => {
    const items = await toItems(files);
    if (items.length) setMomentsPhoto(items[0].src);
  }, []);

  const handlePersonPhotos = useCallback(async (files) => {
    const items = await toItems(files);
    setPersonPhotos((p) => [...items, ...p]);
  }, []);

  const restorePhoto = (id) => {
    const photo = binPhotos.find((p) => p.id === id);
    if (photo) {
      setAllPhotos((p) => [{ ...photo, daysLeft: undefined }, ...p]);
    }
    setBinPhotos((p) => p.filter((p) => p.id !== id));
    setSelectedBinPhoto(null);
  };

  const deletePhoto = (id) => {
    setBinPhotos((p) => p.filter((p) => p.id !== id));
    setSelectedBinPhoto(null);
  };

  const goBack = () => {
    if (selectedBinPhoto) {
      setSelectedBinPhoto(null);
      return;
    }
    if (personPage) {
      setPersonPage(null);
      return;
    }
    if (page === 'bin') {
      setPage('collections');
      return;
    }
    if (viewerPhoto) {
      setViewerPhoto(null);
      return;
    }
    setPage('collections');
  };

  const BottomNav = () => (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 430,
        background: '#fff',
        borderTop: '1px solid #eef1f6',
        display: 'flex',
        padding: '8px 0 12px',
        zIndex: 100,
      }}
    >
      {[
        { label: 'Photos', icon: <ImgIcon size={22} />, key: 'photos' },
        {
          label: 'Collections',
          icon: <CollIcon size={22} />,
          key: 'collections',
        },
        { label: 'Create', icon: <EditIcon size={22} />, key: 'create' },
        { label: 'Search', icon: <SearchIcon size={22} />, key: 'search' },
      ].map(({ label, icon, key }) => {
        const active =
          page === key ||
          (page === 'bin' && key === 'collections') ||
          (personPage && key === 'collections');
        return (
          <button
            key={key}
            onClick={() => {
              if (key !== 'create' && key !== 'search') {
                setPersonPage(null);
                setPage(key);
              }
            }}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              color: active ? '#1a73e8' : '#5f6368',
              fontFamily: "'Google Sans', Roboto, sans-serif",
              fontSize: 11,
            }}
          >
            {icon}
            <span style={{ fontWeight: active ? 600 : 400 }}>{label}</span>
          </button>
        );
      })}
    </nav>
  );

  // ── SINGLE PHOTO FULL VIEW ────────────────────────────────────────────────
  if (viewerPhoto) {
    return (
      <div style={{ ...wrap, background: '#000' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px',
          }}
        >
          <button onClick={() => setViewerPhoto(null)} style={iconBtn}>
            <BackIcon color="#fff" size={22} />
          </button>
          <button style={iconBtn}>
            <MoreIcon color="#fff" size={22} />
          </button>
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={viewerPhoto.src}
            alt=""
            style={{
              maxWidth: '100%',
              maxHeight: '75vh',
              objectFit: 'contain',
            }}
          />
        </div>
      </div>
    );
  }

  // ── DETAILED BIN PHOTO VIEW (RESTORE / DELETE SCREEN) ─────────────────────
  if (selectedBinPhoto) {
    const photoObj = binPhotos.find((p) => p.id === selectedBinPhoto);
    if (photoObj) {
      return (
        <div style={{ ...wrap, background: '#202124' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '14px 16px',
            }}
          >
            <button onClick={() => setSelectedBinPhoto(null)} style={iconBtn}>
              <BackIcon color="#fff" size={22} />
            </button>
          </div>
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 16px',
            }}
          >
            <img
              src={photoObj.src}
              alt=""
              style={{
                maxWidth: '100%',
                maxHeight: '60vh',
                objectFit: 'contain',
              }}
            />
          </div>
          <div
            style={{
              padding: '20px 24px 32px',
              textAlign: 'center',
              color: '#fff',
              fontSize: 14,
              fontFamily: 'Roboto, sans-serif',
            }}
          >
            <div style={{ marginBottom: 24, color: '#e8eaed' }}>
              1 day remaining until permanently deleted
            </div>
            <div style={{ display: 'flex', gap: 16 }}>
              <button
                onClick={() => restorePhoto(photoObj.id)}
                style={darkActionBtn}
              >
                <RestoreIcon color="#fff" size={18} /> Restore
              </button>
              <button
                onClick={() => deletePhoto(photoObj.id)}
                style={darkActionBtn}
              >
                <DeleteIcon color="#fff" size={18} /> Delete
              </button>
            </div>
          </div>
        </div>
      );
    }
  }

  // ── BIN VIEW ──────────────────────────────────────────────────────────────
  if (page === 'bin') {
    return (
      <div style={wrap}>
        <input
          ref={binFileRef}
          type="file"
          accept="image/*,video/*"
          multiple
          style={{ display: 'none' }}
          onChange={(e) => handleBinUpload(e.target.files)}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px 4px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button onClick={goBack} style={iconBtn}>
              <BackIcon color="#202124" size={22} />
            </button>
            <span
              style={{
                fontSize: 18,
                fontWeight: 500,
                fontFamily: "'Google Sans', Roboto, sans-serif",
                color: '#202124',
              }}
            >
              Bin
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button onClick={() => binFileRef.current?.click()} style={chipBtn}>
              + Add
            </button>
            <span
              style={{
                color: '#1a73e8',
                fontSize: 15,
                fontFamily: "'Google Sans', Roboto, sans-serif",
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Select
            </span>
            <button style={iconBtn}>
              <MoreIcon color="#202124" size={22} />
            </button>
          </div>
        </div>

        <div
          style={{
            padding: '0 16px 16px',
            color: '#5f6368',
            fontSize: 13,
            fontFamily: "'Google Sans', Roboto, sans-serif",
            lineHeight: 1.5,
          }}
        >
          Backed up items will be permanently deleted after 60 days in the bin.
          Items that aren't backed up will be deleted after 30 days.{' '}
          <span style={{ color: '#1a73e8' }}>Learn more</span>
        </div>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: 2,
            paddingBottom: 80,
            paddingLeft: 2,
            paddingRight: 2,
          }}
        >
          {binPhotos.length === 0 ? (
            <div
              style={{
                gridColumn: 'span 3',
                padding: 40,
                textAlign: 'center',
                color: '#5f6368',
                fontFamily: 'sans-serif',
              }}
            >
              <div>
                Bin is completely empty. Click "+ Add" to populate items.
              </div>
            </div>
          ) : (
            binPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedBinPhoto(photo.id)}
                style={{
                  position: 'relative',
                  aspectRatio: '1',
                  cursor: 'pointer',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 4,
                    right: 4,
                    background: 'rgba(0,0,0,.65)',
                    borderRadius: 4,
                    padding: '2px 5px',
                    color: '#fff',
                    fontSize: 9,
                    fontFamily: "'Google Sans', Roboto, sans-serif",
                  }}
                >
                  1d left
                </div>
              </div>
            ))
          )}
        </div>
        <BottomNav />
      </div>
    );
  }

  // ── PHOTOS TAB ────────────────────────────────────────────────────────────
  if (page === 'photos') {
    return (
      <div style={wrap}>
        <input
          ref={fileRef}
          type="file"
          accept="image/*,video/*"
          multiple
          style={{ display: 'none' }}
          onChange={(e) => handleUpload(e.target.files)}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 16px 8px',
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              fontFamily: "'Google Sans', Roboto, sans-serif",
            }}
          >
            Google Photos
          </span>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button onClick={() => fileRef.current?.click()} style={iconBtn}>
              <PlusIcon color="#202124" />
            </button>
            <Avatar />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
          {allPhotos.length === 0 ? (
            <div
              style={{
                padding: 40,
                textAlign: 'center',
                color: '#5f6368',
                fontFamily: 'sans-serif',
              }}
            >
              <ImgIcon size={48} color="#dadce0" style={{ marginBottom: 12 }} />
              <div>
                No photos uploaded yet. Click the + icon above to start.
              </div>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3,1fr)',
                gap: 2,
                padding: '0 2px',
              }}
            >
              {allPhotos.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setViewerPhoto(photo)}
                  style={{
                    aspectRatio: '1',
                    cursor: 'pointer',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={photo.src}
                    alt=""
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
        <BottomNav />
      </div>
    );
  }

  // ── COLLECTIONS TAB ────────────────
  return (
    <div style={wrap}>
      <input
        ref={topHeaderRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => handleUpload(e.target.files)}
      />
      <input
        ref={albumRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => handleAlbum(e.target.files)}
      />
      <input
        ref={deviceRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => handleDevice(e.target.files)}
      />
      <input
        ref={docRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => handleDocs(e.target.files)}
      />
      <input
        ref={momentsRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => handleMoments(e.target.files)}
      />

      {/* Top Header Row */}
      <div
        onClick={() => topHeaderRef.current?.click()}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px 8px',
          cursor: 'pointer',
        }}
      >
        <GPLogo />
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <PlusIcon color="#5f6368" size={22} />
          <BellIcon color="#5f6368" size={22} />
          <Avatar />
        </div>
      </div>

      {/* Scrollable Container Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 100px' }}>
        {/* Row of Action Quick Pill Buttons */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            margin: '12px 0 6px',
          }}
        >
          <button style={pillButton}>
            <StarIcon color="#1a73e8" size={20} /> Favourites
          </button>
          <button onClick={() => setPage('bin')} style={pillButton}>
            <TrashIcon color="#1a73e8" size={20} /> Bin
          </button>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            margin: '0 0 16px',
          }}
        >
          <button style={pillButton}>🌸 Pins</button>
          <button style={pillButton}>
            <ImgIcon color="#1a73e8" size={20} /> Pictures
          </button>
        </div>

        {/* Categories Grid */}
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
        >
          {/* 1. Albums Card */}
          <div style={collectionCard} onClick={() => albumRef.current?.click()}>
            <FourTile imgs={albumPhotos} />
            <div style={cardTitle}>Albums</div>
          </div>

          {/* 2. On This Device Card */}
          <div
            style={collectionCard}
            onClick={() => deviceRef.current?.click()}
          >
            <FourTile imgs={devicePhotos} />
            <div style={cardTitle}>On this device</div>
          </div>

          {/* 3. People Card */}
          <div style={collectionCard}>
            <PeopleGrid
              people={peopleImgs}
              onUpload={(srcs) =>
                setPeopleImgs((p) => [...srcs, ...p].slice(0, 4))
              }
              onClickCard={setPersonPage}
            />
            <div style={cardTitle}>People</div>
          </div>

          {/* 4. Documents Card */}
          <div style={collectionCard} onClick={() => docRef.current?.click()}>
            <FourTile imgs={docPhotos} />
            <div style={cardTitle}>Documents</div>
          </div>

          {/* 5. Moments Card */}
          <div
            style={collectionCard}
            onClick={() => momentsRef.current?.click()}
          >
            <div
              style={{
                width: '100%',
                height: 165,
                borderRadius: 24,
                overflow: 'hidden',
                background: '#f1f3f4',
              }}
            >
              {momentsPhoto ? (
                <img
                  src={momentsPhoto}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: '#eef1f6',
                  }}
                />
              )}
            </div>
            <div style={cardTitle}>Moments</div>
          </div>
        </div>

        {/* Divider spacing */}
        <div style={{ height: 24 }} />

        {/* Lower Utility Lists Column */}
        <div style={{ display: 'flex', flexDirection: 'column' as const }}>
          <div style={listItemStyle}>
            <SshotIcon color="#5f6368" />
            <span style={listItemTitle}>Screenshots</span>
          </div>
          <div style={listItemStyle}>
            <PlayIcon size={20} color="#5f6368" fill="none" />
            <span style={listItemTitle}>Videos</span>
          </div>
          <div style={listItemStyle}>
            <ClockIcon color="#5f6368" />
            <span style={listItemTitle}>Recently added</span>
          </div>
          <div style={listItemStyle}>
            <ArchiveIcon color="#5f6368" />
            <span style={listItemTitle}>Archive</span>
          </div>
          <div style={listItemStyle}>
            <LockIcon color="#5f6368" />
            <span style={listItemTitle}>Locked</span>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
