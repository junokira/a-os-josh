import React, { useState, useEffect, useRef } from 'react';
import {
    Signal,
    Wifi,
    BatteryCharging,
    Music,
    Phone,
    MessageCircle,
    Compass,
    Mail,
    Calendar,
    Camera,
    Image as PhotoIcon,
    ArrowUpRight,
    ArrowDownLeft,
    X,
    User,
    Clock,
    Table,
    Voicemail,
    Edit,
    Search,
    ListMusic,
    Album,
    Link,
    Grid,
    CornerUpLeft,
    Circle,
    RotateCcw,
    ChevronLeft,
    ChevronRight,
    Plus,
    Trash2,
    Mic,
    Paperclip,
    Send,
    Settings,
    Moon,
    Volume2,
    Sliders,
    Zap,
    Telescope,
} from 'lucide-react';

// Main UI component, separated for conditional rendering
const MainUI = ({ onPhoneClick, onMessageClick, onMusicClick, onPhotosClick, onCameraClick, onCalendarClick, onNotesClick, onTwitchClick, onInstagramClick, onTwitterClick, onSettingsClick, theme }) => {
    // State for dynamic time and date
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        // Update the time every second
        const timerId = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        // Cleanup the interval on component unmount
        return () => clearInterval(timerId);
    }, []);

    // Format the time and date
    const formattedTime = currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const formattedDay = currentTime.getDate();

    // We'll use more generic, reliable placeholders for icons and images
    const albumCoverUrl = "https://i.ibb.co/1YGJBP56/ab67616d00001e020363f0fd92a89c655f0149d5.jpg";

    // Handlers for opening links in new tabs
    const handleMailClick = () => {
        window.open('https://mail.google.com/mail/?view=cm&fs=1&to=joshotis@awakencult.com', '_blank');
    };

    const handleBrowserClick = () => {
        window.open('https://awakencult.com', '_blank');
    };

    const handleLogoClick = () => {
        window.open('https://joshotis.com', '_blank');
    };

    const isDarkMode = theme === 'dark';

    return (
        <div className={`relative w-full h-full font-sans flex flex-col ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {/* Status Bar */}
            <div className={`sticky top-0 z-20 w-full p-6 pb-2 backdrop-blur-md ${isDarkMode ? 'bg-slate-900/30 text-gray-200' : 'bg-white/30 text-slate-900'}`}>
                <div className="flex justify-between items-center text-lg">
                    <span className="font-light w-1/4">{formattedTime}</span>
                    {/* Logo in the middle - Updated with an ImgBB link and a placeholder */}
                    <div className="flex justify-center flex-1">
                        <button onClick={handleLogoClick}>
                            <img src="https://i.ibb.co/GvJjQCV8/awaken-logo.webp" alt="Logo" className="h-10 w-10 rounded-full shadow-lg" />
                        </button>
                    </div>
                    <div className="flex items-center space-x-2 w-1/4 justify-end">
                        <Signal className="w-5 h-5" />
                        <Wifi className="w-5 h-5" />
                        <div className="relative">
                            <BatteryCharging className="w-6 h-6" />
                            <span className="absolute -top-1 -right-1 text-xs bg-lime-500 text-slate-900 rounded-full px-1 font-bold">24</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scrollable content container */}
            <div className="flex-1 overflow-y-auto px-6 pt-4 pb-24">
                {/* Music Widget */}
                <div className={`rounded-[32px] p-6 mb-8 backdrop-blur-xl shadow-2xl border ${isDarkMode ? 'bg-white/10 text-white border-white/20' : 'bg-slate-900/10 text-slate-900 border-slate-900/20'}`}>
                    <div className="flex items-center space-x-4">
                        <img
                            alt="Album cover"
                            className="rounded-xl w-24 h-24 shadow-md border border-white/20"
                            src={albumCoverUrl}
                        />
                        <div className="flex-1">
                            <div className="text-sm font-light">NOW PLAYING</div>
                            <div className="text-2xl font-bold">FASHiON (feat....</div>
                            <div className="text-lg font-light">Josh Otis</div>
                            <button className={`mt-4 text-sm rounded-full px-4 py-2 font-semibold backdrop-blur-md ${isDarkMode ? 'bg-white/20 text-white' : 'bg-slate-900/20 text-slate-900'}`}>
                                Pause
                            </button>
                        </div>
                        <Music className={`text-3xl ${isDarkMode ? 'text-white' : 'text-slate-900'}`} />
                    </div>
                </div>

                {/* Notes Widget */}
                <button onClick={onNotesClick} className={`rounded-[32px] p-6 mb-8 backdrop-blur-xl shadow-2xl w-full text-left border ${isDarkMode ? 'bg-white/10 text-white border-white/20' : 'bg-slate-900/10 text-slate-900 border-slate-900/20'}`}>
                    <div className={`${isDarkMode ? 'bg-white/20 text-white' : 'bg-slate-900/20 text-slate-900'} rounded-xl p-4 shadow-inner`}>
                        <div className="text-xl font-semibold">Clouds</div>
                        <div className="text-sm font-light">3 September</div>
                    </div>
                </button>

                {/* App Icons */}
                <div className="grid grid-cols-4 gap-6 mb-10">
                    <div className="flex flex-col items-center">
                        <button onClick={onCalendarClick} className="bg-white/10 rounded-3xl p-4 shadow-lg w-[80px] h-[80px] flex flex-col justify-center items-center backdrop-blur-xl border border-white/20">
                            <Calendar className="w-8 h-8 text-rose-400" />
                            <span className="text-2xl font-bold mt-1 text-white">{formattedDay}</span>
                        </button>
                        <div className={`text-center mt-2 text-sm font-light ${isDarkMode ? 'text-gray-200' : 'text-slate-800'}`}>Calendar</div>
                    </div>
                    <div className="flex flex-col items-center">
                        <button onClick={onPhotosClick} className="bg-white/10 rounded-3xl p-4 shadow-lg w-[80px] h-[80px] flex justify-center items-center backdrop-blur-xl border border-white/20">
                            <PhotoIcon className="w-12 h-12 text-sky-400" />
                        </button>
                        <div className={`text-center mt-2 text-sm font-light ${isDarkMode ? 'text-gray-200' : 'text-slate-800'}`}>Photos</div>
                    </div>
                    <div className="flex flex-col items-center">
                        <button onClick={handleMailClick} className="bg-white/10 rounded-3xl p-4 shadow-lg relative w-[80px] h-[80px] flex justify-center items-center backdrop-blur-xl border border-white/20">
                            <span className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full px-2 text-xs font-bold">29,547</span>
                            <Mail className="w-12 h-12 text-white/80" />
                        </button>
                        <div className={`text-center mt-2 text-sm font-light ${isDarkMode ? 'text-gray-200' : 'text-slate-800'}`}>Mail</div>
                    </div>
                    <div className="flex flex-col items-center">
                        <button onClick={onCameraClick} className="bg-white/10 rounded-3xl p-4 shadow-lg w-[80px] h-[80px] flex justify-center items-center backdrop-blur-xl border border-white/20">
                            <Camera className="w-12 h-12 text-violet-400" />
                        </button>
                        <div className={`text-center mt-2 text-sm font-light ${isDarkMode ? 'text-gray-200' : 'text-slate-800'}`}>Camera</div>
                    </div>
                </div>

                {/* Second row of apps */}
                <div className="grid grid-cols-4 gap-6 mb-12">
                    <div className="flex flex-col items-center">
                        <button onClick={onTwitchClick} className="bg-white/10 rounded-3xl p-4 shadow-lg w-[80px] h-[80px] flex justify-center items-center backdrop-blur-xl border border-white/20">
                            <svg className="w-12 h-12 text-purple-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.571 5.093H9.428V11.08H11.571V5.093ZM16.096 5.093H13.954V11.08H16.096V5.093ZM19.261 2.373L16.488 0H2.739L0 2.373V18.156H5.476V24L10.952 18.156H16.429L22 12.872V2.373H19.261ZM20.103 12.56L15.341 17.58H11.096L5.476 23.109V17.58H2.739V3.122H19.261L20.103 12.56Z"/>
                            </svg>
                        </button>
                        <div className={`text-center mt-2 text-sm font-light ${isDarkMode ? 'text-gray-200' : 'text-slate-800'}`}>Twitch</div>
                    </div>
                    <div className="flex flex-col items-center">
                        <button onClick={onInstagramClick} className="bg-white/10 rounded-3xl p-4 shadow-lg w-[80px] h-[80px] flex justify-center items-center backdrop-blur-xl border border-white/20">
                            <svg className="w-12 h-12 text-fuchsia-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill="currentColor" d="M12 2.163c3.204 0 3.58.016 4.85.07c1.442.062 2.222.348 2.76.544.66.236 1.097.51 1.61.947a5.558 5.558 0 0 1 .948 1.61c.196.538.482 1.318.544 2.76.054 1.27.07 1.646.07 4.85s-.016 3.58-.07 4.85c-.062 1.442-.348 2.222-.544 2.76a5.558 5.558 0 0 1-.947 1.61c-.437.513-.711.95-.947-1.61-.196-.538-.482-1.318-.544-2.76-.054-1.27-.07-1.646-.07-4.85s.016 3.58.07-4.85c.062-1.442.348-2.222.544-2.76a5.558 5.558 0 0 1 .947-1.61c.437-.513.711-.95.947-1.61.196-.538.482-1.318.544-2.76.054-1.27.07-1.646.07-4.85zM12 1.838c-3.12 0-3.414.01-4.633.064-1.213.053-1.618.31-1.928.435-.38.156-.677.34-.972.635-.295.295-.479.592-.635.972-.125.31-.382.715-.435 1.928-.054 1.22-.064 1.513-.064 4.633s.01 3.414.064 4.633c.053 1.213.31 1.618.435 1.928.156.38.34.677.635.972.295.295.592.479.972.635.125-.31-.382-.715-.435-1.928-.054-1.22-.064-1.513-.064-4.633s-.01-3.414-.064-4.633c-.053-1.213-.31-1.618-.435-1.928-.156-.38-.34-.677-.635-.972-.295-.295-.592-.479-.972-.635-.31-.125-.715-.382-1.928-.435-1.22-.054-1.513-.064-4.633-.064zM12 7.64c-2.404 0-4.36 1.956-4.36 4.36s1.956 4.36 4.36 4.36 4.36-1.956 4.36-4.36-1.956-4.36-4.36-4.36zM12 9.478c1.332 0 2.404 1.072 2.404 2.404s-1.072 2.404-2.404 2.404-2.404-1.072-2.404-2.404 1.072-2.404 2.404-2.404zM18.46 5.56a1.092 1.092 0 1 0 0 2.184 1.092 1.092 0 0 0 0-2.184z"/>
                            </svg>
                        </button>
                        <div className={`text-center mt-2 text-sm font-light ${isDarkMode ? 'text-gray-200' : 'text-slate-800'}`}>Instagram</div>
                    </div>
                    <div className="flex flex-col items-center">
                        <button onClick={onTwitterClick} className="bg-white/10 rounded-3xl p-4 shadow-lg w-[80px] h-[80px] flex justify-center items-center backdrop-blur-xl border border-white/20">
                            <svg className="w-12 h-12 text-sky-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.262 7.732 10.138h-6.766l-5.836-7.584-6.613 7.584H.423l7.394-8.485L.518 2.25H4.21l5.286 6.1L14.773 2.25h3.47zM4.095 21.884h2.247l9.462-10.81-2.247-2.571-9.462 10.81z" />
                            </svg>
                        </button>
                        <div className={`text-center mt-2 text-sm font-light ${isDarkMode ? 'text-gray-200' : 'text-slate-800'}`}>Twitter</div>
                    </div>
                    <div className="flex flex-col items-center">
                        <button onClick={onSettingsClick} className="bg-white/10 rounded-3xl p-4 shadow-lg w-[80px] h-[80px] flex justify-center items-center backdrop-blur-xl border border-white/20">
                            <Settings className="w-12 h-12 text-gray-400" />
                        </button>
                        <div className={`text-center mt-2 text-sm font-light ${isDarkMode ? 'text-gray-200' : 'text-slate-800'}`}>Settings</div>
                    </div>
                </div>

                {/* More placeholder content to enable scrolling */}
                <div className={`rounded-[32px] p-6 mb-8 backdrop-blur-xl shadow-2xl border ${isDarkMode ? 'bg-white/10 border-white/20' : 'bg-slate-900/10 border-slate-900/20'}`}>
                    <h3 className="text-xl font-bold mb-4">Latest Tracks</h3>
                    <ul className="divide-y divide-white/10">
                        <li className="py-2 flex items-center justify-between">
                            <span className="font-light">Track 1</span>
                            <span className="text-xs font-light">3:45</span>
                        </li>
                        <li className="py-2 flex items-center justify-between">
                            <span className="font-light">Track 2</span>
                            <span className="text-xs font-light">4:10</span>
                        </li>
                        <li className="py-2 flex items-center justify-between">
                            <span className="font-light">Track 3</span>
                            <span className="text-xs font-light">2:55</span>
                        </li>
                        <li className="py-2 flex items-center justify-between">
                            <span className="font-light">Track 4</span>
                            <span className="text-xs font-light">5:00</span>
                        </li>
                        <li className="py-2 flex items-center justify-between">
                            <span className="font-light">Track 5</span>
                            <span className="text-xs font-light">3:20</span>
                        </li>
                    </ul>
                </div>

                <div className={`rounded-[32px] p-6 mb-8 backdrop-blur-xl shadow-2xl border ${isDarkMode ? 'bg-white/10 border-white/20' : 'bg-slate-900/10 border-slate-900/20'}`}>
                    <h3 className="text-xl font-bold mb-4">Upcoming Events</h3>
                    <ul className="divide-y divide-white/10">
                        <li className="py-2">
                            <span className="font-semibold">Oct 12:</span>
                            <span className="font-light ml-2">Live Show in New York</span>
                        </li>
                        <li className="py-2">
                            <span className="font-semibold">Nov 5:</span>
                            <span className="font-light ml-2">Studio Session</span>
                        </li>
                        <li className="py-2">
                            <span className="font-semibold">Dec 1:</span>
                            <span className="font-light ml-2">Album Pre-release Party</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Dock */}
            <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex justify-between items-center rounded-[32px] p-4 w-[90%] max-w-sm backdrop-blur-xl shadow-2xl border ${isDarkMode ? 'bg-white/10 text-white border-white/20' : 'bg-slate-900/10 text-slate-900 border-slate-900/20'}`}>
                <div className="flex flex-col items-center">
                    <button onClick={onPhoneClick} className="bg-emerald-400/90 rounded-2xl p-3 shadow-lg">
                        <Phone className="text-white text-3xl" />
                    </button>
                </div>
                <div className="flex flex-col items-center relative">
                    <button onClick={onMessageClick} className="bg-indigo-400/90 rounded-2xl p-3 shadow-lg">
                        <MessageCircle className="text-white text-3xl" />
                    </button>
                    <div className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full px-2 text-xs font-bold">409</div>
                </div>
                <div className="flex flex-col items-center">
                    <button onClick={onMusicClick} className="bg-fuchsia-400/90 rounded-2xl p-3 shadow-lg">
                        <Music className="text-white text-3xl" />
                    </button>
                </div>
                <div className="flex flex-col items-center">
                    <button onClick={handleBrowserClick} className="bg-sky-400/90 rounded-2xl p-3 shadow-lg">
                        <Compass className="text-white text-3xl" />
                    </button>
                </div>
            </div>
        </div>
    );
};

// New Phone App Component
const PhoneApp = ({ onClose, theme }) => {
    const [phoneTab, setPhoneTab] = useState('recents');

    const recentCalls = [
        { name: 'ANTICALVIN 🌀', time: '10:05 PM', type: 'incoming' },
        { name: 'TYFOON', time: 'Yesterday', type: 'missed' },
        { name: '❤️💍', time: 'Wednesday', type: 'incoming' },
        { name: 'Mom', time: 'Monday', type: 'missed' },
        { name: 'Larry Digital 📀', time: 'Friday', type: 'outgoing' },
    ];

    const contactsList = [
        { name: 'ANTICALVIN 🌀', number: '555-0101' },
        { name: 'TYFOON', number: '555-0102' },
        { name: '❤️💍', number: '555-0103' },
        { name: 'Mom', number: '555-0104' },
        { name: 'Larry Digital 📀', number: '555-0105' },
    ];

    const voicemailsList = [
        { caller: 'Mom', duration: '0:35', date: 'Yesterday' },
        { caller: 'Larry Digital 📀', duration: '1:12', date: 'Friday' },
    ];

    const [dialedNumber, setDialedNumber] = useState('');

    const handleDial = (digit) => {
        setDialedNumber(prev => prev + digit);
    };

    const handleClear = () => {
        setDialedNumber('');
    };

    const getCallIcon = (type) => {
        switch (type) {
            case 'outgoing':
                return <ArrowUpRight className="w-4 h-4 text-emerald-400" />;
            case 'missed':
                return <ArrowDownLeft className="w-4 h-4 text-rose-500" />;
            case 'incoming':
                return <ArrowDownLeft className="w-4 h-4 text-emerald-400" />;
            default:
                return null;
        }
    };

    const isDarkMode = theme === 'dark';

    const renderContent = () => {
        switch (phoneTab) {
            case 'recents':
                return (
                    <div className="flex-1 overflow-y-auto">
                        <div className="mb-4">
                            <h2 className="text-xl font-bold mb-4">Recents</h2>
                            <ul className="divide-y divide-white/10">
                                {recentCalls.map((call, index) => (
                                    <li key={index} className="flex justify-between items-center py-4">
                                        <div className="flex items-center">
                                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-3 backdrop-blur-md">
                                                <User className="text-white/70" />
                                            </div>
                                            <div>
                                                <div className={`text-lg font-semibold ${call.type === 'missed' ? 'text-rose-400' : 'text-white'}`}>
                                                    {call.name}
                                                </div>
                                                <div className="flex items-center text-sm text-gray-300 font-light">
                                                    {getCallIcon(call.type)}
                                                    <span className="ml-1">{call.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Phone className="w-5 h-5 text-emerald-400 cursor-pointer" />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                );
            case 'contacts':
                return (
                    <div className="flex-1 overflow-y-auto">
                        <div className="mb-4">
                            <h2 className="text-xl font-bold mb-4">Contacts</h2>
                            <ul className="divide-y divide-white/10">
                                {contactsList.map((contact, index) => (
                                    <li key={index} className="flex justify-between items-center py-4">
                                        <div className="flex items-center">
                                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-3 backdrop-blur-md">
                                                <User className="text-white/70" />
                                            </div>
                                            <div>
                                                <div className="text-lg font-semibold text-white">{contact.name}</div>
                                                <div className="text-sm text-gray-300 font-light">{contact.number}</div>
                                            </div>
                                        </div>
                                        <div className="flex space-x-4">
                                            <MessageCircle className="w-5 h-5 text-indigo-400 cursor-pointer" />
                                            <Phone className="w-5 h-5 text-emerald-400 cursor-pointer" />
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                );
            case 'keypad':
                const keypadDigits = [1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'];
                return (
                    <div className="flex-1 flex flex-col items-center justify-between pb-8">
                        <div className="w-full text-center py-4">
                            <h3 className="text-2xl font-light tracking-wide">{dialedNumber || 'Dial a number'}</h3>
                        </div>
                        <div className="grid grid-cols-3 gap-6 w-full max-w-xs">
                            {keypadDigits.map((digit, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleDial(digit)}
                                    className="w-20 h-20 bg-white/10 rounded-full flex flex-col items-center justify-center text-white text-3xl font-light active:bg-white/20 transition-colors backdrop-blur-xl border border-white/20"
                                >
                                    {digit}
                                </button>
                            ))}
                        </div>
                        <div className="w-full flex justify-center mt-8">
                            <button
                                onClick={handleClear}
                                className="w-16 h-16 bg-rose-600/90 rounded-full flex items-center justify-center active:bg-rose-700/90 transition-colors"
                            >
                                <X className="text-white w-8 h-8" />
                            </button>
                            <button
                                onClick={() => alert(`Calling ${dialedNumber || '...'} `)}
                                disabled={!dialedNumber}
                                className={`w-16 h-16 rounded-full flex items-center justify-center ml-8 transition-colors ${dialedNumber ? 'bg-emerald-600/90 active:bg-emerald-700/90' : 'bg-white/20 cursor-not-allowed'}`}
                            >
                                <Phone className="text-white w-8 h-8" />
                            </button>
                        </div>
                    </div>
                );
            case 'voicemail':
                return (
                    <div className="flex-1 overflow-y-auto">
                        <div className="mb-4">
                            <h2 className="text-xl font-bold mb-4">Voicemails</h2>
                            <ul className="divide-y divide-white/10">
                                {voicemailsList.map((vm, index) => (
                                    <li key={index} className="flex justify-between items-center py-4">
                                        <div>
                                            <div className="text-lg font-semibold text-white">{vm.caller}</div>
                                            <div className="text-sm text-gray-300 font-light">
                                                <span className="mr-2">{vm.date}</span>
                                                <span className="font-mono">{vm.duration}</span>
                                            </div>
                                        </div>
                                        <button className="text-emerald-400">
                                            <Circle className="w-5 h-5 fill-current" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className={`relative w-full h-full flex flex-col p-6 rounded-[32px] overflow-hidden backdrop-blur-2xl border ${isDarkMode ? 'bg-slate-900/40 text-white border-white/20' : 'bg-white/40 text-slate-900 border-slate-900/20'}`}>
            {/* Header */}
            <div className="flex items-center justify-between pt-2 pb-6 border-b border-white/10">
                <button onClick={onClose} className="text-white/70">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-lg font-semibold">Phone</div>
                <div className="w-6 h-6"></div> {/* Spacer */}
            </div>

            {/* Main content - Dynamic based on selected tab */}
            {renderContent()}

            {/* Footer Navigation */}
            <div className="grid grid-cols-5 text-xs font-light pt-4 border-t border-white/10">
                <button
                    onClick={() => setPhoneTab('recents')}
                    className="flex flex-col items-center"
                >
                    <Clock className={`w-6 h-6 ${phoneTab === 'recents' ? 'text-white' : 'text-gray-400'}`} />
                    <span>Recents</span>
                </button>
                <button
                    onClick={() => setPhoneTab('contacts')}
                    className="flex flex-col items-center"
                >
                    <User className={`w-6 h-6 ${phoneTab === 'contacts' ? 'text-white' : 'text-gray-400'}`} />
                    <span>Contacts</span>
                </button>
                <button
                    onClick={() => setPhoneTab('keypad')}
                    className="flex flex-col items-center"
                >
                    <Table className={`w-6 h-6 ${phoneTab === 'keypad' ? 'text-white' : 'text-gray-400'}`} />
                    <span>Keypad</span>
                </button>
                <button
                    onClick={() => setPhoneTab('voicemail')}
                    className="flex flex-col items-center"
                >
                    <Voicemail className={`w-6 h-6 ${phoneTab === 'voicemail' ? 'text-white' : 'text-gray-400'}`} />
                    <span>Voicemail</span>
                </button>
                <button className="flex flex-col items-center">
                    <Phone className={`w-6 h-6 ${phoneTab === 'phone' ? 'text-white' : 'text-gray-400'}`} />
                    <span>Phone</span>
                </button>
            </div>
        </div>
    );
};

// New Chat View Component
const ChatView = ({ contact, onClose, theme }) => {
    const [messages, setMessages] = useState(contact.messages);
    const [newMessage, setNewMessage] = useState('');
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = () => {
        if (newMessage.trim() !== '') {
            const updatedMessages = [...messages, { sender: 'You', text: newMessage }];
            setMessages(updatedMessages);
            setNewMessage('');
        }
    };

    const isDarkMode = theme === 'dark';

    return (
        <div className={`relative w-full h-full flex flex-col rounded-[32px] overflow-hidden backdrop-blur-2xl border ${isDarkMode ? 'bg-slate-900/40 text-white border-white/20' : 'bg-white/40 text-slate-900 border-slate-900/20'}`}>
            {/* Header */}
            <div className={`flex items-center justify-between p-4 border-b ${isDarkMode ? 'border-white/10 bg-white/5' : 'border-slate-900/10 bg-slate-900/5'}`}>
                <button onClick={onClose} className="text-white/70">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="flex flex-col items-center">
                    <h2 className="text-lg font-semibold">{contact.name}</h2>
                    <span className="text-sm font-light">iMessage</span>
                </div>
                <div className="w-6 h-6"></div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`flex ${message.sender === 'You' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`rounded-2xl px-4 py-3 max-w-[80%] break-words ${
                                message.sender === 'You'
                                    ? 'bg-blue-500/80 rounded-br-none text-white backdrop-blur-md shadow-lg'
                                    : `${isDarkMode ? 'bg-white/10 text-white' : 'bg-slate-900/10 text-slate-900'} rounded-bl-none backdrop-blur-md shadow-lg`
                            }`}
                        >
                            {message.text}
                        </div>
                    </div>
                ))}
                <div ref={chatEndRef} />
            </div>

            {/* Message Input */}
            <div className={`p-4 border-t ${isDarkMode ? 'border-white/10 bg-white/5' : 'border-slate-900/10 bg-slate-900/5'} flex items-center space-x-2`}>
                <button className={`p-2 ${isDarkMode ? 'text-white/70' : 'text-slate-900/70'}`}>
                    <Mic className="w-5 h-5" />
                </button>
                <div className={`flex-1 rounded-full px-4 py-3 flex items-center backdrop-blur-md border ${isDarkMode ? 'bg-white/10 text-white border-white/10' : 'bg-slate-900/10 text-slate-900 border-slate-900/10'}`}>
                    <input
                        type="text"
                        placeholder="iMessage"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                handleSendMessage();
                            }
                        }}
                        className="w-full bg-transparent outline-none font-light placeholder-gray-400"
                    />
                    <button className={`p-1 ${isDarkMode ? 'text-white/70' : 'text-slate-900/70'}`}>
                        <Paperclip className="w-5 h-5" />
                    </button>
                </div>
                <button
                    onClick={handleSendMessage}
                    className="p-3 text-white bg-blue-500/90 rounded-full"
                >
                    <Send className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

// New Messages App Component
const MessagesApp = ({ onClose, theme }) => {
    const [selectedContact, setSelectedContact] = useState(null);

    const contacts = [
        {
            name: 'ANTICALVIN 🌀',
            snippet: 'The new mix is almost done. Just needs that final polish.',
            time: '3:15 PM',
            messages: [
                { sender: 'ANTICALVIN 🌀', text: "The new mix is almost done. Just needs that final polish. Feeling the energy on this one." },
                { sender: 'You', text: "Can't wait to hear it! The last one was insane." },
                { sender: 'ANTICALVIN 🌀', text: "Appreciate it. I’m thinking of adding a reversed vocal sample in the bridge. Thoughts?" },
                { sender: 'You', text: "That would be sick. Totally fits the vibe." }
            ]
        },
        {
            name: 'TYFOON',
            snippet: 'Can we meet up to discuss the visuals for the video?',
            time: 'Yesterday',
            messages: [
                { sender: 'TYFOON', text: "Hey, can we meet up to discuss the visuals for the video? I have some crazy ideas for a neon-lit, cyberpunk vibe." },
                { sender: 'You', text: "I'm in. The more visuals, the better. When are you free?" },
                { sender: 'TYFOON', text: "Tomorrow morning? I'll bring the storyboards." },
            ]
        },
        {
            name: '❤️💍',
            snippet: "Thinking of you. Don't work too late.",
            time: 'Friday',
            messages: [
                { sender: '❤️💍', text: "Just thinking of you. Hope you're not working too late tonight." },
                { sender: 'You', text: "Trying not to! This last beat is calling to me though. ❤️" },
                { sender: '❤️💍', text: "I know the feeling. Just remember to take breaks. Can't have a burnt-out artist on my hands." },
            ]
        },
        {
            name: 'Mom',
            snippet: 'Call me when you get a chance, love you!',
            time: '12/01/24',
            messages: [
                { sender: 'Mom', text: "Call me when you get a chance, love you! Just wanted to hear your voice." },
                { sender: 'You', text: "Hey! Just finished in the studio. Calling you now." },
                { sender: 'Mom', text: "Okay perfect! I'll be waiting." },
            ]
        },
        {
            name: 'Larry Digital 📀',
            snippet: 'I sent over the stems. Let me know what you think.',
            time: '11/30/24',
            messages: [
                { sender: 'Larry Digital 📀', text: "Yo, I sent over the stems for the new track. Let me know what you think." },
                { sender: 'You', text: "Got them. Listening now. The bass is insane, man." },
                { sender: 'Larry Digital 📀', text: "Right? Glad you're feeling it. Let's make this one a classic." },
            ]
        },
    ];

    const isDarkMode = theme === 'dark';

    return (
        <div className={`relative w-full h-full flex flex-col p-6 rounded-[32px] overflow-hidden backdrop-blur-2xl border ${isDarkMode ? 'bg-slate-900/40 text-white border-white/20' : 'bg-white/40 text-slate-900 border-slate-900/20'}`}>
            {/* Header */}
            <div className="flex items-center justify-between pt-2 pb-6 border-b border-white/10">
                <button onClick={onClose} className="text-white/70">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-lg font-semibold">Messages</div>
                <div className="w-6 h-6"></div> {/* Spacer */}
            </div>

            {/* Main content - Messages List or Chat View */}
            {selectedContact ? (
                <ChatView contact={selectedContact} onClose={() => setSelectedContact(null)} theme={theme} />
            ) : (
                <>
                    <div className="flex-1 overflow-y-auto">
                        <div className={`flex items-center space-x-2 px-4 py-3 mb-4 rounded-full backdrop-blur-md border ${isDarkMode ? 'bg-white/10 text-white border-white/10' : 'bg-slate-900/10 text-slate-900 border-slate-900/10'}`}>
                            <Search className="w-5 h-5 text-gray-400" />
                            <input type="text" placeholder="Search" className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none" />
                        </div>
                        <ul className="divide-y divide-white/10">
                            {contacts.map((contact, index) => (
                                <li key={index} className="py-4" onClick={() => setSelectedContact(contact)}>
                                    <button className="w-full text-left">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center">
                                                <div className="w-12 h-12 bg-indigo-500/80 rounded-full flex items-center justify-center text-xl font-bold mr-3">
                                                    {contact.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="text-lg font-semibold text-white">{contact.name}</div>
                                                    <div className="text-sm font-light overflow-hidden whitespace-nowrap overflow-ellipsis">
                                                        {isDarkMode ? <span className="text-gray-300">{contact.snippet}</span> : <span className="text-slate-700">{contact.snippet}</span>}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-xs text-gray-400 font-light">{contact.time}</div>
                                        </div>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Footer Navigation */}
                    <div className="grid grid-cols-2 text-xs font-light pt-4 border-t border-white/10">
                        <div className="flex flex-col items-center">
                            <MessageCircle className="w-6 h-6 text-white" />
                            <span>Messages</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <Edit className="w-6 h-6 text-gray-400" />
                            <span>Edit</span>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

// New Music App Component
const MusicApp = ({ onClose, theme }) => {
    const songs = [
        { title: 'say less', artist: 'Josh Otis', year: 2020, album: 'say less Single', color: 'bg-yellow-500/80' },
        { title: 'its already happened', artist: 'Josh Otis', year: 2023, album: 'its already happened Single', color: 'bg-pink-500/80' },
        { title: 'clouds', artist: 'Josh Otis', year: 2025, album: 'clouds Single', color: 'bg-cyan-500/80' },
        { title: 'Hated', artist: 'AWAKEN CULT', year: 2018, album: 'Hated Single', color: 'bg-red-500/80' },
        { title: 'xpv2', artist: 'AWAKEN CULT', year: 2019, album: 'xpv2 EP', color: 'bg-purple-500/80' },
        { title: 'state of mind', artist: 'AWAKEN CULT', year: 2022, album: 'state of mind Single', color: 'bg-indigo-500/80' },
    ];

    const isDarkMode = theme === 'dark';

    return (
        <div className={`relative w-full h-full flex flex-col p-6 rounded-[32px] overflow-hidden backdrop-blur-2xl border ${isDarkMode ? 'bg-slate-900/40 text-white border-white/20' : 'bg-white/40 text-slate-900 border-slate-900/20'}`}>
            {/* Header */}
            <div className="flex items-center justify-between pt-2 pb-6 border-b border-white/10">
                <button onClick={onClose} className="text-white/70">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-lg font-semibold">Music</div>
                <div className="w-6 h-6"></div> {/* Spacer */}
            </div>

            {/* Main content - Music List */}
            <div className="flex-1 overflow-y-auto">
                <div className={`flex items-center space-x-2 px-4 py-3 mb-4 rounded-full backdrop-blur-md border ${isDarkMode ? 'bg-white/10 text-white border-white/10' : 'bg-slate-900/10 text-slate-900 border-slate-900/10'}`}>
                    <Search className="w-5 h-5 text-gray-400" />
                    <input type="text" placeholder="Search" className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none" />
                </div>
                <h2 className="text-xl font-bold mb-4">Josh Otis</h2>
                <ul className="divide-y divide-white/10 mb-6">
                    {songs.filter(song => song.artist === 'Josh Otis').map((song, index) => (
                        <li key={index} className="flex items-center py-4">
                            <div className={`w-12 h-12 ${song.color} rounded-lg flex items-center justify-center mr-3 backdrop-blur-md border border-white/20`}>
                                <Album className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <div className="text-lg font-semibold text-white">{song.title}</div>
                                <div className="text-sm text-gray-300 font-light">{song.year}</div>
                            </div>
                            <Music className="ml-auto w-6 h-6 text-white" />
                        </li>
                    ))}
                </ul>
                <h2 className="text-xl font-bold mb-4">AWAKEN CULT</h2>
                <ul className="divide-y divide-white/10">
                    {songs.filter(song => song.artist === 'AWAKEN CULT').map((song, index) => (
                        <li key={index} className="flex items-center py-4">
                            <div className={`w-12 h-12 ${song.color} rounded-lg flex items-center justify-center mr-3 backdrop-blur-md border border-white/20`}>
                                <Album className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <div className="text-lg font-semibold text-white">{song.title}</div>
                                <div className="text-sm text-gray-300 font-light">{song.year}</div>
                            </div>
                            <Music className="ml-auto w-6 h-6 text-white" />
                        </li>
                    ))}
                </ul>
            </div>
            {/* Footer Navigation */}
            <div className="grid grid-cols-2 text-xs font-light pt-4 border-t border-white/10">
                <div className="flex flex-col items-center">
                    <ListMusic className="w-6 h-6 text-white" />
                    <span>Library</span>
                </div>
                <div className="flex flex-col items-center">
                    <Search className="w-6 h-6 text-gray-400" />
                    <span>Search</span>
                </div>
            </div>
        </div>
    );
};

// New Photos App Component
const PhotosApp = ({ onClose, theme }) => {
    const photos = [
        'https://placehold.co/150x150/fca5a5/ffffff',
        'https://placehold.co/150x150/60a5fa/ffffff',
        'https://placehold.co/150x150/34d399/ffffff',
        'https://placehold.co/150x150/a78bfa/ffffff',
        'https://placehold.co/150x150/fcd34d/ffffff',
        'https://placehold.co/150x150/d1d5db/ffffff',
    ];

    const isDarkMode = theme === 'dark';

    return (
        <div className={`relative w-full h-full flex flex-col p-6 rounded-[32px] overflow-hidden backdrop-blur-2xl border ${isDarkMode ? 'bg-slate-900/40 text-white border-white/20' : 'bg-white/40 text-slate-900 border-slate-900/20'}`}>
            {/* Header */}
            <div className="flex items-center justify-between pt-2 pb-6 border-b border-white/10">
                <button onClick={onClose} className="text-white/70">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-lg font-semibold">Photos</div>
                <div className="w-6 h-6"></div> {/* Spacer */}
            </div>

            {/* Main content - Photo Grid */}
            <div className="flex-1 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                    {photos.map((url, index) => (
                        <div key={index} className="relative w-full h-40 overflow-hidden rounded-xl border border-white/20 shadow-lg">
                            <img src={url} alt={`Photo ${index + 1}`} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div>
            </div>
            {/* Footer */}
            <div className="grid grid-cols-2 text-xs font-light pt-4 border-t border-white/10">
                <div className="flex flex-col items-center">
                    <Grid className="w-6 h-6 text-white" />
                    <span>Library</span>
                </div>
                <div className="flex flex-col items-center">
                    <Search className="w-6 h-6 text-gray-400" />
                    <span>Search</span>
                </div>
            </div>
        </div>
    );
};

// New Camera App Component
const CameraApp = ({ onClose, theme }) => {
    const videoRef = useRef(null);
    const [cameraStatus, setCameraStatus] = useState("Requesting camera permission...");

    useEffect(() => {
        let stream = null;

        const startCamera = async () => {
            try {
                // Request camera permission and get the video stream
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.onloadedmetadata = () => {
                        videoRef.current.play();
                    };
                    setCameraStatus("Live Camera View");
                }
            } catch (err) {
                console.error("Error accessing camera:", err);
                // Handle permission denied or other errors
                if (err.name === 'NotAllowedError' || err.name === 'SecurityError') {
                    setCameraStatus("Camera permission denied. Please allow camera access in your browser settings.");
                } else {
                    setCameraStatus("Error starting camera.");
                }
            }
        };

        startCamera();

        // Cleanup function to stop the camera stream when the component unmounts
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const isDarkMode = theme === 'dark';

    return (
        <div className={`relative w-full h-full flex flex-col p-6 rounded-[32px] overflow-hidden backdrop-blur-2xl border ${isDarkMode ? 'bg-slate-900/40 text-white border-white/20' : 'bg-white/40 text-slate-900 border-slate-900/20'}`}>
            {/* Header */}
            <div className="flex items-center justify-between pt-2 pb-6 border-b border-white/10">
                <button onClick={onClose} className="text-white/70">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-lg font-semibold">Camera</div>
                <button className="text-white/70">
                    <RotateCcw className="w-6 h-6" />
                </button>
            </div>

            {/* Viewfinder Area */}
            <div className="flex-1 flex items-center justify-center p-4">
                <div className="relative w-full h-full bg-white/10 rounded-2xl flex items-center justify-center overflow-hidden border border-white/20 backdrop-blur-xl">
                    <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover"></video>
                    {/* Overlay text for status messages */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-sm font-bold backdrop-blur-sm bg-black/50 p-2 rounded-lg z-10 text-white">
                        {cameraStatus}
                    </div>
                </div>
            </div>

            {/* Capture Button */}
            <div className="flex justify-center items-center py-4">
                <button className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full"></div>
                </button>
            </div>
        </div>
    );
};

// New Calendar App Component
const CalendarApp = ({ onClose, theme }) => {
    const releases = [
        { date: new Date(2025, 7, 20), title: 'New Album "Future Sounds"' }, // August 20, 2025 (past)
        { date: new Date(2025, 8, 3), title: 'Single Release "Clouds"' },  // September 3, 2025
        { date: new Date(2025, 8, 14), title: 'Music Video "Starlight"' }, // September 14, 2025
        { date: new Date(2025, 9, 2), title: 'Tour Announcement' }, // October 2, 2025 (future)
        { date: new Date(2025, 10, 15), title: 'EP Release' }, // November 15, 2025 (future)
    ];

    const [currentMonth, setCurrentMonth] = useState(new Date());

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sunday, 1 = Monday, etc.
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const days = [];

        // Add padding for previous month's days
        for (let i = firstDayOfMonth; i > 0; i--) {
            days.push({ day: '', isCurrentMonth: false });
        }

        // Add days of the current month
        for (let i = 1; i <= daysInMonth; i++) {
            const dayDate = new Date(year, month, i);
            const release = releases.find(rel => rel.date.toDateString() === dayDate.toDateString());
            days.push({
                day: i,
                isCurrentMonth: true,
                isRelease: !!release,
                releaseTitle: release ? release.title : null,
            });
        }
        return days;
    };

    const handlePrevMonth = () => {
        setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    };

    const days = getDaysInMonth(currentMonth);

    const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const isDarkMode = theme === 'dark';

    return (
        <div className={`relative w-full h-full flex flex-col p-6 rounded-[32px] overflow-hidden backdrop-blur-2xl border ${isDarkMode ? 'bg-slate-900/40 text-white border-white/20' : 'bg-white/40 text-slate-900 border-slate-900/20'}`}>
            {/* Header */}
            <div className="flex items-center justify-between pt-2 pb-6 border-b border-white/10">
                <button onClick={onClose} className="text-white/70">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-lg font-semibold">Calendar</div>
                <div className="w-6 h-6"></div> {/* Spacer */}
            </div>

            {/* Calendar View */}
            <div className="flex-1 overflow-y-auto">
                {/* Month Navigation */}
                <div className="flex justify-between items-center mb-6">
                    <button onClick={handlePrevMonth} className="text-white/70">
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <h2 className="text-xl font-bold">{monthName}</h2>
                    <button onClick={handleNextMonth} className="text-white/70">
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>

                {/* Day of the week headers */}
                <div className="grid grid-cols-7 text-center text-sm font-semibold text-gray-300 mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <span key={day}>{day}</span>
                    ))}
                </div>

                {/* Day grid */}
                <div className="grid grid-cols-7 gap-2">
                    {days.map((day, index) => (
                        <div key={index} className={`flex flex-col items-center justify-center h-12 w-full rounded-full ${day.isCurrentMonth ? (isDarkMode ? 'text-white' : 'text-slate-900') : 'text-gray-600'}`}>
                            <span className={`text-md font-medium ${day.isRelease ? 'relative w-10 h-10 flex items-center justify-center rounded-full bg-blue-500/80 text-white shadow-lg transform scale-105' : ''}`}>
                                {day.day}
                                {day.isRelease && (
                                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-1 text-xs bg-slate-900/80 text-white rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100">
                                        {day.releaseTitle}
                                    </span>
                                )}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// New Notes App Component
const NotesApp = ({ onClose, theme }) => {
    const initialNotes = [
        {
            id: 1,
            title: "Cryptic Whispers",
            content: "The signal is strongest at dawn, where the static meets the rain. They said the key was in the rhythm, not the melody.",
            date: "Today",
            color: "bg-yellow-500/30"
        },
        {
            id: 2,
            title: "Future Song Idea",
            content: "Verse 1: City lights blur into a watercolor sky. Chasing ghosts of what we used to be. The echo in the alley is a reminder of your voice. Chorus: 'We could fall like satellites, burn up in the atmosphere.'",
            date: "Yesterday",
            color: "bg-blue-500/30"
        },
        {
            id: 3,
            title: "Project Alpha",
            content: "Revisit the modular synth patterns. Add more decay to the bass line. The vocal sample needs to be reversed and stretched. Check the 'Clouds' project for inspiration.",
            date: "2 weeks ago",
            color: "bg-purple-500/30"
        },
        {
            id: 4,
            title: "Thought Fragment",
            content: "How does one capture the sound of a memory? Is it the texture, the silence, or the emotion that comes with it?",
            date: "1 month ago",
            color: "bg-red-500/30"
        }
    ];

    const [notes, setNotes] = useState(initialNotes);
    const [newNoteContent, setNewNoteContent] = useState('');

    const addNewNote = () => {
        if (newNoteContent.trim() !== '') {
            const newNote = {
                id: Date.now(),
                title: "New Note",
                content: newNoteContent,
                date: "Today",
                color: "bg-gray-500/30"
            };
            setNotes([newNote, ...notes]);
            setNewNoteContent('');
        }
    };

    const isDarkMode = theme === 'dark';

    return (
        <div className={`relative w-full h-full flex flex-col p-6 rounded-[32px] overflow-hidden backdrop-blur-2xl border ${isDarkMode ? 'bg-slate-900/40 text-white border-white/20' : 'bg-white/40 text-slate-900 border-slate-900/20'}`}>
            {/* Header */}
            <div className="flex items-center justify-between pt-2 pb-6 border-b border-white/10">
                <button onClick={onClose} className="text-white/70">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-lg font-semibold">Notes</div>
                <button className="text-white/70">
                    <Search className="w-6 h-6" />
                </button>
            </div>

            {/* Notes List */}
            <div className="flex-1 overflow-y-auto">
                {notes.map(note => (
                    <div key={note.id} className={`${note.color} rounded-2xl p-6 mb-4 backdrop-blur-xl shadow-lg border border-white/20`}>
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-lg">{note.title}</h3>
                            <span className="text-xs text-gray-300 font-light">{note.date}</span>
                        </div>
                        <p className="text-sm font-light">{note.content}</p>
                    </div>
                ))}
            </div>

            {/* New Note Input */}
            <div className={`mt-4 p-4 rounded-full flex items-center shadow-lg backdrop-blur-xl border ${isDarkMode ? 'bg-white/10 text-white border-white/10' : 'bg-slate-900/10 text-slate-900 border-slate-900/10'}`}>
                <input
                    type="text"
                    placeholder="Create a new note..."
                    value={newNoteContent}
                    onChange={(e) => setNewNoteContent(e.target.value)}
                    onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                            addNewNote();
                        }
                    }}
                    className="flex-1 bg-transparent placeholder-gray-400 outline-none px-2"
                />
                <button onClick={addNewNote} className="bg-white/20 p-2 rounded-full">
                    <Plus className="text-white w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

// New Settings App Component (functional)
const SettingsApp = ({ onClose, currentWallpaper, setWallpaper, theme, setTheme }) => {
    // Wallpapers are now just color codes
    const wallpapers = ['#da4a44', '#111827', '#0982D1', '#F9E910'];
    const isDarkMode = theme === 'dark';

    return (
        <div className={`relative w-full h-full flex flex-col p-6 rounded-[32px] overflow-hidden backdrop-blur-2xl border ${isDarkMode ? 'bg-slate-900/40 text-white border-white/20' : 'bg-white/40 text-slate-900 border-slate-900/20'}`}>
            {/* Header */}
            <div className="flex items-center justify-between pt-2 pb-6 border-b border-white/10">
                <button onClick={onClose} className="text-white/70">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-lg font-semibold">Settings</div>
                <div className="w-6 h-6"></div> {/* Spacer */}
            </div>

            {/* Settings Sections */}
            <div className="flex-1 overflow-y-auto">
                {/* Theme Section */}
                <div className={`rounded-2xl p-6 mb-6 backdrop-blur-xl shadow-inner border ${isDarkMode ? 'bg-white/10 border-white/10' : 'bg-slate-900/10 border-slate-900/10'}`}>
                    <h3 className="text-md font-light mb-4">Theme</h3>
                    <div className="flex justify-around items-center space-x-4">
                        <button
                            onClick={() => setTheme('dark')}
                            className={`p-4 rounded-full flex-1 flex flex-col items-center border ${isDarkMode ? 'bg-white/10 text-white border-white/20 ring-2 ring-indigo-500' : 'bg-white/50 text-slate-900 border-slate-900/20'}`}
                        >
                            <Moon className="w-6 h-6" />
                            <span className="mt-2 text-sm font-light">Dark</span>
                        </button>
                        <button
                            onClick={() => setTheme('light')}
                            className={`p-4 rounded-full flex-1 flex flex-col items-center border ${!isDarkMode ? 'bg-slate-900/10 text-slate-900 border-slate-900/20 ring-2 ring-indigo-500' : 'bg-white/10 text-white border-white/20'}`}
                        >
                            <Sun className="w-6 h-6" />
                            <span className="mt-2 text-sm font-light">Light</span>
                        </button>
                    </div>
                </div>

                {/* Sound & Haptics Section */}
                <div className={`rounded-2xl p-6 mb-6 backdrop-blur-xl shadow-inner border ${isDarkMode ? 'bg-white/10 border-white/10' : 'bg-slate-900/10 border-slate-900/10'}`}>
                    <h3 className="text-md font-light mb-4">Sound & Haptics</h3>
                    <div className="flex items-center justify-between mb-4">
                        <Volume2 className="w-6 h-6 text-gray-400" />
                        <span className="flex-1 ml-4 font-light">System Sounds</span>
                        <input type="checkbox" className="w-5 h-5 rounded-full accent-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                        <Sliders className="w-6 h-6 text-gray-400" />
                        <span className="flex-1 ml-4 font-light">Haptic Feedback Intensity</span>
                        <input type="range" className="flex-1 accent-indigo-500" />
                    </div>
                </div>

                {/* Wallpaper Section - Updated to use solid color divs */}
                <div className={`rounded-2xl p-6 mb-6 backdrop-blur-xl shadow-inner border ${isDarkMode ? 'bg-white/10 border-white/10' : 'bg-slate-900/10 border-slate-900/10'}`}>
                    <h3 className="text-md font-light mb-2">Wallpaper</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {wallpapers.map((color, index) => (
                            <button
                                key={index}
                                onClick={() => setWallpaper(color)}
                                className={`w-full h-32 rounded-lg overflow-hidden relative transition-all transform ${currentWallpaper === color ? 'ring-4 ring-indigo-500' : ''}`}
                            >
                                <div style={{ backgroundColor: color }} className="w-full h-full object-cover"></div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Developer Options */}
                <div className={`rounded-2xl p-6 mb-6 backdrop-blur-xl shadow-inner border ${isDarkMode ? 'bg-white/10 border-white/10' : 'bg-slate-900/10 border-slate-900/10'}`}>
                    <h3 className="text-md font-light mb-2">Developer Options</h3>
                    <button onClick={() => alert("Diagnostics complete. All systems nominal.")} className="w-full p-3 rounded-full flex items-center justify-center space-x-2 text-sm font-light bg-green-500/20 text-green-400">
                        <Telescope className="w-4 h-4" />
                        <span>Run Diagnostics</span>
                    </button>
                </div>

                {/* About Section */}
                <div className={`rounded-2xl p-6 mb-6 backdrop-blur-xl shadow-inner border ${isDarkMode ? 'bg-white/10 border-white/10' : 'bg-slate-900/10 border-slate-900/10'}`}>
                    <h3 className="text-md font-light mb-2">About</h3>
                    <ul className="divide-y divide-white/10">
                        <li className="flex justify-between py-2">
                            <span className="font-light">OS Version</span>
                            <span className="text-gray-400 font-light">AWAKEN OS 1.0</span>
                        </li>
                        <li className="flex justify-between py-2">
                            <span className="font-light">Model</span>
                            <span className="text-gray-400 font-light">Prototype MK-I</span>
                        </li>
                        <li className="flex justify-between py-2">
                            <span className="font-light">Storage</span>
                            <span className="text-gray-400 font-light">10GB used of 128GB</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

const Sun = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="M4.93 4.93l1.41 1.41" />
        <path d="M17.66 17.66l1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="M4.93 19.07l1.41-1.41" />
        <path d="M17.66 6.34l1.41-1.41" />
    </svg>
);


// The main App component that manages state and renders the correct view
const App = () => {
    const [activeApp, setActiveApp] = useState('main');
    const [theme, setTheme] = useState('dark');

    // Initial and pre-made wallpapers are now just color codes
    const wallpapers = {
        dark: '#111827',
        light: '#d1d5db',
        red: '#da4a44',
        blue: '#0982D1',
        yellow: '#F9E910'
    };
    
    // Determine the initial wallpaper based on the theme
    const [currentWallpaper, setCurrentWallpaper] = useState(wallpapers.dark);


    const backgroundStyle = {
        // Use a background color instead of an image URL
        backgroundColor: currentWallpaper,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
    };

    const handleTwitchClick = () => {
        window.open('https://www.twitch.tv/joshotisofficial', '_blank');
        setActiveApp('main');
    };

    const handleInstagramClick = () => {
        window.open('https://www.instagram.com/josh.otis/', '_blank');
        setActiveApp('main');
    };

    const handleTwitterClick = () => {
        window.open('https://x.com/salvadorlector', '_blank');
        setActiveApp('main');
    };

    const renderActiveApp = () => {
        switch (activeApp) {
            case 'phone':
                return <PhoneApp onClose={() => setActiveApp('main')} theme={theme} />;
            case 'messages':
                return <MessagesApp onClose={() => setActiveApp('main')} theme={theme} />;
            case 'music':
                return <MusicApp onClose={() => setActiveApp('main')} theme={theme} />;
            case 'photos':
                return <PhotosApp onClose={() => setActiveApp('main')} theme={theme} />;
            case 'camera':
                return <CameraApp onClose={() => setActiveApp('main')} theme={theme} />;
            case 'calendar':
                return <CalendarApp onClose={() => setActiveApp('main')} theme={theme} />;
            case 'notes':
                return <NotesApp onClose={() => setActiveApp('main')} theme={theme} />;
            case 'twitch':
                handleTwitchClick();
                return <MainUI theme={theme} />;
            case 'instagram':
                handleInstagramClick();
                return <MainUI theme={theme} />;
            case 'twitter':
                handleTwitterClick();
                return <MainUI theme={theme} />;
            case 'settings':
                return (
                    <SettingsApp
                        onClose={() => setActiveApp('main')}
                        currentWallpaper={currentWallpaper}
                        setWallpaper={setCurrentWallpaper}
                        theme={theme}
                        setTheme={setTheme}
                    />
                );
            default:
                return (
                    <MainUI
                        onPhoneClick={() => setActiveApp('phone')}
                        onMessageClick={() => setActiveApp('messages')}
                        onMusicClick={() => setActiveApp('music')}
                        onPhotosClick={() => setActiveApp('photos')}
                        onCameraClick={() => setActiveApp('camera')}
                        onCalendarClick={() => setActiveApp('calendar')}
                        onNotesClick={() => setActiveApp('notes')}
                        onTwitchClick={() => setActiveApp('twitch')}
                        onInstagramClick={() => setActiveApp('instagram')}
                        onTwitterClick={() => setActiveApp('twitter')}
                        onSettingsClick={() => setActiveApp('settings')}
                        theme={theme}
                    />
                );
        }
    };

    return (
        <div className={`min-h-screen w-screen relative flex items-center justify-center p-4 font-sans overflow-hidden transition-colors duration-500`} style={backgroundStyle}>
            {/* Liquid Background Effect (now behind everything, on the main app div) */}
            <div className={`absolute inset-0 z-0`}></div>

            {/* Content Container */}
            <div className={`relative z-10 w-full max-w-sm h-[90vh] rounded-3xl overflow-hidden shadow-2xl`}>
                {renderActiveApp()}
            </div>

            <style>{`
                @keyframes pulse-slow {
                    0%, 100% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                }

                .animate-pulse-slow {
                    background-size: 200% 200%;
                    animation: pulse-slow 10s ease infinite;
                }
            `}</style>
        </div>
    );
};

export default App;
