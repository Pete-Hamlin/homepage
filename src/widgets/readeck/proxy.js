import getServiceWidget from "utils/config/service-helpers";
import createLogger from "utils/logger";
import { formatApiCall } from "utils/proxy/api-helpers";
import { httpProxy } from "utils/proxy/http";
import widgets from "widgets/widgets";

const logger = createLogger("readeckProxyHandler");

async function fetchCountFromReadeckAPI(endpoint, widget, req) {
  const api = widgets?.[widget.type]?.api;
  if (!api) {
    return [403, null];
  }

  const url = new URL(formatApiCall(widgets[widget.type].api, { endpoint, ...widget }));

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${widget.key}`,
    ...(widgets[widget.type].headers ?? {}),
    ...(widget.headers ?? {}),
    ...(req.extraHeaders ?? {}),
  };

  const [status, _contentType, data, resHeaders] = await httpProxy(url, {
    method: req.method,
    withCredentials: true,
    credentials: "include",
    headers,
  });

  if (status !== 200) {
    logger.error("HTTP %d communicating with Readeck. Data: %s", status, data.toString());
    return [status, data];
  }

  try {
    const count = resHeaders["total-count"];
    return [status, count];
  } catch (e) {
    logger.error("Error processing Readeck API data. Data: %s", data.toString());
    return [status, null];
  }
}

export default async function readeckProxyHandler(req, res) {
  const { group, service, endpoint, index } = req.query;
  if (!group || !service) {
    logger.debug("Invalid or missing service '%s' or group '%s'", service, group);
    return null;
  }

  const widget = await getServiceWidget(group, service, index);

  if (!widget) {
    logger.debug("Invalid or missing widget for service '%s' in group '%s'", service, group);
    return res.status(400).json({ error: "Invalid proxy service type" });
  }

  logger.debug("Getting counts from Readeck API");
  const [status, count] = await fetchCountFromReadeckAPI(endpoint, widget, req);

  const data = {
    count,
  };

  if (status !== 200)
    return res.status(status).send(data);
  return res.send(data);
}
