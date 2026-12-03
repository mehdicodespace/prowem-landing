"use client";

import axios from "axios";
import { useEffect, useState } from "react";

// loads the texts of the page from the api
export function useContent(locale: string) {
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    // t= is to avoid the browser cache
    axios.get("/api/content?locale=" + locale + "&t=" + Date.now()).then((res) => {
      console.log("content loaded", res.data);
      setContent(res.data.data[locale]);
    });
  }, []);

  return content;
}

export function t(content: any, key: string) {
  if (content[key]) {
    return content[key];
  }
  return key;
}
