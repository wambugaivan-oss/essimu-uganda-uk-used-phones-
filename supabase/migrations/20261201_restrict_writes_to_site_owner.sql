-- APPLIED 2026-12-01 to project ptlciktuhfmmbrgmowid (approved by the site owner).
-- Only the owner's admin account may add, change or delete products, blog posts and images.
-- Read access is unchanged. Tested inside a rolled-back transaction before applying.
do $migration$
declare owner uuid;
begin
  select id into strict owner from auth.users where email='wambugaivan@gmail.com';
  execute format('alter policy "Authenticated users can insert products" on public.products with check ((select auth.uid()) = %L::uuid)', owner);
  execute format('alter policy "Authenticated users can update products" on public.products using ((select auth.uid()) = %1$L::uuid) with check ((select auth.uid()) = %1$L::uuid)', owner);
  execute format('alter policy "Authenticated users can delete products" on public.products using ((select auth.uid()) = %L::uuid)', owner);
  execute format('alter policy "Authenticated can insert posts" on public.blog_posts with check ((select auth.uid()) = %L::uuid)', owner);
  execute format('alter policy "Authenticated can update posts" on public.blog_posts using ((select auth.uid()) = %L::uuid)', owner);
  execute format('alter policy "Authenticated can delete posts" on public.blog_posts using ((select auth.uid()) = %L::uuid)', owner);
  execute format('alter policy "Authenticated can upload product images" on storage.objects with check (bucket_id = ''product-images'' and (select auth.uid()) = %L::uuid)', owner);
  execute format('alter policy "Authenticated can update product images" on storage.objects using (bucket_id = ''product-images'' and (select auth.uid()) = %1$L::uuid) with check (bucket_id = ''product-images'' and (select auth.uid()) = %1$L::uuid)', owner);
  execute format('alter policy "Authenticated can delete product images" on storage.objects using (bucket_id = ''product-images'' and (select auth.uid()) = %L::uuid)', owner);
  execute format('alter policy "Anyone can upload an avatar." on storage.objects with check (bucket_id = ''avatars'' and (select auth.uid()) = %L::uuid)', owner);
end
$migration$;

-- ROLLBACK (run by hand only if needed):
-- alter policy "Authenticated users can insert products" on public.products with check (true);
-- alter policy "Authenticated users can update products" on public.products using (true) with check (true);
-- alter policy "Authenticated users can delete products" on public.products using (true);
-- alter policy "Authenticated can insert posts" on public.blog_posts with check (auth.role() = 'authenticated');
-- alter policy "Authenticated can update posts" on public.blog_posts using (auth.role() = 'authenticated');
-- alter policy "Authenticated can delete posts" on public.blog_posts using (auth.role() = 'authenticated');
-- alter policy "Authenticated can upload product images" on storage.objects with check (bucket_id = 'product-images');
-- alter policy "Authenticated can update product images" on storage.objects using (bucket_id = 'product-images') with check (bucket_id = 'product-images');
-- alter policy "Authenticated can delete product images" on storage.objects using (bucket_id = 'product-images');
-- alter policy "Anyone can upload an avatar." on storage.objects with check (bucket_id = 'avatars');
