-- Fill missing RAM values for Google Pixel phone catalogue records.
-- Source: Google's official Pixel hardware specifications:
-- https://support.google.com/pixelphone/answer/7158570
-- https://support.google.com/pixelphone/answer/16043605
--
-- Idempotent and conservative: only fills NULL RAM values. Existing
-- owner-entered RAM values, storage, prices, stock and images are untouched.
-- The corresponding active catalogue update was verified on 2026-12-03.

UPDATE public.products
SET ram = CASE model
  WHEN 'Pixel 3 XL' THEN '4GB'
  WHEN 'Pixel 4 XL' THEN '6GB'
  WHEN 'Pixel 4a' THEN '6GB'
  WHEN 'Pixel 5' THEN '8GB'
  WHEN 'Pixel 5a' THEN '6GB'
  WHEN 'Pixel 6' THEN '8GB'
  WHEN 'Pixel 6 Pro' THEN '12GB'
  WHEN 'Pixel 6a' THEN '6GB'
  WHEN 'Pixel 7' THEN '8GB'
  WHEN 'Pixel 7 Pro' THEN '12GB'
  WHEN 'Pixel 7a' THEN '8GB'
  WHEN 'Pixel 8' THEN '8GB'
  WHEN 'Pixel 8 Pro' THEN '12GB'
  WHEN 'Pixel 8a' THEN '8GB'
  WHEN 'Pixel 9' THEN '12GB'
  WHEN 'Pixel 9 Pro' THEN '16GB'
  WHEN 'Pixel 9 Pro Fold' THEN '16GB'
  WHEN 'Pixel 9 Pro XL' THEN '16GB'
END
WHERE active = true
  AND category = 'Phone'
  AND brand = 'Google Pixel'
  AND ram IS NULL
  AND model IN (
    'Pixel 3 XL', 'Pixel 4 XL', 'Pixel 4a', 'Pixel 5', 'Pixel 5a',
    'Pixel 6', 'Pixel 6 Pro', 'Pixel 6a', 'Pixel 7', 'Pixel 7 Pro',
    'Pixel 7a', 'Pixel 8', 'Pixel 8 Pro', 'Pixel 8a', 'Pixel 9',
    'Pixel 9 Pro', 'Pixel 9 Pro Fold', 'Pixel 9 Pro XL'
  );
