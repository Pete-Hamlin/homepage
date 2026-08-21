import credentialedProxyHandler from "utils/proxy/handlers/credentialed";

const widget = {
  api: "{url}/api/{endpoint}",
  proxyHandler: credentialedProxyHandler,

  mappings: {
    bookmarks: {
      endpoint: "bookmarks/",
    },
    archived: {
      endpoint: "bookmarks/archived/",
    },
    tags: {
      endpoint: "tags/",
    },
  },
};

export default widget;
