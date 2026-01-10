// --- YOUTUBE API CONFIGURATION ---
// PENTING: Untuk mengaktifkan fitur Live YouTube API:
// 1. Kunjungi: https://console.cloud.google.com/apis/credentials
// 2. Buat Project Baru & Enable "YouTube Data API v3"
// 3. Buat "API Key" (Credentials)
// 4. Copas API Key anda di bawah ini menggantikan 'YOUR_API_KEY_HERE'

export const YOUTUBE_API_KEY = 'YOUR_API_KEY_HERE';
const CHANNEL_ID = 'UCwobzUc3z-0PrFpoRxNszXQ'; // Great Meditation Channel

// Mock data in case API fails or no key is provided
const MOCK_VIDEOS = [
    {
        id: { videoId: 'inpok4MKVLM' },
        snippet: {
            title: '5-Minute Meditation You Can Do Anywhere',
            description: 'In just 5 minutes you can reset your day in a positive way.',
            thumbnails: { medium: { url: 'https://img.youtube.com/vi/inpok4MKVLM/mqdefault.jpg' } }
        }
    },
    {
        id: { videoId: 'O-6f5wQXSu8' },
        snippet: {
            title: '10-Minute Meditation for Anxiety',
            description: 'A daily practice to reduce anxiety and stress.',
            thumbnails: { medium: { url: 'https://img.youtube.com/vi/O-6f5wQXSu8/mqdefault.jpg' } }
        }
    },
    {
        id: { videoId: 'ZToicYcHIOU' },
        snippet: {
            title: 'Daily Calm | 10 Minute Mindfulness Meditation',
            description: 'A 10-minute mindfulness meditation to calm your mind.',
            thumbnails: { medium: { url: 'https://img.youtube.com/vi/ZToicYcHIOU/mqdefault.jpg' } }
        }
    },
    {
        id: { videoId: 'itZMM5gCboo' },
        snippet: {
            title: '15 Min Meditation for Clarity & Focus',
            description: 'Start your day with clarity, focus and energy.',
            thumbnails: { medium: { url: 'https://img.youtube.com/vi/itZMM5gCboo/mqdefault.jpg' } }
        }
    },
    {
        id: { videoId: 'sTANio_2E0Q' },
        snippet: {
            title: 'Mindfulness Meditation for Sleep',
            description: 'Ease into sleep with this guided mindfulness practice.',
            thumbnails: { medium: { url: 'https://img.youtube.com/vi/sTANio_2E0Q/mqdefault.jpg' } }
        }
    },
    {
        id: { videoId: 'w__jW8bH5-o' },
        snippet: {
            title: 'Meditation for Inner Peace',
            description: 'Find your inner peace with this relaxing session.',
            thumbnails: { medium: { url: 'https://img.youtube.com/vi/w__jW8bH5-o/mqdefault.jpg' } }
        }
    },
    {
        id: { videoId: 'MIr3RsUWrdo' },
        snippet: {
            title: 'Breathwork for Stress Relief',
            description: 'Simple breathing techniques to lower stress levels.',
            thumbnails: { medium: { url: 'https://img.youtube.com/vi/MIr3RsUWrdo/mqdefault.jpg' } }
        }
    }
];

export const getMeditationVideos = async () => {
    try {
        if (YOUTUBE_API_KEY === 'YOUR_API_KEY_HERE') {
            console.log('Using Mock Data for YouTube (No API Key provided)');
            return MOCK_VIDEOS;
        }

        const response = await fetch(
            `https://www.googleapis.com/youtube/v3/search?key=${YOUTUBE_API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=10&type=video`
        );

        if (!response.ok) {
            throw new Error('YouTube API failed');
        }

        const data = await response.json();
        return data.items;
    } catch (error) {
        console.warn('Error fetching YouTube videos, falling back to mock data:', error);
        return MOCK_VIDEOS;
    }
};
