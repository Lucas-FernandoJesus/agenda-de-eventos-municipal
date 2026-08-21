begin;

  select plan(18);

  select has_table(
      'public',
      'profiles',
      'profiles table should exist'
  );

  select col_is_pk(
      'public',
      'profiles',
      'id',
      'profiles.id should be the primary key'
  );

  select has_trigger(
    'public',
    'profiles',
    'profiles_set_updated_at',
    'profiles should keep updated_at current'
  );

  select is(
    (select relrowsecurity
    from pg_class
    where oid = 'public.profiles'::regclass
    ),
    true,
    'profiles should have row level security enabled'
  );

  select policies_are(
    'public',
    'profiles',
    array['profiles_select_own','profiles_update_own'],
    'profiles should expose only the expected select policy'
  );

  select ok(
    not has_table_privilege('anon','public.profiles','select')
        and has_table_privilege(
            'authenticated',
            'public.profiles',
            'select'
        )
        and not has_table_privilege(
            'authenticated',
            'public.profiles',
            'insert'
        )
        and not has_table_privilege(
            'authenticated',
            'public.profiles',
            'update'
        )
        and not has_table_privilege(
            'authenticated',
            'public.profiles',
            'delete'
        )
        and has_column_privilege(
            'authenticated',
            'public.profiles',
            'display_name',
            'update'
        )
        and not has_column_privilege(
            'authenticated',
            'public.profiles',
            'id',
            'update'
        )
        and not has_column_privilege(
            'authenticated',
            'public.profiles',
            'created_at',
            'update'
        )
        and not has_column_privilege(
            'authenticated',
            'public.profiles',
            'updated_at',
            'update'
        ),
    'authenticated users should update only display_name'
  );

  insert into auth.users (
      id,
      instance_id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      raw_app_meta_data,
      raw_user_meta_data,
      created_at,
      updated_at
  ) values (
      '10000000-0000-4000-8000-000000000001',
      '00000000-0000-0000-0000-000000000000',
      'authenticated',
      'authenticated',
      'user@example.test',
      '',
      now(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      '{}'::jsonb,
      now(),
      now()
  );

  select ok(
      exists(
        select 1
        from public.profiles
        where id = '10000000-0000-4000-8000-000000000001'
            and display_name is null
      ),
      'an auth user should receive a profile without a display name'
  );

  select lives_ok(
      $$
          update public.profiles
          set display_name = 'Lucas'
          where id = '10000000-0000-4000-8000-000000000001'
      $$,
      'a profile should accept a valid display name'
  );

  select throws_ok(
      $$
          update public.profiles
          set display_name = '    '
          where id = '10000000-0000-4000-8000-000000000001'
      $$,
      '23514',
      null,
      'a profile should reject a blank display name'
  );

  select throws_ok(
      $$
          update public.profiles
          set display_name = ' Lucas '
          where id = '10000000-0000-4000-8000-000000000001'
      $$,
      '23514',
      null,
      'a profile should reject surrounding spaces'
  );

  select throws_ok(
      $$
          insert into public.profiles (id)
          values ('10000000-0000-4000-8000-000000000002')
      $$,
      '23503',
      null,
      'a profile should require an existing auth user'
  );

  select throws_ok(
      $$
          update public.profiles
          set created_at = now() + interval '1 day'
          where id = '10000000-0000-4000-8000-000000000001'
      $$,
      '23514',
      null,
      'a profile should reject created_at after updated_at'
  );

  insert into auth.users(
    id,
    instance_id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at
  )values(
    '10000000-0000-4000-8000-000000000003',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'other-user@example.test',
    '',
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{}'::jsonb,
    now(),
    now()
  );

  set local role anon;
  select throws_ok(
    $$select id from public.profiles$$,
    '42501',
    null,
    'anonymous visitors should not read profiles'
  );

  reset role;

  set local role authenticated;
  set local request.jwt.claim.sub =
    '10000000-0000-4000-8000-000000000001';

  select results_eq(
    $$select id from public.profiles order by id$$,
    $$
        values ('10000000-0000-4000-8000-000000000001'::uuid)
    $$,
    'an authenticated user should read only their own profile'
  );

  select results_eq(
    $$
        update public.profiles
        set display_name = 'Lucas atualizado'
        where id = '10000000-0000-4000-8000-000000000001'
        returning display_name
    $$,
    $$values ('Lucas atualizado'::text)$$,
    'an authenticated user should update their own display name'
  );

  select throws_ok(
    $$
        update public.profiles
        set id = id
        where id = '10000000-0000-4000-8000-000000000001'
    $$,
    '42501',
    null,
    'an authenticated user should not update profile identity'
  );

  select throws_ok(
    $$
        update public.profiles
        set updated_at = now()
        where id = '10000000-0000-4000-8000-000000000001'
    $$,
    '42501',
    null,
    'an authenticated user should not update profile timestamps'
  );

  update public.profiles
  set display_name = 'Alteracao indevida'
  where id = '10000000-0000-4000-8000-000000000003';

  reset role;

  select is(
    (
      select display_name
      from public.profiles
      where id = '10000000-0000-4000-8000-000000000003'
    ),
    null::text,
    'an authenticated user should not update another profile'
  );

  select * from finish();

  rollback;
