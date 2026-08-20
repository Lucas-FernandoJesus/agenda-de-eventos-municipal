begin;

select plan(19);

select has_table(
  'public',
  'categories',
  'categories table should exist'
);

select col_is_pk(
  'public',
  'categories',
  'id',
  'categories.id should be the primary key'
);

select has_trigger(
  'public',
  'categories',
  'categories_set_updated_at',
  'categories should keep updated_at current'
);

select is(
  (
    select relrowsecurity
    from pg_class
    where oid = 'public.categories'::regclass
  ),
  true,
  'categories should have row level security enabled'
);

select policies_are(
  'public',
  'categories',
  array['categories_select_active'],
  'categories should expose only the expected policy'
);

select ok(
  has_table_privilege('anon', 'public.categories', 'select')
    and has_table_privilege('authenticated', 'public.categories', 'select'),
  'frontend roles should receive select privilege'
);

select ok(
  not has_table_privilege('anon', 'public.categories', 'insert')
    and not has_table_privilege('anon', 'public.categories', 'update')
    and not has_table_privilege('anon', 'public.categories', 'delete')
    and not has_table_privilege('authenticated', 'public.categories', 'insert')
    and not has_table_privilege('authenticated', 'public.categories', 'update')
    and not has_table_privilege('authenticated', 'public.categories', 'delete'),
  'frontend roles should not receive write privileges'
);

select is(
  (select count(*) from public.categories),
  3::bigint,
  'the migration should create the three initial categories'
);

insert into public.categories (slug, name, is_active)
values ('categoria-inativa', 'Categoria inativa', false);

set local role anon;

select results_eq(
  $$select slug from public.categories order by slug$$,
  $$values ('cultura'::text), ('educacao'::text), ('esportes'::text)$$,
  'anonymous visitors should read only active categories'
);

select throws_ok(
  $$insert into public.categories (slug, name) values ('anon-insert', 'Anon insert')$$,
  '42501',
  null,
  'anonymous visitors should not insert categories'
);

select throws_ok(
  $$update public.categories set name = 'Anon update' where slug = 'cultura'$$,
  '42501',
  null,
  'anonymous visitors should not update categories'
);

select throws_ok(
  $$delete from public.categories where slug = 'cultura'$$,
  '42501',
  null,
  'anonymous visitors should not delete categories'
);

reset role;
set local role authenticated;

select results_eq(
  $$select slug from public.categories order by slug$$,
  $$values ('cultura'::text), ('educacao'::text), ('esportes'::text)$$,
  'authenticated users should read only active categories'
);

select throws_ok(
  $$insert into public.categories (slug, name) values ('user-insert', 'User insert')$$,
  '42501',
  null,
  'authenticated users should not insert categories'
);

select throws_ok(
  $$update public.categories set name = 'User update' where slug = 'cultura'$$,
  '42501',
  null,
  'authenticated users should not update categories'
);

select throws_ok(
  $$delete from public.categories where slug = 'cultura'$$,
  '42501',
  null,
  'authenticated users should not delete categories'
);

reset role;

select throws_ok(
  $$insert into public.categories (slug, name) values ('Slug Invalido', 'Slug inválido')$$,
  '23514',
  null,
  'categories should reject an invalid slug'
);

select throws_ok(
  $$insert into public.categories (slug, name) values ('nome-vazio', '   ')$$,
  '23514',
  null,
  'categories should reject a blank name'
);

update public.categories
set name = 'Cultura atualizada'
where slug = 'cultura';

select is(
  (
    select updated_at > created_at
    from public.categories
    where slug = 'cultura'
  ),
  true,
  'updating a category should advance updated_at'
);

select * from finish();
rollback;
