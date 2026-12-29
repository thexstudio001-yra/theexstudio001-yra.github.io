-- Replace the launch-placeholder wording on the Image credits page with copy
-- that describes how the site actually uses its credited reference images.

update public.site_pages
set description = 'Image credits, licences and sources for photographs used on the Kashmir Emporium website.',
    intro = 'Reference images on this site show the kind of object the shop carries. Each is credited to its source below.'
where slug = 'credits';
