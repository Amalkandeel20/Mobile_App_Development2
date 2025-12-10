import { Platform } from "react-native";
import {
  IPQS_API_KEY,
  IPQS_URL_BASE,
  CORS_PROXY_BASE,
} from "../config/ipqsConfig";

// This function never throws to the caller.
// It always returns an object: { ok, unsafe, malware, phishing, riskScore, errorMessage, raw }
export async function scanUrl(rawUrl) {
  const url = rawUrl.trim();
  if (!url) {
    return {
      ok: false,
      errorMessage: "URL is empty",
    };
  }

  try {
    const targetUrl = `${IPQS_URL_BASE}/${IPQS_API_KEY}/${encodeURIComponent(
      url
    )}`;
    const finalUrl =
      Platform.OS === "web"
        ? `${CORS_PROXY_BASE}/?${encodeURIComponent(targetUrl)}`
        : targetUrl;

    console.log("Fetching:", finalUrl);
    const res = await fetch(finalUrl);

    if (!res.ok) {
      const text = await res.text();
      console.log("Non-OK response body:", text);
      return {
        ok: false,
        errorMessage: `API error ${res.status}`,
        raw: text,
      };
    }

    let data;
    try {
      data = await res.json();
    } catch (e) {
      console.log("JSON parse error:", e);
      return {
        ok: false,
        errorMessage: "Invalid JSON from API",
      };
    }

    console.log("IPQS raw result:", data);

    return {
      ok: true,
      unsafe: data.unsafe,
      malware: data.malware,
      phishing: data.phishing,
      riskScore: data.risk_score,
      raw: data,
    };
  } catch (e) {
    console.log("Network or fetch error in scanUrl:", e);
    return {
      ok: false,
      errorMessage: e.message || "Unknown error",
    };
  }
}
