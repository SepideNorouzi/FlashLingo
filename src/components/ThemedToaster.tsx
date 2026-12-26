import { Toaster } from "sonner";
import { useThemeStore } from "../store/themeStore";

function ThemedToaster() {
  const theme = useThemeStore((state) => state.theme);
  return <Toaster theme={theme} richColors position="top-right" closeButton />;
}

export default ThemedToaster;
