---
title: Readeck
description: Readeck Widget Configuration
---

Learn more about [Readeck](https://readeck.org/en/).

Allowed fields: `["unread", "bookmarks", "favorites", "highlights"]`.

```yaml
widget:
  type: linkwarden
  url: http://linkwarden.host.or.ip
  key: myApiKeyHere # On your Readeck install, go to Settings > API Tokens. Generate a token.
  fields: ["unread", "bookmarks", ...] # Optional
```
