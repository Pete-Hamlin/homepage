import readeckProxyHandler from "./proxy.js";

const widget = {
  api: "{url}/api/{endpoint}",
  proxyHandler: readeckProxyHandler,

  mappings: {
    unread: {
      endpoint: "bookmarks",
      params: ["read_status"],
    },
    bookmarks: {
      endpoint: "bookmarks",
    },
    favorites: {
      endpoint: "bookmarks",
      params: ["is_marked"],
    },
    highlights: {
      endpoint: "bookmarks/annotations",
    },
  },
};

export default widget;
