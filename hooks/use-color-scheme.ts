/**
 * Force the app to use the light (bright) theme regardless of system settings.
 * This returns a constant 'light' value so the UI always uses the bright color palette.
 */
export function useColorScheme(): 'light' | 'dark' {
	return 'light';
}
