import Block from "components/services/widget/block";
import Container from "components/services/widget/container";

import useWidgetAPI from "utils/proxy/use-widget-api";

export default function Component({ service }) {
  const { widget } = service;

  const { data: unreadData, error: unreadError } = useWidgetAPI(widget, "unread", {
    read_status: "unread",
  });

  const { data: bookmarkData, error: bookmarkError } = useWidgetAPI(widget, "bookmarks");
  const { data: favoritesData, error: favoritesError } = useWidgetAPI(widget, "favorites", { is_marked: true});
  const { data: highlightsData, error: highlightsError } = useWidgetAPI(widget, "highlights");

  const error = unreadError || bookmarkError || favoritesError || highlightsError;
  if (error) {
    return <Container service={service} error={error} />;
  }

  console.log("Bookmarkdata:", bookmarkData);
  console.log("unread:", unreadData);

  return (
    <Container service={service}>
      {unreadData ? <Block label="readeck.unread" value={unreadData.count} /> : <Block label="readeck.unread" />}
      {bookmarkData ? (
        <Block label="readeck.bookmarks" value={bookmarkData.count} />
      ) : (
        <Block label="readeck.bookmarks" />
      )}
      {favoritesData ? <Block label="readeck.favorites" value={favoritesData.count} /> : <Block label="readeck.favorites" />}
      {highlightsData ? <Block label="readeck.highlights" value={highlightsData.count} /> : <Block label="readeck.highlights" />}
    </Container>
  );
}
