import {
  Outlet,
  ScrollRestoration,
  // useMatches,
  // useNavigation,
  // type GetScrollRestorationKeyFunction,
  // type UIMatch,
} from "react-router";
import Navbar from "../components/ui/Navbar";
import ScrollToTop from "../components/ScrollToTop";
import WhatsAppButton from "../components/WhatsAppButton";


export const MainLayout = () => {
  // let navigation = useNavigation();

  // You can provide a custom implementation of what "key" should be used to
  // cache scroll positions for a given location.  Using the location.key will
  // provide standard browser behavior and only restore on back/forward
  // navigations.  Using location.pathname will provide more aggressive
  // restoration and will also restore on normal link navigations to a
  // previously-accessed path.  Or - go nuts and lump many pages into a
  // single key (i.e., anything /wizard/* uses the same key)!
  // const getKey = useCallback(
  //   (location: Location, matches: ReturnType<typeof useMatches>) => {
  //     const match = matches.find(
  //       (m: UIMatch<unknown, unknown>) =>
  //         (m.handle as { scrollMode?: string })?.scrollMode
  //     );
  //     if (match?.handle?.scrollMode === "pathname") {
  //       return location.pathname;
  //     }

  //     return location.key;
  //   },
  //   []
  // );
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <ScrollToTop />
      <ScrollRestoration />
      <WhatsAppButton />
    </div>
  );
};
