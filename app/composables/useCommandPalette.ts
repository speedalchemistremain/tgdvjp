// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const useCommandPalette = () => {
  const isOpen = useState<boolean>("command-palette-open", () => false);
  return {
    isOpen,
    open: () => (isOpen.value = true),
    close: () => (isOpen.value = false),
    toggle: () => (isOpen.value = !isOpen.value),
  };
};
