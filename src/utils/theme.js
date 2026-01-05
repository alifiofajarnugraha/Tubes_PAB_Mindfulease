export const theme = {
    colors: {
        background: '#FAFAF9', // Warm off-white (Stone-50)
        surface: '#FFFFFF',
        primary: '#577590',    // Soothing Blue-Grey
        secondary: '#F4ACB7',  // Soft Pink/Coral
        accent: '#9D8189',     // Muted Mauve
        success: '#95D5B2',    // Calming Green
        textDark: '#2D3748',   // Dark Gray (not black)
        textLight: '#718096',  // Medium Gray
        white: '#FFFFFF',
        error: '#EF4444',
        
        // Gradients (simulated as array for compatibility if needed, or single colors)
        gradientPrimary: ['#577590', '#43AA8B'],
        gradientWarm: ['#F4ACB7', '#FFCAD4'],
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
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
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
            color: '#2D3748',
            lineHeight: 34,
        },
        subheader: {
            fontSize: 20,
            fontWeight: '600',
            color: '#2D3748',
            lineHeight: 28,
        },
        body: {
            fontSize: 16,
            color: '#4A5568',
            lineHeight: 24,
        },
        caption: {
            fontSize: 14,
            color: '#718096',
            lineHeight: 20,
        },
    },
    shadows: {
        small: {
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.05,
            shadowRadius: 3.84,
            elevation: 2,
        },
        medium: {
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 4,
            },
            shadowOpacity: 0.1,
            shadowRadius: 5.46,
            elevation: 4,
        },
        large: {
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 10,
            },
            shadowOpacity: 0.1,
            shadowRadius: 10,
            elevation: 10,
        },
    }
};
