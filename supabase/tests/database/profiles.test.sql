begin;
select plan(8);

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
select lives_ok(
    $$
        insert into public.profiles (id)
        values ('10000000-0000-4000-8000-000000000001')
    $$,
    'a profile may have no display name'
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

select * from finish();

rollback;