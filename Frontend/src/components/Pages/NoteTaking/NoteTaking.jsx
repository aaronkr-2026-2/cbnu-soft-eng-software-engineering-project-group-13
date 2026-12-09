import { Trash2, Pin, Plus, Image as ImageIcon, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { notesService } from '../../../utils/api';
import { useAuth } from '../../../context/AuthContext';

const getNoteId = (note) => note?._id || note?.id;

const NoteTaking = () => {
    const { user, authLoading } = useAuth();

    const [notes, setNotes] = useState([]);
    const [isLoadingNotes, setIsLoadingNotes] = useState(true);

    // State for new note input box expansion & data
    const [isExpanded, setIsExpanded] = useState(false);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState('');
    const [isSavingNew, setIsSavingNew] = useState(false);

    // State for active popup modal editing
    const [activeNote, setActiveNote] = useState(null);

    const inputRef = useRef(null);
    const fileInputRef = useRef(null);
    const modalFileInputRef = useRef(null);
    const modalTextareaRef = useRef(null);
    const updateTimerRef = useRef(null);
    const pendingPatchRef = useRef(null);

    // Load notes from MongoDB when user is authenticated
    useEffect(() => {
        if (authLoading) return;

        let active = true;

        const fetchNotes = async () => {
            if (!user) {
                if (active) {
                    setNotes([]);
                    setIsLoadingNotes(false);
                }
                return;
            }

            setIsLoadingNotes(true);
            try {
                const data = await notesService.getAll();
                if (active) {
                    setNotes(Array.isArray(data) ? data : []);
                }
            } catch (error) {
                console.error('Failed to load notes:', error);
                if (active) {
                    toast.error(error?.message || 'Failed to load notes from database.');
                }
            } finally {
                if (active) {
                    setIsLoadingNotes(false);
                }
            }
        };

        fetchNotes();

        return () => {
            active = false;
        };
    }, [user, authLoading]);

    // Clean up any pending debounced update timer on unmount
    useEffect(() => {
        return () => {
            if (updateTimerRef.current) {
                clearTimeout(updateTimerRef.current);
            }
        };
    }, []);

    // Auto-resize modal textarea based on content height
    useEffect(() => {
        if (modalTextareaRef.current && activeNote) {
            modalTextareaRef.current.style.height = 'auto';
            modalTextareaRef.current.style.height = `${modalTextareaRef.current.scrollHeight}px`;
        }
    }, [activeNote?.content, activeNote]);

    const flushPendingUpdate = useCallback(async () => {
        if (updateTimerRef.current) {
            clearTimeout(updateTimerRef.current);
            updateTimerRef.current = null;
        }

        const pending = pendingPatchRef.current;
        pendingPatchRef.current = null;

        if (!pending) return;

        try {
            const updatedFromDb = await notesService.update(pending.id, pending.payload);
            const targetId = getNoteId(updatedFromDb) || pending.id;
            setNotes((prev) =>
                prev.map((note) => (getNoteId(note) === targetId ? updatedFromDb : note))
            );
        } catch (error) {
            console.error('Failed to update note:', error);
            toast.error(error?.message || 'Could not save note changes.');
        }
    }, []);

    const scheduleNoteUpdate = useCallback(
        (id, payload) => {
            if (!id) return;
            pendingPatchRef.current = {
                id,
                payload: {
                    ...(pendingPatchRef.current?.id === id ? pendingPatchRef.current.payload : {}),
                    ...payload,
                },
            };

            if (updateTimerRef.current) {
                clearTimeout(updateTimerRef.current);
            }

            updateTimerRef.current = setTimeout(() => {
                flushPendingUpdate();
            }, 450);
        },
        [flushPendingUpdate]
    );

    // Convert uploaded image to Base64 for new note creation
    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setImage(reader.result);
        };
        reader.readAsDataURL(file);
    };

    // Convert uploaded image to Base64 for active modal note
    const handleModalImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file || !activeNote) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            const updated = { ...activeNote, image: reader.result };
            setActiveNote(updated);
            updateNoteInList(updated);
            scheduleNoteUpdate(getNoteId(updated), { image: reader.result });
        };
        reader.readAsDataURL(file);
    };

    const handleAddNote = async () => {
        if (isSavingNew) return;

        const trimmedTitle = title.trim();
        const trimmedContent = content.trim();

        if (!trimmedTitle && !trimmedContent && !image) {
            setIsExpanded(false);
            return;
        }

        setIsSavingNew(true);
        try {
            const createdNote = await notesService.create({
                title: trimmedTitle || 'Untitled',
                content: trimmedContent,
                image,
                pinned: false,
            });

            setNotes((prev) => [createdNote, ...prev]);
            resetForm();
            toast.success('Note saved!');
        } catch (error) {
            console.error('Failed to create note:', error);
            toast.error(error?.message || 'Failed to save note.');
        } finally {
            setIsSavingNew(false);
        }
    };

    const resetForm = () => {
        setTitle('');
        setContent('');
        setImage('');
        setIsExpanded(false);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    // Click outside listener to auto-close the create note form
    useEffect(() => {
        function handleClickOutside(event) {
            if (inputRef.current && !inputRef.current.contains(event.target)) {
                if (title.trim() || content.trim() || image) {
                    handleAddNote();
                } else {
                    setIsExpanded(false);
                }
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [title, content, image, isSavingNew]);

    const handleDeleteNote = async (id, e) => {
        if (e) e.stopPropagation();
        if (!id) return;

        const previousNotes = notes;
        setNotes((prev) => prev.filter((note) => getNoteId(note) !== id));
        if (activeNote && getNoteId(activeNote) === id) {
            if (pendingPatchRef.current?.id === id) {
                pendingPatchRef.current = null;
            }
            setActiveNote(null);
        }

        try {
            await notesService.remove(id);
            toast.success('Note deleted.');
        } catch (error) {
            console.error('Failed to delete note:', error);
            setNotes(previousNotes);
            toast.error(error?.message || 'Failed to delete note.');
        }
    };

    const handleTogglePin = async (id, e) => {
        if (e) e.stopPropagation();
        if (!id) return;

        const target = notes.find((note) => getNoteId(note) === id);
        if (!target) return;

        const nextPinned = !target.pinned;
        const previousNotes = notes;

        setNotes((prev) =>
            prev.map((note) => (getNoteId(note) === id ? { ...note, pinned: nextPinned } : note))
        );
        if (activeNote && getNoteId(activeNote) === id) {
            setActiveNote((prev) => (prev ? { ...prev, pinned: nextPinned } : null));
        }

        try {
            const updated = await notesService.update(id, { pinned: nextPinned });
            setNotes((prev) =>
                prev.map((note) => (getNoteId(note) === id ? updated : note))
            );
        } catch (error) {
            console.error('Failed to toggle pin:', error);
            setNotes(previousNotes);
            if (activeNote && getNoteId(activeNote) === id) {
                setActiveNote((prev) => (prev ? { ...prev, pinned: !nextPinned } : null));
            }
            toast.error(error?.message || 'Could not update pin status.');
        }
    };

    const updateNoteInList = (updatedNote) => {
        const targetId = getNoteId(updatedNote);
        setNotes((prev) =>
            prev.map((note) => (getNoteId(note) === targetId ? updatedNote : note))
        );
    };

    const handleCloseModal = async () => {
        await flushPendingUpdate();
        setActiveNote(null);
    };

    const pinnedNotes = notes.filter((n) => n.pinned);
    const otherNotes = notes.filter((n) => !n.pinned);

    return (
        <div className="min-h-screen bg-[#1c1d22] text-gray-200 font-sans flex flex-col selection:bg-gray-700 selection:text-white">
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 flex flex-col items-center">
                {/* Note Input Box */}
                <div
                    ref={inputRef}
                    className="w-full max-w-xl bg-[#282a30] rounded-xl border border-gray-700/60 shadow-lg overflow-hidden transition-all duration-200 mb-10"
                >
                    {isExpanded ? (
                        <div className="p-4 flex flex-col space-y-3">
                            {/* Image Preview inside input area */}
                            {image && (
                                <div className="relative group max-h-60 overflow-hidden rounded-lg">
                                    <img
                                        src={image}
                                        alt="Preview"
                                        className="w-full object-cover rounded-lg"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setImage('')}
                                        className="absolute top-2 right-2 p-1 bg-black/60 hover:bg-black/80 text-white rounded-full transition"
                                        title="Remove image"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            )}

                            <input
                                type="text"
                                placeholder="Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="bg-transparent text-white placeholder-gray-400 font-medium text-lg outline-none w-full"
                                autoFocus
                            />
                            <textarea
                                placeholder="Take a note..."
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                rows={3}
                                className="bg-transparent text-gray-200 placeholder-gray-400 text-sm outline-none resize-none w-full leading-relaxed"
                            />

                            <div className="flex items-center justify-between pt-2 border-t border-gray-700/40">
                                <div className="flex items-center space-x-2 text-gray-400">
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleImageUpload}
                                        accept="image/*"
                                        className="hidden"
                                    />
                                    <button
                                        type="button"
                                        title="Add image"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="p-1.5 hover:bg-gray-700/50 hover:text-gray-200 rounded-full transition"
                                    >
                                        <ImageIcon size={18} />
                                    </button>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        disabled={isSavingNew}
                                        className="px-4 py-1.5 text-xs font-semibold text-gray-300 hover:bg-gray-700/50 rounded-lg transition disabled:opacity-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleAddNote}
                                        disabled={isSavingNew}
                                        className="px-4 py-1.5 text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 rounded-lg shadow transition disabled:opacity-50"
                                    >
                                        {isSavingNew ? 'Saving...' : 'Done'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div
                            onClick={() => setIsExpanded(true)}
                            className="flex items-center justify-between px-4 py-3 cursor-text text-gray-400"
                        >
                            <span className="text-sm font-medium">Take a note...</span>
                            <div className="flex items-center space-x-3 text-gray-400">
                                <button
                                    type="button"
                                    className="p-1 hover:text-gray-200 transition"
                                >
                                    <Plus size={18} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="w-full space-y-8">
                    {isLoadingNotes ? (
                        <div className="flex justify-center py-20">
                            <span className="loading loading-spinner loading-lg text-blue-500" />
                        </div>
                    ) : (
                        <>
                            {/* Pinned Notes Section */}
                            {pinnedNotes.length > 0 && (
                                <div>
                                    <h2 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-3 px-1">
                                        PINNED
                                    </h2>
                                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                                        {pinnedNotes.map((note) => (
                                            <NoteCard
                                                key={getNoteId(note)}
                                                note={note}
                                                onDelete={handleDeleteNote}
                                                onTogglePin={handleTogglePin}
                                                onClick={() => setActiveNote(note)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Other Notes Section */}
                            {otherNotes.length > 0 && (
                                <div>
                                    {pinnedNotes.length > 0 && (
                                        <h2 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-3 px-1">
                                            OTHERS
                                        </h2>
                                    )}
                                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                                        {otherNotes.map((note) => (
                                            <NoteCard
                                                key={getNoteId(note)}
                                                note={note}
                                                onDelete={handleDeleteNote}
                                                onTogglePin={handleTogglePin}
                                                onClick={() => setActiveNote(note)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Empty State */}
                            {notes.length === 0 && (
                                <div className="text-center py-20 text-gray-500">
                                    <p className="text-lg">No notes yet. Take a note above!</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </main>

            {/* Google Keep Responsive Dynamic Modal */}
            {activeNote && (
                <div
                    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={handleCloseModal}
                >
                    <div
                        className="bg-[#282a30] border border-gray-700/80 rounded-2xl max-w-2xl w-full p-5 shadow-2xl relative flex flex-col max-h-[88vh] overflow-hidden transition-all duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Scrollable Content Container */}
                        <div className="overflow-y-auto pr-1 flex-1 space-y-3 custom-scrollbar">
                            {/* Modal Image */}
                            {activeNote.image && (
                                <div className="relative group max-h-96 overflow-hidden rounded-lg mb-2">
                                    <img
                                        src={activeNote.image}
                                        alt="Note Attachment"
                                        className="w-full object-cover"
                                    />
                                    <button
                                        onClick={() => {
                                            const updated = { ...activeNote, image: '' };
                                            setActiveNote(updated);
                                            updateNoteInList(updated);
                                            scheduleNoteUpdate(getNoteId(updated), { image: '' });
                                        }}
                                        className="absolute top-3 right-3 p-1.5 bg-black/70 hover:bg-black/90 text-white rounded-full transition"
                                        title="Remove Image"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            )}

                            {/* Title & Pin Button */}
                            <div className="flex items-start justify-between gap-3 pt-1">
                                <input
                                    type="text"
                                    placeholder="Title"
                                    value={activeNote.title || ''}
                                    onChange={(e) => {
                                        const nextTitle = e.target.value;
                                        const updated = { ...activeNote, title: nextTitle };
                                        setActiveNote(updated);
                                        updateNoteInList(updated);
                                        scheduleNoteUpdate(getNoteId(updated), { title: nextTitle });
                                    }}
                                    className="bg-transparent text-white font-semibold text-xl outline-none w-full"
                                />
                                <button
                                    onClick={(e) => handleTogglePin(getNoteId(activeNote), e)}
                                    className={`p-2 rounded-full transition ${activeNote.pinned
                                        ? 'text-yellow-400 bg-yellow-400/10'
                                        : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/40'
                                        }`}
                                    title={activeNote.pinned ? 'Unpin note' : 'Pin note'}
                                >
                                    <Pin
                                        size={18}
                                        className={activeNote.pinned ? 'fill-yellow-400' : ''}
                                    />
                                </button>
                            </div>

                            {/* Auto-Resizing Textarea */}
                            <textarea
                                ref={modalTextareaRef}
                                placeholder="Note..."
                                value={activeNote.content || ''}
                                onChange={(e) => {
                                    const nextContent = e.target.value;
                                    const updated = { ...activeNote, content: nextContent };
                                    setActiveNote(updated);
                                    updateNoteInList(updated);
                                    scheduleNoteUpdate(getNoteId(updated), { content: nextContent });
                                }}
                                rows={1}
                                className="bg-transparent text-gray-200 text-sm outline-none resize-none w-full leading-relaxed overflow-hidden min-h-15"
                            />
                        </div>

                        {/* Modal Action Bar */}
                        <div className="flex items-center justify-between pt-3 mt-2 border-t border-gray-700/60 bg-[#282a30]">
                            <div className="flex items-center space-x-2 text-gray-400">
                                <input
                                    type="file"
                                    ref={modalFileInputRef}
                                    onChange={handleModalImageUpload}
                                    accept="image/*"
                                    className="hidden"
                                />
                                <button
                                    type="button"
                                    title="Add image"
                                    onClick={() => modalFileInputRef.current?.click()}
                                    className="p-2 hover:bg-gray-700/50 hover:text-gray-200 rounded-full transition"
                                >
                                    <ImageIcon size={18} />
                                </button>
                                <button
                                    type="button"
                                    title="Delete note"
                                    onClick={(e) => handleDeleteNote(getNoteId(activeNote), e)}
                                    className="p-2 hover:bg-red-400/10 hover:text-red-400 rounded-full transition"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={handleCloseModal}
                                className="px-5 py-1.5 text-xs font-semibold bg-gray-700/80 hover:bg-gray-600 text-white rounded-lg transition"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

function NoteCard({ note, onDelete, onTogglePin, onClick }) {
    const [isHovered, setIsHovered] = useState(false);
    const noteId = getNoteId(note);

    return (
        <div
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative bg-[#282a30] border border-gray-700/50 hover:border-gray-500/80 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between hover:shadow-xl break-inside-avoid overflow-hidden cursor-pointer"
        >
            <div>
                {/* Note Image Preview */}
                {note.image && (
                    <div className="mb-3 -mx-4 -mt-4 overflow-hidden max-h-48">
                        <img
                            src={note.image}
                            alt={note.title || 'Note image'}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                {/* Card Header (Title & Pin Button) */}
                <div className="flex items-start justify-between gap-2 mb-2">
                    {note.title && (
                        <h3 className="font-semibold text-gray-100 text-base leading-tight wrap-break-word line-clamp-2">
                            {note.title}
                        </h3>
                    )}
                    <button
                        onClick={(e) => onTogglePin(noteId, e)}
                        className={`p-1.5 rounded-full transition-opacity duration-200 ${note.pinned
                            ? 'text-yellow-400 opacity-100'
                            : 'text-gray-400 hover:text-gray-200 opacity-0 group-hover:opacity-100'
                            }`}
                        title={note.pinned ? 'Unpin note' : 'Pin note'}
                    >
                        <Pin size={16} className={note.pinned ? 'fill-yellow-400' : ''} />
                    </button>
                </div>

                {/* Truncated Card Body Content */}
                {note.content && (
                    <p className="text-sm text-gray-300 whitespace-pre-line leading-relaxed wrap-break-word line-clamp-6">
                        {note.content}
                    </p>
                )}
            </div>

            {/* Card Footer Actions */}
            <div
                className={`flex items-center justify-end mt-4 pt-2 border-t border-gray-700/30 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
            >
                <button
                    onClick={(e) => onDelete(noteId, e)}
                    className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition"
                    title="Delete note"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </div>
    );
}

export default NoteTaking;