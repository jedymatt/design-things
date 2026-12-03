import { cleanup } from "@testing-library/react";
import { afterEach } from "vite-plus/test";

afterEach(cleanup);

// jsdom doesn't implement scrolling; the demo scrolls to the top after each page change.
window.scrollTo = () => {};
