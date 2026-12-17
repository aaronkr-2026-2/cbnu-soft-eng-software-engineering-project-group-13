# System Architecture

## Overview

```text
[ Browser / React SPA (Netlify) ]
        │
        ├── Firebase Auth (ID Token)
        │
        └── REST API (HTTPS + Bearer Token)
                  │
                  ▼
      [ Express API (Render) ]
                  │
                  ▼
        [ MongoDB Atlas ]
```
