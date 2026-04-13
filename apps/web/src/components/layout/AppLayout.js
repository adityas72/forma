import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ThemeProvider } from "../../lib/theme";
import { Header } from "./Header";
export function AppLayout({ children }) {
    return (_jsx(ThemeProvider, { children: _jsxs("div", { className: "min-h-screen bg-cream text-charcoal transition-colors duration-300 dark:bg-ink dark:text-white", children: [_jsx(Header, {}), _jsx("main", { children: children })] }) }));
}
