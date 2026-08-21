import Block from "components/services/widget/block";
import Container from "components/services/widget/container";

import useWidgetAPI from "utils/proxy/use-widget-api";

export default function Component({ service }) {
  const { widget } = service;

  const { data: linksData, error: linksError } = useWidgetAPI(widget, "bookmarks");
  const { data: tagsData, error: tagsError } = useWidgetAPI(widget, "archived");
  const { data: archiveData, error: archiveError } = useWidgetAPI(widget, "tags");

  const error = linksError || tagsError || archiveError;
  if (error) {
    return <Container service={service} error={error} />;
  }

  if (!linksData || !tagsData || !archiveData) {
    return (
      <Container service={service}>
        <Block label="linkding.links" />
        <Block label="linkding.archived" />
        <Block label="linkding.tags" />
      </Container>
    );
  }

  return (
    <Container service={service}>
      <Block label="linkding.links" value={linksData.count} />
      <Block label="linkding.archived" value={archiveData.count} />
      <Block label="linkding.tags" value={tagsData.count} />
    </Container>
  );
}
