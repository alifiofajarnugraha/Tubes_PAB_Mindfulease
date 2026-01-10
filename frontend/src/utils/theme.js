export const theme = {
    colors: {
        background: '#FDFDFD', // Clean White
        surface: '#FFFFFF',
        primary: '#8E97FD',    // Periwinkle Blue (Brand Color)
        secondary: '#3F414E',  // Dark Midnight (Text/Heading)
        accent: '#FFC97E',     // Soft Peach/Orange
        success: '#6CB28E',    // Sage Green
        textDark: '#3F414E',   // Midnight Blue
        textLight: '#A1A4B2',  // Soft Gray
        white: '#FFFFFF',
        error: '#FF6B6B',

        // Gradients
        gradientPrimary: ['#8E97FD', '#C9CEFC'],
        gradientWarm: ['#FFC97E', '#FFE1B6'],

        // UI Colors from design
        ui: {
            purple: '#8E97FD',
            yellow: '#FFECCC',
            green: '#E6F9F5',
            darkBlue: '#03174C', // Deep Night Blue
        }
    },
    spacing: {
        xs: 4,
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
        xxl: 48,
    },
    borderRadius: {
        s: 10,
        m: 20,
        l: 30,
        xl: 40,
        circle: 9999,
    },
    typography: {
        fontFamily: {
            regular: 'Poppins-Regular',
            medium: 'Poppins-Medium',
            bold: 'Poppins-Bold',
        },
        header: {
            fontSize: 28,
            fontWeight: '700',
            color: '#3F414E',
            lineHeight: 38,
            fontFamily: 'Poppins-Bold'
        },
        subheader: {
            fontSize: 20,
            fontWeight: '600',
            color: '#3F414E',
            lineHeight: 30,
            fontFamily: 'Poppins-Bold'
        },
        body: {
            fontSize: 16,
            color: '#A1A4B2',
            lineHeight: 24,
            fontFamily: 'Poppins-Regular'
        },
        caption: {
            fontSize: 14,
            color: '#A1A4B2',
            lineHeight: 20,
            fontFamily: 'Poppins-Regular'
        },
    },
    shadows: {
        small: {
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.05,
            shadowRadius: 6,
            elevation: 2,
        },
        medium: {
            shadowColor: "#8E97FD",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.15,
            shadowRadius: 20,
            elevation: 8,
        },
        large: {
            shadowColor: "#3F414E",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.1,
            shadowRadius: 30,
            elevation: 15,
        },
    }
};

export const darkTheme = {
    colors: {
        background: '#03174C', // Deep Night Blue
        surface: '#0B1F5A',    // Slightly lighter blue for cards
        primary: '#8E97FD',    // Periwinkle Blue
        secondary: '#E6E7F2',  // Light text for secondary elements
        accent: '#FFC97E',
        success: '#6CB28E',
        textDark: '#FFFFFF',   // White text for dark mode
        textLight: '#98A1BD',  // Muted blue-grey text
        white: '#FFFFFF',
        error: '#FF6B6B',

        // Gradients
        gradientPrimary: ['#0B1F5A', '#03174C'], // Darker gradient
        gradientWarm: ['#FFC97E', '#FFE1B6'],

        ui: {
            purple: '#8E97FD',
            yellow: '#FFECCC',
            green: '#E6F9F5', // Might need adjustment (too bright?) or keep for contrast
            darkBlue: '#03174C',
        }
    },
    spacing: theme.spacing,
    borderRadius: theme.borderRadius,
    typography: {
        ...theme.typography,
        header: { ...theme.typography.header, color: '#FFFFFF' },
        subheader: { ...theme.typography.subheader, color: '#FFFFFF' },
        body: { ...theme.typography.body, color: '#98A1BD' },
        caption: { ...theme.typography.caption, color: '#98A1BD' },
    },
    shadows: {
        // Dark mode shadows are usually subtle or non-existent, but we can use lighter glows
        small: {
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 6,
            elevation: 2,
        },
        medium: {
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.4,
            shadowRadius: 20,
            elevation: 8,
        },
        large: {
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.5,
            shadowRadius: 30,
            elevation: 15,
        },
    }
};
