
/**
 * To support static rendering, this value needs to be re-calculated on the client side for web
 */
/**
 * Force bright theme on web as well. For static rendering we previously
 * hydrated the value, but here we always return 'light' to keep UI bright.
 */
export function useColorScheme(): 'light' | 'dark' {
  return 'light';
}
