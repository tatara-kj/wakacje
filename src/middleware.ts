/**
 * Polska typografia dla całego serwisu: twarde spacje, żeby na końcu wiersza nie zostawały
 * „sierotki” (jednoliterowe spójniki i przyimki), a liczby nie odrywały się od jednostek.
 * Działa na gotowym HTML każdej strony (w podglądzie i w buildzie), tylko w tekście:
 * pomija znaczniki i ich atrybuty oraz <script>, <style>, <pre>, <code>, <textarea>, <title>.
 */
import { defineMiddleware } from "astro:middleware";
import { polishTypography } from "./scripts/typography";

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) return res;
  const html = await res.text();
  return new Response(polishTypography(html), { status: res.status, statusText: res.statusText, headers: res.headers });
});
