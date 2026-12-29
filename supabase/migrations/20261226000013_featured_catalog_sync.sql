-- Keep homepage featured selections and the Best Collection aligned with the
-- curated pieces that are actually carried online.
update public.products
   set featured = true,
       updated_at = now()
 where featured is distinct from true
   and id in (
     'pash-pashmina-jali-red',
     'pash-moon-light-stole',
     'pash-soozni-work-pure-pashmina',
     'pash-pure-pashmina-border-shawl'
   );

update public.products
   set featured = false,
       updated_at = now()
 where featured = true
   and id not in (
     'pash-pashmina-jali-red',
     'pash-moon-light-stole',
     'pash-soozni-work-pure-pashmina',
     'pash-pure-pashmina-border-shawl'
   );

delete from public.collection_products
 where collection_slug = 'best-collection'
   and product_id not in (
     'pash-pashmina-jali-red',
     'pash-moon-light-stole',
     'pash-soozni-work-pure-pashmina',
     'pash-pure-pashmina-border-shawl'
   );

insert into public.collection_products (collection_slug, product_id, sort_order)
select 'best-collection', v.product_id, v.sort_order
  from (values
    ('pash-pashmina-jali-red', 0),
    ('pash-moon-light-stole', 1),
    ('pash-soozni-work-pure-pashmina', 2),
    ('pash-pure-pashmina-border-shawl', 3)
  ) as v(product_id, sort_order)
 where exists (select 1 from public.collections where slug = 'best-collection')
on conflict (collection_slug, product_id) do update set sort_order = excluded.sort_order;
